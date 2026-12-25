import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Masukkan alamat email akunmu.')
    .email('Format email tidak valid. Periksa kembali penulisannya.'),
  password: z
    .string()
    .min(1, 'Masukkan kata sandi.')
    .min(6, 'Kata sandi minimal 6 karakter.'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
