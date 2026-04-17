import { createContext, useContext, type ReactNode } from 'react';

import { AuthStore } from '@/stores/auth-store';

const AuthStoreContext = createContext<AuthStore | null>(null);

export function AuthStoreProvider({ children, store }: { children: ReactNode; store: AuthStore }) {
  return <AuthStoreContext.Provider value={store}>{children}</AuthStoreContext.Provider>;
}

export function useAuthStore(): AuthStore {
  const store = useContext(AuthStoreContext);
  if (!store) {
    throw new Error('useAuthStore must be used within AuthStoreProvider');
  }
  return store;
}
