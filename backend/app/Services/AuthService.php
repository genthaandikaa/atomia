<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\User;
use App\Repositories\Interfaces\UserRepositoryInterface;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Support\Facades\Hash;

class AuthService
{
    /**
     * Inisialisasi AuthService dengan repository pengguna.
     *
     * @param  UserRepositoryInterface  $userRepository
     */
    public function __construct(
        private readonly UserRepositoryInterface $userRepository,
    ) {}

    /**
     * Memverifikasi kredensial (username atau email) dan membuat token Sanctum.
     *
     * @param  string  $identifier
     * @param  string  $password
     * @return array{token: string, user: User}
     *
     * @throws AuthenticationException Jika pengguna tidak ditemukan atau kata sandi salah.
     */
    public function attemptLogin(string $identifier, string $password): array
    {
        $normalized = mb_strtolower(trim($identifier));
        $user = $this->userRepository->findByIdentifier($normalized);

        if ($user === null || ! Hash::check($password, $user->password)) {
            throw new AuthenticationException('Username, email, atau kata sandi salah.');
        }

        $token = $user->createToken('chronodesk-web')->plainTextToken;

        return [
            'token' => $token,
            'user' => $user,
        ];
    }

    /**
     * Mencabut token akses yang sedang digunakan oleh pengguna.
     *
     * @param  User  $user
     * @return void
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }
}
