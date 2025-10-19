import Constants from 'expo-constants';
import { createContext, type PropsWithChildren, useContext } from 'react';
import { AuthProvider } from '@/features/auth/domain/auth';
import type { AppContextType } from './types';

const context = createContext<AppContextType>({
  scheme: [],
  auth: {
    [AuthProvider.Github]: { clientId: '', clientSecret: '' },
  },
});

export const useAppContext = () => {
  // parts of the app.json file accessible for app.
  return useContext(context);
};

export const AppContextProvider = ({ children }: PropsWithChildren) => {
  const scheme = Constants.expoConfig?.scheme || [];

  return (
    <context.Provider
      value={{
        scheme: Array.isArray(scheme) ? scheme : [scheme],
        auth: {
          [AuthProvider.Github]: {
            clientId: Constants.expoConfig?.extra?.githubClientId || '',
            clientSecret: Constants.expoConfig?.extra?.githubClientSecret || '',
          },
        },
      }}
    >
      {children}
    </context.Provider>
  );
};
