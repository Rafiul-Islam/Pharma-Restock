'use client';

import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {ReactNode, useState} from 'react';

export function QueryProvider({children}: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000, // 5 minutes - data considered fresh for 5 min
        gcTime: 10 * 60 * 1000, // 10 minutes - unused cache stays for 10 min
        retry: 1, // Retry failed queries 3 times
        refetchOnWindowFocus: false, // Prevent refetching on tab focus
        refetchOnMount: false, // Don't refetch when remounting
        refetchOnReconnect: false, // Don't refetch when network reconnects
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
