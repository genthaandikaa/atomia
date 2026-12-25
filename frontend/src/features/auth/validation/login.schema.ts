import { z } from 'zod';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Masukkan username atau email akunmu.')
    .min(3, 'Username atau email minimal 3 karakter.')
    .refine(
      (value) => !value.includes('@') || EMAIL_PATTERN.test(value),
      'Format email tidak valid. Periksa kembali penulisannya.',
    ),
  password: z
    .string()
    .min(1, 'Masukkan kata sandi.')
    .min(6, 'Kata sandi minimal 6 karakter.'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
