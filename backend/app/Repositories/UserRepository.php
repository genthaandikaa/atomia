<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Interfaces\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    /**
     * Mengambil data pengguna berdasarkan username atau email dari database.
     *
     * @param  string  $identifier
     * @return User|null
     */
    public function findByIdentifier(string $identifier): ?User
    {
        if (filter_var($identifier, FILTER_VALIDATE_EMAIL) !== false) {
            return User::query()->where('email', $identifier)->first();
        }

        return User::query()
            ->where('username', $identifier)
            ->orWhere('email', $identifier)
            ->first();
    }

    /**
     * Membuat atau memperbarui data pengguna berdasarkan alamat email.
     *
     * @param  array{name: string, username: string|null, email: string, password: string, role: string}  $attributes
     * @return User
     */
    public function upsertByEmail(array $attributes): User
    {
        return User::query()->updateOrCreate(
            ['email' => mb_strtolower(trim($attributes['email']))],
            [
                'name' => trim($attributes['name']),
                'username' => $attributes['username'] !== null
                    ? mb_strtolower(trim($attributes['username']))
                    : null,
                'password' => $attributes['password'],
                'role' => $attributes['role'],
            ],
        );
    }
}
