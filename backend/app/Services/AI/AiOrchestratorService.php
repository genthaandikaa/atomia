<?php

declare(strict_types=1);

namespace App\Services\AI;

use App\Exceptions\NineRouterException;
use App\Repositories\Interfaces\AiRepositoryInterface;

class AiOrchestratorService
{
    /**
     * Inisialisasi orchestrator dengan NineRouterClient dan AiRepository.
     *
     * @param  NineRouterClient  $client
     * @param  AiRepositoryInterface  $aiRepository
     */
    public function __construct(
        private readonly NineRouterClient $client,
        private readonly AiRepositoryInterface $aiRepository,
    ) {}

    /**
     * Mengambil daftar konfigurasi 6 agen AI (menggabungkan DB dan fallback default config/ai.php).
     *
     * @return array<int, array<string, mixed>>
     */
    public function getAgentConfigurations(): array
    {
        $dbConfigs = collect($this->aiRepository->listAgentConfigs())->keyBy('agent_key');
        /** @var array<string, array<string, mixed>> $defaults */
        $defaults = config('ai.agents', []);
        $resolved = [];

        foreach ($defaults as $agentKey => $default) {
            $override = $dbConfigs->get($agentKey);
            $primaryModel = (string) ($override['primary_model'] ?? $default['primary_model']);

            $resolved[] = [
                'agent_key' => $agentKey,
                'display_name' => (string) ($override['display_name'] ?? $default['display_name']),
                'primary_model' => $primaryModel,
                'fallback_model' => $override['fallback_model'] ?? $default['fallback_model'],
                'temperature' => (float) ($override['temperature'] ?? $default['temperature']),
                'max_tokens' => (int) ($override['max_tokens'] ?? $default['max_tokens']),
                'native_json_mode' => $this->client->supportsNativeJsonMode($primaryModel),
                'is_active' => (bool) ($override['is_active'] ?? true),
            ];
        }

        return $resolved;
    }

    /**
     * Menyinkronkan daftar model aktif dari 9Router ke tabel ai_providers.
     *
     * @return array{provider: string, base_url: string, model_count: int, models: array<int, string>}
     *
     * @throws NineRouterException Jika server 9Router gagal diakses.
     */
    public function syncProviderCatalog(): array
    {
        $baseUrl = (string) config('ai.base_url');
        $rawModels = $this->client->fetchModels($baseUrl);

        $modelIds = array_values(array_filter(array_map(
            static fn (array $item): string => (string) ($item['id'] ?? ''),
            $rawModels,
        )));

        $this->aiRepository->syncProviderCatalog('9router', $baseUrl, $modelIds);

        return [
            'provider' => '9router',
            'base_url' => $baseUrl,
            'model_count' => count($modelIds),
            'models' => $modelIds,
        ];
    }

