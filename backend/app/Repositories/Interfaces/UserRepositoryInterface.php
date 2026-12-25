<?php

declare(strict_types=1);

namespace App\Repositories\Interfaces;

use App\Models\User;

interface UserRepositoryInterface
{
    /**
     * Mencari pengguna berdasarkan username atau alamat email.
     *
     * @param  string  $identifier
     * @return User|null
     */
    public function findByIdentifier(string $identifier): ?User;

    /**
     * Membuat atau memperbarui akun pengguna lokal berdasarkan email.
     *
     * @param  array{name: string, username: string|null, email: string, password: string, role: string}  $attributes
     * @return User
     */
    public function upsertByEmail(array $attributes): User;
}
