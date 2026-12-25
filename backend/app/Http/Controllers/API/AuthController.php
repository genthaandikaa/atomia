<?php

declare(strict_types=1);

namespace App\Http\Controllers\API;

use App\Helpers\ResponseHelper;
use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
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
}
