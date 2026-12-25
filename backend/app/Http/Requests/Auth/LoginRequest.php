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
     * Aturan validasi input login menggunakan username atau email.
     *
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'identifier' => ['required', 'string', 'min:3', 'max:255'],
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
            'identifier.required' => 'Masukkan username atau email akunmu.',
            'identifier.min' => 'Username atau email minimal 3 karakter.',
            'password.required' => 'Masukkan kata sandi.',
            'password.min' => 'Kata sandi minimal 6 karakter.',
        ];
    }
}
