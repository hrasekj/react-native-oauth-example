export enum AuthProvider {
  // Apple = 'apple',
  // Google = 'google',
  Github = 'github',
}

export interface AuthStrategy {
  type: AuthProvider;
}
