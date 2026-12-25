<?php

declare(strict_types=1);

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    /**
     * Menentukan apakah pemanggil diizinkan mengirim permintaan login.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Aturan validasi input login pengguna.
     *
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string', 'min:6'],
        ];
    }

    /**
     * Pesan error validasi berbahasa Indonesia sesuai SOP & microcopy.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'email.required' => 'Masukkan alamat email akunmu.',
            'email.email' => 'Format email tidak valid. Periksa kembali penulisannya.',
            'password.required' => 'Masukkan kata sandi.',
            'password.min' => 'Kata sandi minimal 6 karakter.',
        ];
    }
}
