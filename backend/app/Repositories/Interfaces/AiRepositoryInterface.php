<?php

declare(strict_types=1);

namespace App\Repositories\Interfaces;

interface AiRepositoryInterface
{
    /**
     * Mengambil konfigurasi agen AI dari database bila tersedia.
     *
     * @param  string  $agentKey
     * @return array<string, mixed>|null
     */
    public function findAgentConfig(string $agentKey): ?array;

    /**
     * Mengambil seluruh daftar konfigurasi agen aktif dari database.
     *
     * @return array<int, array<string, mixed>>
     */
    public function listAgentConfigs(): array;

    /**
     * Menyimpan atau memperbarui katalog model provider 9Router di database.
     *
     * @param  string  $slug
     * @param  string  $baseUrl
     * @param  array<int, string>  $modelIds
     * @return void
     */
    public function syncProviderCatalog(string $slug, string $baseUrl, array $modelIds): void;

    /**
     * Mencatat telemetri eksekusi agen AI ke tabel ai_agent_logs.
     *
     * @param  array<string, mixed>  $logData
     * @return void
     */
    public function recordExecutionLog(array $logData): void;
}
