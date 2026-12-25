import axios from 'axios';
import { ROUTES } from '@/shared/constants/routes';
import { useAuthStore } from '@/shared/stores/useAuthStore';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';
import type { ApiErrorResponse } from '@/shared/types/api-response.type';

export interface HandledApiError {
  statusCode: number | null;
  message: string;
  fieldErrors: Record<string, string>;
}

const DEFAULT_ERROR_MESSAGE = 'Terjadi gangguan di sistem. Coba lagi beberapa saat lagi.';
const NETWORK_ERROR_MESSAGE = 'Permintaan belum terkirim. Periksa koneksi internetmu, lalu coba lagi.';

function flattenFieldErrors(errors?: Record<string, string[]>): Record<string, string> {
  if (!errors) return {};
  const mapped: Record<string, string> = {};
  for (const [field, messages] of Object.entries(errors)) {
    if (messages[0]) {
      mapped[field] = messages[0];
    }
  }
  return mapped;
}

export function handleApiError(error: unknown, fallbackMessage = DEFAULT_ERROR_MESSAGE): HandledApiError {
  const { pushToast } = useToastStore.getState();

  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    pushToast(fallbackMessage, ToastVariant.Error);
    return { statusCode: null, message: fallbackMessage, fieldErrors: {} };
  }

  const statusCode = error.response?.status ?? null;
  const serverMessage = error.response?.data?.message;
  const fieldErrors = flattenFieldErrors(error.response?.data?.errors);

  if (statusCode === null) {
    pushToast(NETWORK_ERROR_MESSAGE, ToastVariant.Error);
    return { statusCode: null, message: NETWORK_ERROR_MESSAGE, fieldErrors: {} };
  }

  switch (statusCode) {
    case 400: {
      const msg = serverMessage || 'Permintaan tidak valid. Periksa kembali isianmu.';
      pushToast(msg, ToastVariant.Error);
      return { statusCode, message: msg, fieldErrors };
    }
    case 401: {
      useAuthStore.getState().clearSession();
      const msg = serverMessage || 'Sesi kamu telah berakhir. Silakan login kembali.';
      pushToast(msg, ToastVariant.Warning);
      return { statusCode, message: msg, fieldErrors };
    }
    case 403: {
      const msg = serverMessage || 'Kamu tidak memiliki izin untuk mengakses halaman ini.';
      if (window.location.pathname !== ROUTES.forbidden) {
        window.history.pushState(null, '', ROUTES.forbidden);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      return { statusCode, message: msg, fieldErrors };
    }
    case 404: {
      const msg = serverMessage || 'Data yang dicari tidak ditemukan.';
      pushToast(msg, ToastVariant.Error);
      return { statusCode, message: msg, fieldErrors };
    }
    case 409: {
      const msg = serverMessage || 'Terjadi konflik data. Muat ulang halaman lalu coba lagi.';
      pushToast(msg, ToastVariant.Warning);
      return { statusCode, message: msg, fieldErrors };
    }
    case 422: {
      const msg = serverMessage || 'Periksa kembali isian form yang belum valid.';
      return { statusCode, message: msg, fieldErrors };
    }
    default: {
      const msg = serverMessage || fallbackMessage;
      pushToast(msg, ToastVariant.Error);
      return { statusCode, message: msg, fieldErrors };
    }
  }
}
