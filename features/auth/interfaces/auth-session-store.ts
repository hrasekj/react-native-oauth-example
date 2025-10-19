import type { DiscoveryDocument, TokenRequestConfig, TokenResponseConfig } from 'expo-auth-session';
import type { AuthProvider } from '../domain/auth';

export interface IAuthSessionStore {
  setAuthSession: (content: IAuthSession) => Promise<void>;
  clearAuthSession: () => Promise<void>;
  fetchAuthSession: () => Promise<IAuthSession | null>;
  createAuthSession(provider: AuthProvider, config: TokenResponseConfig, discovery: DiscoveryDocument): IAuthSession;
}

export interface IAuthSession {
  readonly provider: AuthProvider;
  readonly accessToken: string;

  shouldRefresh(): boolean;
  refreshAsync(config: Omit<TokenRequestConfig, 'grantType' | 'refreshToken'>): Promise<this>;
  toJSON(): Record<string, unknown>;
}
