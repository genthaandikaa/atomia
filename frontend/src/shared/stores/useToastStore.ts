import { create } from 'zustand';
import { ToastVariant, type ToastStoreState } from '@/shared/types/store.type';

export { ToastVariant };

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
