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
     * Memastikan login tanpa identifier/password mengembalikan 422 standar SOP.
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
            ->assertJsonStructure(['errors' => ['identifier', 'password']]);
    }

    /**
     * Memastikan login saat akun belum ada atau salah mengembalikan 401 standar SOP.
     *
     * @return void
     */
    public function test_login_with_unknown_user_returns_401_sop_error(): void
    {
        $response = $this->postJson('/api/v1/auth/login', [
            'identifier' => 'tidakada',
            'password' => 'rahasia123',
        ]);

        $response
            ->assertUnauthorized()
            ->assertJson([
                'status' => false,
                'message' => 'Username, email, atau kata sandi salah.',
            ]);
    }

    /**
     * Memastikan login valid dapat menggunakan email maupun username dan mengembalikan role.
     *
     * @return void
     */
    public function test_login_supports_both_email_and_username_and_returns_role(): void
    {
        $user = User::factory()->create([
            'username' => 'hrd.rina',
            'email' => 'hrd@chronodesk.test',
            'password' => 'password123',
            'role' => 'hrd',
        ]);

        $emailLogin = $this->postJson('/api/v1/auth/login', [
            'identifier' => $user->email,
            'password' => 'password123',
        ]);

        $emailLogin
            ->assertOk()
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.user.username', 'hrd.rina')
            ->assertJsonPath('data.user.email', 'hrd@chronodesk.test')
            ->assertJsonPath('data.user.role', 'hrd');

        $usernameLogin = $this->postJson('/api/v1/auth/login', [
            'identifier' => 'hrd.rina',
            'password' => 'password123',
        ]);

        $usernameLogin
            ->assertOk()
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.user.role', 'hrd');

        $token = (string) $usernameLogin->json('data.token');
        $this->assertNotEmpty($token);

        $meResponse = $this->withToken($token)->getJson('/api/v1/auth/me');
        $meResponse
            ->assertOk()
            ->assertJsonPath('status', true)
            ->assertJsonPath('data.username', 'hrd.rina')
            ->assertJsonPath('data.role', 'hrd');

        $logoutResponse = $this->withToken($token)->postJson('/api/v1/auth/logout');
        $logoutResponse
            ->assertOk()
            ->assertJsonPath('status', true);
    }
}
