<?php

declare(strict_types=1);

namespace App\Http\Controllers\API;

use App\Helpers\ResponseHelper;
use App\Http\Controllers\Controller;
use App\Http\Resources\HealthResource;
use App\Services\HealthService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class HealthController extends Controller
{
    /**
     * Inisialisasi HealthController dengan HealthService.
     *
     * @param  HealthService  $healthService
     */
    public function __construct(
        private readonly HealthService $healthService,
    ) {}

    /**
     * Menampilkan status kesehatan API dan koneksi database.
     *
     * @return JsonResponse
     */
    public function show(): JsonResponse
    {
        try {
            $status = $this->healthService->getSystemStatus();

            return ResponseHelper::success(
                data: new HealthResource($status),
                message: 'API berjalan normal.',
            );
        } catch (\Throwable $exception) {
            Log::error('HealthController@show', ['exception' => $exception]);

            return ResponseHelper::error(
                message: 'Gagal memeriksa status sistem.',
                statusCode: 500,
            );
        }
    }
}
