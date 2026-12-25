<?php

declare(strict_types=1);

namespace App\Repositories\Interfaces;

use App\Models\User;

interface UserRepositoryInterface
{
    /**
     * Mencari pengguna berdasarkan alamat email.
     *
     * @param  string  $email
     * @return User|null
     */
    public function findByEmail(string $email): ?User;
}
