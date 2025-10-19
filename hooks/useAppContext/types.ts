import type { AuthProvider } from '@/features/auth/domain/auth';

export type AppContextType = {
  scheme: string[];
  auth: Record<AuthProvider, { clientId: string; clientSecret: string }>;
};
