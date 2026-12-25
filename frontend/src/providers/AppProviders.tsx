import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from '@/shared/components/ui/ToastContainer';
import { queryClient } from '@/shared/lib/query-client';
import type { AppProvidersProps } from '@/shared/types/app.type';

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {children}
        <ToastContainer />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
