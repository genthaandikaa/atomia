<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Memastikan login tanpa email/password mengembalikan 422 standar SOP.
     *
     * @return void
     */
    public function test_login_validation_returns_422_sop_envelope(): void
    {
        $response = $this->postJson('/api/v1/auth/login', []);

        $response
            ->assertStatus(422)
            ->assertJson([
                'status' => false,
                'message' => 'Validasi gagal.',
            ])
            ->assertJsonStructure(['errors' => ['email', 'password']]);
    }

    /**
     * Memastikan login saat akun belum ada atau salah mengembalikan 401 standar SOP.
     *
     * @return void
     */
    public function test_login_with_unknown_user_returns_401_sop_error(): void
    {
        $response = $this->postJson('/api/v1/auth/login', [
            'email' => 'tidakada@chronodesk.test',
            'password' => 'rahasia123',
        ]);

        $response
            ->assertUnauthorized()
            ->assertJson([
                'status' => false,
                'message' => 'Email atau kata sandi salah.',
            ]);
    }

    /**
     * Memastikan login valid mengembalikan token dan role sesuai pengguna.
     *
     * @return void
     */
    public function test_login_with_valid_credentials_returns_token_and_role(): void
    {
        $user = User::factory()->create([
            'email' => 'hrd@chronodesk.test',
            'password' => 'password123',
            'role' => 'hrd',
        ]);

        $loginResponse = $this->postJson('/api/v1/auth/login', [
            'email' => $user->email,
            'password' => 'password123',
        ]);

        $loginResponse
            ->assertOk()
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.user.email', 'hrd@chronodesk.test')
            ->assertJsonPath('data.user.role', 'hrd');

        $token = (string) $loginResponse->json('data.token');
        $this->assertNotEmpty($token);

        $meResponse = $this->withToken($token)->getJson('/api/v1/auth/me');
        $meResponse
            ->assertOk()
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.role', 'hrd');

        $logoutResponse = $this->withToken($token)->postJson('/api/v1/auth/logout');
        $logoutResponse
            ->assertOk()
            ->assertJsonPath('status', true);
    }
}
