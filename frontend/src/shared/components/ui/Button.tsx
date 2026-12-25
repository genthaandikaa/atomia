import type { ButtonHTMLAttributes, Ref } from 'react';
import {
  BUTTON_VARIANT_CLASS,
  ButtonVariant,
  type ButtonVariantType,
} from '@/shared/components/ui/button-variants';
import { cn } from '@/shared/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariantType;
  ref?: Ref<HTMLButtonElement>;
}

export function Button({
  variant = ButtonVariant.Primary,
  type = 'button',
  className,
  ref,
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      {...buttonProps}
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60',
        BUTTON_VARIANT_CLASS[variant],
        className,
      )}
    />
  );
}
