import type { AuthProvider } from '../domain/auth';
import type { IUser } from '../domain/user';

type GetUserDataStrategy = (params: { accessToken: string }) => Promise<IUser>;

export type GetUserDataStrategies = Record<AuthProvider, GetUserDataStrategy>;
