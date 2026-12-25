<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AiProviderSyncResource extends JsonResource
{
    /**
     * Mengubah hasil sinkronisasi model 9Router menjadi representasi API.
     *
     * @param  Request  $request
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'provider' => $this->resource['provider'],
            'base_url' => $this->resource['base_url'],
            'model_count' => $this->resource['model_count'],
            'models' => $this->resource['models'],
        ];
    }
}
