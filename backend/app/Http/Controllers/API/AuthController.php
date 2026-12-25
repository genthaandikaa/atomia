<?php

declare(strict_types=1);

namespace App\Http\Controllers\API;

use App\Helpers\ResponseHelper;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Resources\AuthSessionResource;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    /**
     * Inisialisasi AuthController dengan AuthService.
     *
     * @param  AuthService  $authService
     */
    public function __construct(
        private readonly AuthService $authService,
    ) {}

    /**
     * Memproses login pengguna dengan username atau email dan mengembalikan token Sanctum.
     *
     * @param  LoginRequest  $request
     * @return JsonResponse
     */
    public function login(LoginRequest $request): JsonResponse
    {
        try {
            $validated = $request->validated();
            $session = $this->authService->attemptLogin(
                identifier: (string) $validated['identifier'],
                password: (string) $validated['password'],
            );

            return ResponseHelper::success(
                data: new AuthSessionResource($session),
                message: 'Berhasil masuk ke akun.',
            );
        } catch (AuthenticationException $exception) {
            return ResponseHelper::error(
                message: $exception->getMessage(),
                statusCode: 401,
            );
        } catch (\Throwable $exception) {
            Log::error('AuthController@login', ['exception' => $exception]);

            return ResponseHelper::error(
                message: 'Gagal memproses permintaan masuk.',
                statusCode: 500,
            );
        }
    }

    /**
     * Menampilkan profil pengguna yang sedang terautentikasi.
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function me(Request $request): JsonResponse
    {
        try {
            $user = $request->user();

            if ($user === null) {
                return ResponseHelper::error(
                    message: 'Sesi tidak valid atau sudah berakhir.',
                    statusCode: 401,
                );
            }

            return ResponseHelper::success(
                data: new UserResource($user),
                message: 'Profil pengguna berhasil diambil.',
            );
        } catch (\Throwable $exception) {
            Log::error('AuthController@me', ['exception' => $exception]);

            return ResponseHelper::error(
                message: 'Gagal mengambil profil pengguna.',
                statusCode: 500,
            );
        }
    }

    /**
     * Mencabut sesi pengguna yang sedang login.
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function logout(Request $request): JsonResponse
    {
        try {
            $user = $request->user();

            if ($user !== null) {
                $this->authService->logout($user);
            }

            return ResponseHelper::success(
                data: null,
                message: 'Berhasil keluar dari akun.',
            );
        } catch (\Throwable $exception) {
            Log::error('AuthController@logout', ['exception' => $exception]);

            return ResponseHelper::error(
                message: 'Gagal keluar dari akun.',
                statusCode: 500,
            );
        }
    }
}
