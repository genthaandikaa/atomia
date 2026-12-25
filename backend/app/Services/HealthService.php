<?php

declare(strict_types=1);

namespace App\Services;

use App\Repositories\Interfaces\SystemHealthRepositoryInterface;

class HealthService
{
    /**
     * Inisialisasi HealthService dengan repository status sistem.
     *
     * @param  SystemHealthRepositoryInterface  $healthRepository
     */
    public function __construct(
        private readonly SystemHealthRepositoryInterface $healthRepository,
    ) {}

    /**
     * Menyusun payload status kesehatan aplikasi dan koneksi database.
     *
     * @return array{status: string, app: string, version: string, database_connected: bool, demo_mode: bool, timestamp: string}
     */
    public function getSystemStatus(): array
    {
        return [
            'status' => 'ok',
            'app' => (string) config('app.name'),
            'version' => '0.1.0',
            'database_connected' => $this->healthRepository->isDatabaseConnected(),
            'demo_mode' => (bool) env('CHRONODESK_DEMO_MODE', false),
            'timestamp' => now()->toIso8601String(),
        ];
    }
}
