<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use App\Services\AI\AiOrchestratorService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class NineRouterOrchestratorTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Memastikan sinkronisasi /v1/models mengirim Bearer key dan menyimpan model ke ai_providers.
     *
     * @return void
     */
    public function test_sync_models_fetches_catalog_and_persists_to_ai_providers(): void
    {
        config([
            'ai.base_url' => 'http://127.0.0.1:20128/v1',
            'ai.api_key' => 'sk-test-ninerouter',
        ]);

        Http::fake([
            'http://127.0.0.1:20128/v1/models' => Http::response([
                'data' => [
                    ['id' => 'cx/gpt-6.2-sol'],
                    ['id' => 'ag/claude-sonnet-4-6'],
                    ['id' => 'ag/gemini-3.8-flash'],
                ],
            ], 200),
        ]);

        $admin = User::factory()->create(['role' => 'super_admin']);

        $response = $this->actingAs($admin)->postJson('/api/v1/ai/providers/sync-models');

        $response
            ->assertOk()
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.model_count', 3)
            ->assertJsonPath('data.models.0', 'cx/gpt-6.2-sol');

        $this->assertDatabaseHas('ai_providers', [
            'slug' => '9router',
            'base_url' => 'http://127.0.0.1:20128/v1',
        ]);

        Http::assertSent(fn (Request $request): bool => $request->hasHeader('Authorization', 'Bearer sk-test-ninerouter'));
    }

    /**
     * Memastikan response_format hanya dikirim ke model cx/* dan fallback berjalan mulus saat primary gagal.
     *
     * @return void
     */
    public function test_orchestrator_applies_json_mode_only_to_cx_and_falls_back_on_error(): void
    {
        config([
            'ai.base_url' => 'http://127.0.0.1:20128/v1',
            'ai.api_key' => 'sk-test-ninerouter',
        ]);

        Http::fake([
            'http://127.0.0.1:20128/v1/chat/completions' => function (Request $request) {
                $body = $request->data();

                if ($body['model'] === 'cx/gpt-6.2-sol') {
                    // Model cx/* wajib mengirim response_format json_object.
                    $this->assertSame(['type' => 'json_object'], $body['response_format'] ?? null);

                    return Http::response(['error' => ['message' => 'rate limited']], 503);
                }

                // Fallback ag/* tidak boleh dipaksa mengirim response_format json_object.
                $this->assertArrayNotHasKey('response_format', $body);

                return Http::response([
                    'choices' => [
                        [
                            'message' => [
                                'content' => "```json\n{\"tasks\": [{\"day\": 1, \"title\": \"Setup RBAC\"}]}\n```",
                            ],
                        ],
                    ],
                    'usage' => ['prompt_tokens' => 120, 'completion_tokens' => 45],
                ], 200);
            },
        ]);

        /** @var AiOrchestratorService $orchestrator */
        $orchestrator = app(AiOrchestratorService::class);
        $result = $orchestrator->runJsonAgent(
            agentKey: 'planner',
            systemPrompt: 'Kamu adalah Planner Agent.',
            userPrompt: 'Pecah proyek menjadi task harian.',
            requiredKeys: ['tasks'],
        );

        $this->assertTrue($result['used_fallback']);
        $this->assertSame('ag/gemini-4-hydrogen-high', $result['model_used']);
        $this->assertSame('Setup RBAC', $result['data']['tasks'][0]['title']);

        $this->assertDatabaseHas('ai_agent_logs', [
            'agent_key' => 'planner',
            'model_used' => 'cx/gpt-6.2-sol',
            'status' => 'failed',
        ]);

        $this->assertDatabaseHas('ai_agent_logs', [
            'agent_key' => 'planner',
            'model_used' => 'ag/gemini-4-hydrogen-high',
            'used_fallback' => 1,
            'status' => 'success',
        ]);
    }
}
