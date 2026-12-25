import { X } from 'lucide-react';
import { useToastStore } from '@/shared/stores/useToastStore';
import { ToastVariant, type ToastVariantType } from '@/shared/types/store.type';

const TOAST_STYLE: Record<ToastVariantType, string> = {
  [ToastVariant.Success]: 'border-ok/30 bg-ok-soft text-ok',
  [ToastVariant.Error]: 'border-danger/30 bg-danger-soft text-danger',
  [ToastVariant.Warning]: 'border-warn/30 bg-warn-soft text-warn',
  [ToastVariant.Info]: 'border-brand/30 bg-brand-soft text-brand',
};

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`flex items-start justify-between gap-3 rounded-[10px] border px-4 py-3 text-sm font-medium ${TOAST_STYLE[toast.variant]}`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => dismissToast(toast.id)}
            className="rounded p-0.5 opacity-75 transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
