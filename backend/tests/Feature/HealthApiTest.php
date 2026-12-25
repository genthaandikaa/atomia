<?php

declare(strict_types=1);

namespace Tests\Feature;

use Tests\TestCase;

class HealthApiTest extends TestCase
{
    /**
     * Memastikan endpoint /api/v1/health mengembalikan format JSON standar SOP.
     *
     * @return void
     */
    public function test_health_endpoint_returns_standard_sop_envelope(): void
    {
        $response = $this->getJson('/api/v1/health');

        $response
            ->assertOk()
            ->assertJsonStructure([
                'status',
                'message',
                'data' => [
                    'status',
                    'app',
                    'version',
                    'database_connected',
                    'demo_mode',
                    'timestamp',
                ],
            ])
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.status', 'ok');
    }

    /**
     * Memastikan endpoint terproteksi mengembalikan format 401 standar SOP saat belum login.
     *
     * @return void
     */
    public function test_unauthenticated_auth_me_returns_sop_401_envelope(): void
    {
        $response = $this->getJson('/api/v1/auth/me');

        $response
            ->assertUnauthorized()
            ->assertJson([
                'status' => false,
                'message' => 'Sesi tidak valid atau belum login.',
            ]);
    }
}
