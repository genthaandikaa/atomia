<?php

declare(strict_types=1);

namespace App\Http\Controllers\API;

use App\Exceptions\NineRouterException;
use App\Helpers\ResponseHelper;
use App\Http\Controllers\Controller;
use App\Http\Resources\AiAgentConfigResource;
use App\Http\Resources\AiProviderSyncResource;
use App\Services\AI\AiOrchestratorService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class AiController extends Controller
{
    /**
     * Inisialisasi AiController dengan AiOrchestratorService.
     *
     * @param  AiOrchestratorService  $orchestrator
     */
    public function __construct(
        private readonly AiOrchestratorService $orchestrator,
    ) {}

    /**
     * Menampilkan konfigurasi 6 spesialis agen AI 9Router.
     *
     * @return JsonResponse
     */
    public function configs(): JsonResponse
    {
        try {
            $configs = $this->orchestrator->getAgentConfigurations();

            return ResponseHelper::success(
                data: AiAgentConfigResource::collection($configs),
                message: 'Konfigurasi agen AI berhasil diambil.',
            );
        } catch (\Throwable $exception) {
            Log::error('AiController@configs', ['exception' => $exception]);

            return ResponseHelper::error(
                message: 'Gagal mengambil konfigurasi agen AI.',
                statusCode: 500,
            );
        }
    }

    /**
     * Menyinkronkan katalog model aktif dari server 9Router (/v1/models).
     *
     * @return JsonResponse
     */
    public function syncModels(): JsonResponse
    {
        try {
            $result = $this->orchestrator->syncProviderCatalog();

            return ResponseHelper::success(
                data: new AiProviderSyncResource($result),
                message: 'Daftar model 9Router berhasil disinkronkan.',
            );
        } catch (NineRouterException $exception) {
            return ResponseHelper::error(
                message: $exception->getMessage(),
                statusCode: $exception->statusCode,
            );
        } catch (\Throwable $exception) {
            Log::error('AiController@syncModels', ['exception' => $exception]);

            return ResponseHelper::error(
                message: 'Gagal menyinkronkan katalog model 9Router.',
                statusCode: 500,
            );
        }
    }
}
