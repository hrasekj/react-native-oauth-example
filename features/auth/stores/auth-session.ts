import { type DiscoveryDocument, type TokenRequestConfig, TokenResponse } from 'expo-auth-session';
import { deleteItemAsync, getItemAsync, setItemAsync } from 'expo-secure-store';
import type { AuthProvider } from '../domain/auth';
import type { IAuthSession, IAuthSessionStore } from '../interfaces/auth-session-store';

const AUTH_SESSION_KEY = 'auth_session';

async function setAuthSession(session: IAuthSession) {
  const data = session.toJSON();
  await setItemAsync(AUTH_SESSION_KEY, JSON.stringify(data));
}

async function clearAuthSession() {
  await deleteItemAsync(AUTH_SESSION_KEY);
}

async function fetchAuthSession(): Promise<IAuthSession | null> {
  const data = await getItemAsync(AUTH_SESSION_KEY);

  if (!data) return null;

  const parsedData = data ? JSON.parse(data) : null;

  const tokenResponse = new TokenResponse(parsedData.tokenResponse);
  const session = new AuthSessionImpl(parsedData.provider, tokenResponse, parsedData.discovery);

  return session;
}

function createAuthSession(provider: AuthProvider, token: TokenResponse, discovery: DiscoveryDocument): IAuthSession {
  const session = new AuthSessionImpl(provider, token, discovery);

  return session;
}

export const authSessionStore: IAuthSessionStore = {
  setAuthSession,
  clearAuthSession,
  fetchAuthSession,
  createAuthSession,
};

class AuthSessionImpl implements IAuthSession {
  #provider: AuthProvider;
  #token: TokenResponse;
  #discovery: DiscoveryDocument;

  constructor(provider: AuthProvider, tokenResponse: TokenResponse, discovery: DiscoveryDocument) {
    this.#provider = provider;
    this.#token = tokenResponse;
    this.#discovery = discovery;
  }

  get provider(): AuthProvider {
    return this.#provider;
  }

  get accessToken(): string {
    return this.#token.accessToken;
  }

  shouldRefresh(): boolean {
    return this.#token.shouldRefresh();
  }

  async refreshAsync(config: Omit<TokenRequestConfig, 'grantType' | 'refreshToken'>): Promise<this> {
    const token = await this.#token.refreshAsync(config, this.#discovery);
    this.#token = token;
    return this;
  }

  toJSON() {
    return {
      provider: this.#provider,
      tokenResponse: this.#token.getRequestConfig(),
      discovery: this.#discovery,
    };
  }
}
