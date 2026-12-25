<?php

declare(strict_types=1);

namespace App\Services\AI;

use App\Exceptions\NineRouterException;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;

class NineRouterClient
{
    /**
     * Mengambil daftar model aktif dari endpoint /v1/models milik server 9Router.
     *
     * @param  string|null  $baseUrl
     * @param  string|null  $apiKey
     * @return array<int, array<string, mixed>>
     *
     * @throws NineRouterException Jika API key kosong, koneksi gagal, atau server mengembalikan error.
     */
    public function fetchModels(?string $baseUrl = null, ?string $apiKey = null): array
    {
        $resolvedBaseUrl = rtrim($baseUrl ?: (string) config('ai.base_url'), '/');
        $resolvedApiKey = $apiKey !== null ? $apiKey : (string) config('ai.api_key');
        $timeout = (int) config('ai.timeout_seconds', 45);

        if ($resolvedApiKey === '') {
            throw new NineRouterException('NINEROUTER_API_KEY belum diisi di konfigurasi environment.', 503);
        }

        try {
            $response = Http::baseUrl($resolvedBaseUrl)
                ->timeout($timeout)
                ->acceptJson()
                ->withToken($resolvedApiKey)
                ->get('/models');
        } catch (ConnectionException $exception) {
            throw new NineRouterException('Tidak dapat terhubung ke server 9Router: '.$exception->getMessage(), 503);
        }

        if ($response->failed()) {
            throw new NineRouterException(
                'Gagal sinkron model dari 9Router (HTTP '.$response->status().').',
                $response->status() ?: 502,
            );
        }

        $models = $response->json('data');

        return is_array($models) ? $models : [];
    }

    /**
     * Mengirim permintaan chat completion ke 9Router dengan penyesuaian structured JSON per provider.
     *
     * @param  string  $model
     * @param  array<int, array{role: string, content: string}>  $messages
     * @param  array{temperature?: float, max_tokens?: int, expect_json?: bool, base_url?: string, api_key?: string}  $options
     * @return array{content: string, prompt_tokens: int, completion_tokens: int, raw: array<string, mixed>}
     *
     * @throws NineRouterException Jika koneksi gagal, status HTTP error, atau isi respons kosong.
     */
    public function chatCompletion(string $model, array $messages, array $options = []): array
    {
        $resolvedBaseUrl = rtrim((string) ($options['base_url'] ?? config('ai.base_url')), '/');
        $resolvedApiKey = (string) ($options['api_key'] ?? config('ai.api_key'));
        $timeout = (int) config('ai.timeout_seconds', 45);

        if ($resolvedApiKey === '') {
            throw new NineRouterException('NINEROUTER_API_KEY belum diisi di konfigurasi environment.', 503);
        }

        $payload = [
            'model' => $model,
            'messages' => $messages,
            'temperature' => (float) ($options['temperature'] ?? 0.2),
            'max_tokens' => (int) ($options['max_tokens'] ?? 2048),
        ];

        $expectJson = (bool) ($options['expect_json'] ?? false);
        if ($expectJson && $this->supportsNativeJsonMode($model)) {
            $payload['response_format'] = ['type' => 'json_object'];
        }

        try {
            $response = Http::baseUrl($resolvedBaseUrl)
                ->timeout($timeout)
                ->acceptJson()
                ->asJson()
                ->withToken($resolvedApiKey)
                ->post('/chat/completions', $payload);
        } catch (ConnectionException $exception) {
            throw new NineRouterException('Timeout atau gagal koneksi ke 9Router: '.$exception->getMessage(), 504);
        }

        if ($response->failed()) {
            throw new NineRouterException(
                "Model {$model} mengembalikan error HTTP {$response->status()}.",
                $response->status() ?: 502,
            );
        }

        /** @var array<string, mixed> $body */
        $body = $response->json() ?? [];
        $content = (string) data_get($body, 'choices.0.message.content', '');

        if (trim($content) === '') {
            throw new NineRouterException("Model {$model} mengembalikan respons kosong.", 502);
        }

        return [
            'content' => $content,
            'prompt_tokens' => (int) data_get($body, 'usage.prompt_tokens', 0),
            'completion_tokens' => (int) data_get($body, 'usage.completion_tokens', 0),
            'raw' => $body,
        ];
    }

    /**
     * Memeriksa apakah model mendukung response_format json_object secara aman di 9Router.
     *
     * @param  string  $model
     * @return bool
     */
    public function supportsNativeJsonMode(string $model): bool
    {
        /** @var array<int, string> $prefixes */
        $prefixes = config('ai.json_mode_prefixes', ['cx/']);

        foreach ($prefixes as $prefix) {
            if (str_starts_with($model, $prefix)) {
                return true;
            }
        }

        return false;
    }
}
