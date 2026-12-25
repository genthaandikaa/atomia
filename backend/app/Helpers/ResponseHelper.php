<?php

declare(strict_types=1);

namespace App\Helpers;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ResponseHelper
{
    /**
     * Mengembalikan response JSON sukses standar SOP.
     *
     * @param  mixed   $data
     * @param  string  $message
     * @param  int     $statusCode
     * @return JsonResponse
     */
    public static function success(
        mixed $data = null,
        string $message = 'Berhasil.',
        int $statusCode = 200,
    ): JsonResponse {
        $payload = [
            'status' => true,
            'message' => $message,
        ];

        if ($data !== null) {
            $payload['data'] = $data instanceof JsonResource
                ? $data->resolve(request())
                : $data;
        }

        return response()->json($payload, $statusCode);
    }

    /**
     * Mengembalikan response JSON sukses berhalaman (paginated) standar SOP.
     *
     * @param  ResourceCollection    $collection
     * @param  LengthAwarePaginator  $paginator
     * @param  string                $message
     * @param  int                   $statusCode
     * @return JsonResponse
     */
    public static function paginated(
        ResourceCollection $collection,
        LengthAwarePaginator $paginator,
        string $message = 'Berhasil.',
        int $statusCode = 200,
    ): JsonResponse {
        return response()->json([
            'status' => true,
            'message' => $message,
            'data' => $collection->resolve(request()),
            'pagination' => [
                'current_page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
            ],
        ], $statusCode);
    }

    /**
     * Mengembalikan response JSON error standar SOP.
     *
     * @param  string                     $message
     * @param  int                        $statusCode
     * @param  array<string, mixed>|null  $errors
     * @return JsonResponse
     */
    public static function error(
        string $message = 'Terjadi kesalahan pada server.',
        int $statusCode = 500,
        ?array $errors = null,
    ): JsonResponse {
        $payload = [
            'status' => false,
            'message' => $message,
        ];

        if ($errors !== null) {
            $payload['errors'] = $errors;
        }

        return response()->json($payload, $statusCode);
    }
}
