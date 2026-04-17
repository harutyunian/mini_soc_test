import { QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode } from 'react';

import { AuthStoreProvider } from '@/contexts/auth-store-context';
import { queryClient } from '@/lib/query-client';
import { AuthStore } from '@/stores/auth-store';

const authStore = new AuthStore();

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthStoreProvider store={authStore}>{children}</AuthStoreProvider>
    </QueryClientProvider>
  );
}
