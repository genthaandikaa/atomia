import type { ReactNode } from 'react';

export interface ProtectedRouteProps {
  allowedRoles?: readonly string[];
  children: ReactNode;
}

export interface AppProvidersProps {
  children: ReactNode;
}

export interface HandledApiError {
  statusCode: number | null;
  message: string;
  fieldErrors: Record<string, string>;
}
