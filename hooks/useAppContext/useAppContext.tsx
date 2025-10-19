import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { createContext, type PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AuthProvider } from '@/features/auth/domain/auth';
import type { IUser } from '@/features/auth/domain/user';
import type { GetUserDataStrategies } from '@/features/auth/interfaces/get-user-data';
import { authSessionStore } from '@/features/auth/stores/auth-session';
import { getUserData } from '@/features/auth/user-cases/github/get-user-data';
import type { AppContextType } from './types';

const context = createContext<AppContextType>({
  config: {
    scheme: [],
    auth: {
      [AuthProvider.Github]: { clientId: '', clientSecret: '' },
    },
  },
  userLoaded: false,
  user: null,
  setUser: () => void 0,
});

export const useAppContext = () => {
  // parts of the app.json file accessible for app.
  return useContext(context);
};

export const AppContextProvider = ({ children }: PropsWithChildren) => {
  const config = useMemo(() => {
    const scheme = Constants.expoConfig?.scheme || [];

    return {
      scheme: Array.isArray(scheme) ? scheme : [scheme],
      auth: {
        [AuthProvider.Github]: {
          clientId: Constants.expoConfig?.extra?.githubClientId || '',
          clientSecret: Constants.expoConfig?.extra?.githubClientSecret || '',
        },
      },
    };
  }, []);

  const [userState, setUserState] = useState<Pick<AppContextType, 'userLoaded' | 'user'>>({
    userLoaded: false,
    user: null,
  });

  useEffect(() => {
    // check if user is already authenticated
    (async () => {
      try {
        const session = await authSessionStore.fetchAuthSession();

        if (session?.shouldRefresh()) {
          const clientId = config.auth[session.provider].clientId;

          await session.refreshAsync({ clientId });

          await authSessionStore.setAuthSession(session);
        }

        let user = null;

        if (session) {
          const fetchStrategies: GetUserDataStrategies = {
            [AuthProvider.Github]: getUserData,
          };

          const strategy = fetchStrategies[session.provider];
          user = await strategy(session);
        }

        setUserState((state) => ({ ...state, userLoaded: true, user }));
      } catch (error) {
        setUserState((state) => ({ ...state, userLoaded: true }));

        // FIXME: Replace logger with toast and better logging
        console.error('Error refreshing access token:', error);
        await authSessionStore.clearAuthSession();
      }
    })();
  }, [config.auth]);

  const router = useRouter();

  const setUser = useCallback(
    (user: IUser | null) => {
      setUserState((state) => ({ ...state, userLoaded: true, user }));

      if (user) {
        router.navigate('/');
      }
    },
    [router],
  );

  return <context.Provider value={{ config, ...userState, setUser }}>{children}</context.Provider>;
};
