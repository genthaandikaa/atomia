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
}
