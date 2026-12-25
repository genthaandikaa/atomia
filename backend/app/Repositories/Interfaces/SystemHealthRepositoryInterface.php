<?php

declare(strict_types=1);

namespace App\Repositories\Interfaces;

interface SystemHealthRepositoryInterface
{
    /**
     * Memeriksa apakah koneksi database aktif dan dapat diakses.
     *
     * @return bool
     */
    public function isDatabaseConnected(): bool;
}