    /**
     * Menjalankan agen AI dengan ekspektasi output JSON terstruktur dan retry otomatis ke fallback model.
     *
     * @param  string  $agentKey
     * @param  string  $systemPrompt
     * @param  string  $userPrompt
     * @param  array<int, string>  $requiredKeys
     * @return array{data: array<string, mixed>, model_used: string, used_fallback: bool, latency_ms: int}
     *
     * @throws NineRouterException Jika primary dan fallback model sama-sama gagal atau JSON tidak valid.
     */
    public function runJsonAgent(
        string $agentKey,
        string $systemPrompt,
        string $userPrompt,
        array $requiredKeys = [],
    ): array {
        $config = $this->resolveSingleAgent($agentKey);
        $models = array_values(array_filter([
            (string) $config['primary_model'],
            isset($config['fallback_model']) ? (string) $config['fallback_model'] : null,
        ]));

        $strictSystemPrompt = trim($systemPrompt)
            ."\n\nBALAS HANYA DENGAN 1 OBJEK JSON VALID tanpa teks pembuka, penjelasan, atau markdown.";

        $lastException = null;

        foreach ($models as $index => $model) {
            $usedFallback = $index > 0;
            $startedAt = hrtime(true);

            try {
                $result = $this->client->chatCompletion(
                    model: $model,
                    messages: [
                        ['role' => 'system', 'content' => $strictSystemPrompt],
                        ['role' => 'user', 'content' => $userPrompt],
                    ],
                    options: [
                        'temperature' => (float) $config['temperature'],
                        'max_tokens' => (int) $config['max_tokens'],
                        'expect_json' => true,
                    ],
                );

                $decoded = $this->extractJsonObject($result['content']);
                $this->assertRequiredKeys($decoded, $requiredKeys);

                $latencyMs = (int) ((hrtime(true) - $startedAt) / 1_000_000);
                $this->aiRepository->recordExecutionLog([
                    'agent_key' => $agentKey,
                    'model_used' => $model,
                    'used_fallback' => $usedFallback,
                    'status' => 'success',
                    'latency_ms' => $latencyMs,
                    'prompt_tokens' => $result['prompt_tokens'],
                    'completion_tokens' => $result['completion_tokens'],
                ]);

                return [
                    'data' => $decoded,
                    'model_used' => $model,
                    'used_fallback' => $usedFallback,
                    'latency_ms' => $latencyMs,
                ];
            } catch (\Throwable $exception) {
                $latencyMs = (int) ((hrtime(true) - $startedAt) / 1_000_000);
                $lastException = $exception;

                $this->aiRepository->recordExecutionLog([
                    'agent_key' => $agentKey,
                    'model_used' => $model,
                    'used_fallback' => $usedFallback,
                    'status' => 'failed',
                    'latency_ms' => $latencyMs,
                    'error_message' => $exception->getMessage(),
                ]);
            }
        }

        throw new NineRouterException(
            "Semua model untuk agen {$agentKey} gagal: ".($lastException?->getMessage() ?? 'Unknown error'),
            502,
        );
    }

    /**
     * Mengambil konfigurasi satu agen dari DB atau default config.
     *
     * @param  string  $agentKey
     * @return array<string, mixed>
     *
     * @throws NineRouterException Jika agentKey tidak terdaftar.
     */
    private function resolveSingleAgent(string $agentKey): array
    {
        $dbConfig = $this->aiRepository->findAgentConfig($agentKey);
        /** @var array<string, mixed>|null $default */
        $default = config("ai.agents.{$agentKey}");

        if ($dbConfig === null && $default === null) {
            throw new NineRouterException("Konfigurasi agen '{$agentKey}' tidak ditemukan.", 404);
        }

        return array_merge($default ?? [], $dbConfig ?? []);
    }

    /**
     * Mengekstrak objek JSON valid dari respons mentah LLM (termasuk jika dibungkus fence markdown).
     *
     * @param  string  $rawContent
     * @return array<string, mixed>
     *
     * @throws NineRouterException Jika teks tidak mengandung objek JSON valid.
     */
    private function extractJsonObject(string $rawContent): array
    {
        $trimmed = trim($rawContent);

        if (preg_match('/```(?:json)?\s*([\s\S]*?)\s*```/i', $trimmed, $matches) === 1) {
            $trimmed = trim($matches[1]);
        }

        $decoded = json_decode($trimmed, true);

        if (! is_array($decoded)) {
            $firstBrace = strpos($trimmed, '{');
            $lastBrace = strrpos($trimmed, '}');

            if ($firstBrace !== false && $lastBrace !== false && $lastBrace > $firstBrace) {
                $candidate = substr($trimmed, $firstBrace, ($lastBrace - $firstBrace) + 1);
                $decoded = json_decode($candidate, true);
            }
        }

        if (! is_array($decoded)) {
            throw new NineRouterException('Respons model tidak berupa objek JSON yang valid.', 502);
        }

        return $decoded;
    }

    /**
     * Memastikan seluruh kunci wajib ada pada payload JSON dari model.
     *
     * @param  array<string, mixed>  $payload
     * @param  array<int, string>  $requiredKeys
     * @return void
     *
     * @throws NineRouterException Jika ada key wajib yang tidak ada.
     */
    private function assertRequiredKeys(array $payload, array $requiredKeys): void
    {
        foreach ($requiredKeys as $key) {
            if (! array_key_exists($key, $payload)) {
                throw new NineRouterException("Output JSON AI tidak memiliki field wajib '{$key}'.", 502);
            }
        }
    }
}
