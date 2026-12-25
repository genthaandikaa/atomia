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
}
