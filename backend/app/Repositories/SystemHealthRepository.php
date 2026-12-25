<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Repositories\Interfaces\SystemHealthRepositoryInterface;
use Illuminate\Support\Facades\DB;

class SystemHealthRepository implements SystemHealthRepositoryInterface
{
    /**
     * Memeriksa koneksi database melalui PDO aktif.
     *
     * @return bool
     */
    public function isDatabaseConnected(): bool
    {
        try {
            DB::connection()->getPdo();

            return true;
        } catch (\Throwable) {
            return false;
        }
    }
}
