<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HealthResource extends JsonResource
{
    /**
     * Mengubah data status kesehatan sistem menjadi array respons API.
     *
     * @param  Request  $request
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'status' => $this->resource['status'],
            'app' => $this->resource['app'],
            'version' => $this->resource['version'],
            'database_connected' => $this->resource['database_connected'],
            'demo_mode' => $this->resource['demo_mode'],
            'timestamp' => $this->resource['timestamp'],
        ];
    }
}
