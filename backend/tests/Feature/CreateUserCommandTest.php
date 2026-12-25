<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CreateUserCommandTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Memastikan command chronodesk:create-user dapat membuat akun lokal sesuai role.
     *
     * @return void
     */
    public function test_create_user_command_persists_user_with_username_and_role(): void
    {
        $this->artisan('chronodesk:create-user', [
            '--name' => 'Rizam Dev',
            '--username' => 'rizam.pm',
            '--email' => 'rizam@chronodesk.local',
            '--password' => 'password123',
            '--role' => 'pm',
        ])->assertSuccessful();

        $this->assertDatabaseHas('users', [
            'username' => 'rizam.pm',
            'email' => 'rizam@chronodesk.local',
            'role' => 'pm',
        ]);
    }

    /**
     * Memastikan command menolak role di luar daftar resmi.
     *
     * @return void
     */
    public function test_create_user_command_rejects_invalid_role(): void
    {
        $this->artisan('chronodesk:create-user', [
            '--name' => 'Invalid Role User',
            '--username' => 'invalid.user',
            '--email' => 'invalid@chronodesk.local',
            '--password' => 'password123',
            '--role' => 'guest',
        ])->assertFailed();
    }
}
