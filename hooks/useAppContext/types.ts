import type { AuthProvider } from '@/features/auth/domain/auth';
import type { IUser } from '@/features/auth/domain/user';

export type AppContextType = {
  config: {
    scheme: string[];
    auth: Record<AuthProvider, { clientId: string; clientSecret: string }>;
  };
  userLoaded: boolean;
  user: IUser | null;
  setUser: (user: IUser | null) => void;
};
