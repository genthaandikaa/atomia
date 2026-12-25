<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Repositories\Interfaces\AiRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class AiRepository implements AiRepositoryInterface
{
    /**
     * Mengambil konfigurasi agen tertentu dari tabel ai_agent_configs.
     *
     * @param  string  $agentKey
     * @return array<string, mixed>|null
     */
    public function findAgentConfig(string $agentKey): ?array
    {
        if (! Schema::hasTable('ai_agent_configs')) {
            return null;
        }

        $row = DB::table('ai_agent_configs')
            ->where('agent_key', $agentKey)
            ->where('is_active', true)
            ->first();

        return $row !== null ? (array) $row : null;
    }

    /**
     * Mengambil seluruh konfigurasi agen dari tabel ai_agent_configs.
     *
     * @return array<int, array<string, mixed>>
     */
    public function listAgentConfigs(): array
    {
        if (! Schema::hasTable('ai_agent_configs')) {
            return [];
        }

        return DB::table('ai_agent_configs')
            ->orderBy('id')
            ->get()
            ->map(static fn (object $row): array => (array) $row)
            ->all();
    }

    /**
     * Menyimpan hasil sinkronisasi daftar model ke tabel ai_providers.
     *
     * @param  string  $slug
     * @param  string  $baseUrl
     * @param  array<int, string>  $modelIds
     * @return void
     */
    public function syncProviderCatalog(string $slug, string $baseUrl, array $modelIds): void
    {
        if (! Schema::hasTable('ai_providers')) {
            return;
        }

        $now = now();
        $exists = DB::table('ai_providers')->where('slug', $slug)->exists();

        $payload = [
            'name' => '9Router Multi-LLM Server',
            'base_url' => $baseUrl,
            'api_key_env_var' => 'NINEROUTER_API_KEY',
            'available_models' => json_encode($modelIds, JSON_THROW_ON_ERROR),
            'is_active' => true,
            'last_synced_at' => $now,
            'updated_at' => $now,
        ];

        if ($exists) {
            DB::table('ai_providers')->where('slug', $slug)->update($payload);

            return;
        }

        DB::table('ai_providers')->insert(array_merge($payload, [
            'slug' => $slug,
            'created_at' => $now,
        ]));
    }

    /**
     * Mencatat hasil eksekusi agen AI ke tabel ai_agent_logs.
     *
     * @param  array<string, mixed>  $logData
     * @return void
     */
    public function recordExecutionLog(array $logData): void
    {
        if (! Schema::hasTable('ai_agent_logs')) {
            return;
        }

        DB::table('ai_agent_logs')->insert([
            'agent_key' => (string) $logData['agent_key'],
            'model_used' => (string) $logData['model_used'],
            'used_fallback' => (bool) ($logData['used_fallback'] ?? false),
            'status' => (string) $logData['status'],
            'latency_ms' => (int) ($logData['latency_ms'] ?? 0),
            'prompt_tokens' => (int) ($logData['prompt_tokens'] ?? 0),
            'completion_tokens' => (int) ($logData['completion_tokens'] ?? 0),
            'error_message' => $logData['error_message'] ?? null,
            'metadata_json' => isset($logData['metadata'])
                ? json_encode($logData['metadata'], JSON_THROW_ON_ERROR)
                : null,
            'created_at' => now(),
        ]);
    }
}
