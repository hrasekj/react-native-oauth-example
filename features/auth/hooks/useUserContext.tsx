import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useAppContext } from '@/hooks/useAppContext';
import type { IUser } from '../domain/user';
import { authSessionStore } from '../stores/auth-session';
import { fetchUserData } from '../user-cases/github/fetchUserData';

type UserContextType = {
  loaded: boolean;
  user: IUser | null;
  setUser: Dispatch<SetStateAction<IUser | null>>;
};

const context = createContext<UserContextType>({ loaded: false, user: null, setUser: () => {} });

export const useUserContext = () => {
  return useContext(context);
};

export const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const app = useAppContext();

  const [loaded, setLoaded] = useState(false);
  const [user, setUserInternal] = useState<IUser | null>(null);

  const setUser = useCallback(
    async (user: IUser) => {
      if (loaded) return;

      setUserInternal(user);
    },
    [loaded],
  );

  useEffect(() => {
    // check if user is already authenticated
    (async () => {
      try {
        const session = await authSessionStore.fetchAuthSession();

        if (session?.shouldRefresh()) {
          const clientId = app.auth[session.provider].clientId;

          await session.refreshAsync({ clientId });

          await authSessionStore.setAuthSession(session);
        }

        if (session) {
          const user = await fetchUserData(session);
          setUserInternal(user);
        }
      } catch (error) {
        // FIXME: Replace logger with toast and better logging
        console.error('Error refreshing access token:', error);
        await authSessionStore.clearAuthSession();
      } finally {
        setLoaded(true);
      }
    })();
  }, [app.auth]);

  return <context.Provider value={{ loaded, user, setUser }}>{children}</context.Provider>;
};
