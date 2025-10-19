import type { AppContextType } from '@/hooks/useAppContext/types';
import type { IUser } from '../domain/user';

interface AuthStrategyParams {
  config: AppContextType['config'];
  setUser: (user: IUser) => void;
}

interface AuthStrategyHookReturn {
  promptAuthAsync: () => Promise<void>;
}

export type IAuthStrategyHook = (params: AuthStrategyParams) => AuthStrategyHookReturn;
