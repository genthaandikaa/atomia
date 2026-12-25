<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Repositories\Interfaces\UserRepositoryInterface;
use Illuminate\Console\Command;

class CreateChronoDeskUserCommand extends Command
{
    /**
     * Daftar peran resmi ChronoDesk yang diizinkan.
     *
     * @var array<int, string>
     */
    private const ALLOWED_ROLES = [
        'employee',
        'pm',
        'hrd',
        'dept_head',
        'super_admin',
    ];

    /**
     * Nama dan argumen command Artisan.
     *
     * @var string
     */
    protected $signature = 'chronodesk:create-user
                            {--name= : Nama lengkap pengguna}
                            {--username= : Username unik untuk login}
                            {--email= : Alamat email perusahaan}
                            {--password= : Kata sandi minimal 6 karakter}
                            {--role= : Peran akun (employee|pm|hrd|dept_head|super_admin)}';

    /**
     * Deskripsi command Artisan.
     *
     * @var string
     */
    protected $description = 'Membuat akun lokal untuk pengujian login per role tanpa seeder dummy';

    /**
     * Menjalankan pembuatan akun lokal sesuai input tim.
     *
     * @param  UserRepositoryInterface  $userRepository
     * @return int
     */
    public function handle(UserRepositoryInterface $userRepository): int
    {
        $name = (string) ($this->option('name') ?: $this->ask('Nama lengkap'));
        $username = (string) ($this->option('username') ?: $this->ask('Username'));
        $email = (string) ($this->option('email') ?: $this->ask('Email'));
        $password = (string) ($this->option('password') ?: $this->secret('Kata sandi (min. 6 karakter)'));
        $role = (string) ($this->option('role') ?: $this->choice('Pilih role', self::ALLOWED_ROLES, 0));

        if (! in_array($role, self::ALLOWED_ROLES, true)) {
            $this->error('Role tidak valid. Pilih salah satu: '.implode(', ', self::ALLOWED_ROLES));

            return self::FAILURE;
        }

        if (mb_strlen($password) < 6) {
            $this->error('Kata sandi minimal 6 karakter.');

            return self::FAILURE;
        }

        $user = $userRepository->upsertByEmail([
            'name' => $name,
            'username' => $username !== '' ? $username : null,
            'email' => $email,
            'password' => $password,
            'role' => $role,
        ]);

        $this->info("Akun siap dipakai login: {$user->username} / {$user->email} (role: {$user->role})");

        return self::SUCCESS;
    }
}
