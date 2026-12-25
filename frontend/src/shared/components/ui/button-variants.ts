export const ButtonVariant = {
  Primary: 'primary',
  Secondary: 'secondary',
  Danger: 'danger',
} as const;

export type ButtonVariantType = (typeof ButtonVariant)[keyof typeof ButtonVariant];

export const BUTTON_VARIANT_CLASS: Record<ButtonVariantType, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'border border-brand bg-surface text-brand hover:bg-brand-soft',
  danger: 'bg-danger text-white hover:opacity-90',
};
