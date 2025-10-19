import { type DiscoveryDocument, exchangeCodeAsync, makeRedirectUri, useAuthRequest } from 'expo-auth-session';
import { useEffect } from 'react';
import { AuthProvider } from '../domain/auth';
import type { IAuthStrategyHook } from '../interfaces/auth-strategy-hook';
import { authSessionStore } from '../stores/auth-session';
import { fetchUserData } from '../user-cases/github/fetchUserData';

const discovery: DiscoveryDocument = {
  authorizationEndpoint: 'https://github.com/login/oauth/authorize',
  tokenEndpoint: 'https://github.com/login/oauth/access_token',
};

export const useGithubAuth: IAuthStrategyHook = ({ config, setUser }) => {
  const redirectUri = makeRedirectUri({
    scheme: config.scheme.at(0),
    path: '/sign-in',
  });

  const [request, result, promptAsync] = useAuthRequest(
    {
      clientId: config.auth[AuthProvider.Github].clientId,
      scopes: ['read:user'],
      redirectUri,
    },
    discovery,
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: because setUser should not cancel running promise.
  useEffect(() => {
    if (!result) return;

    if (result.type === 'success') {
      (async () => {
        try {
          const code = result.params.code;

          const token = await exchangeCodeAsync(
            {
              clientId: config.auth[AuthProvider.Github].clientId,
              clientSecret: config.auth[AuthProvider.Github].clientSecret,
              code,
              redirectUri,
              extraParams: {
                code_verifier: request?.codeVerifier ?? '',
              },
            },
            discovery,
          );

          const session = authSessionStore.createAuthSession(AuthProvider.Github, token, discovery);

          await authSessionStore.setAuthSession(session);

          const user = await fetchUserData(session);
          setUser(user);
        } catch (error) {
          // FIXME: Use better logging
          console.error('Error exchanging code:', error);
          await authSessionStore.clearAuthSession();
        }
      })();

      return;
    }

    if (result.type === 'error') {
      // FIXME: Use better logging
      console.error('Auth prompt error:', result.error);
    }

    // ignore other errors
  }, [config.auth[AuthProvider.Github], result]);

  return {
    promptAuthAsync: async () => {
      await promptAsync();
    },
  };
};
