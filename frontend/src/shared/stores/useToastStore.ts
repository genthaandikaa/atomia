import { create } from 'zustand';

export const ToastVariant = {
  Success: 'success',
  Error: 'error',
  Warning: 'warning',
  Info: 'info',
} as const;

export type ToastVariantType = (typeof ToastVariant)[keyof typeof ToastVariant];

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariantType;
}

interface ToastStoreState {
  toasts: ToastItem[];
  pushToast: (message: string, variant?: ToastVariantType) => void;
  dismissToast: (id: string) => void;
}

const TOAST_TTL_MS = 4500;

export const useToastStore = create<ToastStoreState>((set) => ({
  toasts: [],
  pushToast: (message, variant = ToastVariant.Info) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({ toasts: [...state.toasts, { id, message, variant }] }));
    window.setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((item) => item.id !== id) }));
    }, TOAST_TTL_MS);
  },
  dismissToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((item) => item.id !== id) }));
  },
}));
