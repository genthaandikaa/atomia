import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import type { ButtonVariantType } from '@/shared/components/ui/button-variants';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariantType;
  ref?: Ref<HTMLButtonElement>;
}

export interface FormActionsProps {
  submitLabel: string;
  submitting: boolean;
  submitError?: string;
  onCancel: () => void;
}

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export interface SpinnerProps {
  label?: string;
  className?: string;
}
