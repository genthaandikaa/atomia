export const ToastVariant = {
  Success: 'success',
  Error: 'error',
  Warning: 'warning',
  Info: 'info',
} as const;

export type ToastVariantType = (typeof ToastVariant)[keyof typeof ToastVariant];

export interface AuthUser {
  id: number;
  name: string;
  username?: string | null;
  email: string;
  role?: string;
}

export interface AuthStoreState {
  token: string | null;
  user: AuthUser | null;
  setSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
}

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariantType;
}

export interface ToastStoreState {
  toasts: ToastItem[];
  pushToast: (message: string, variant?: ToastVariantType) => void;
  dismissToast: (id: string) => void;
}
