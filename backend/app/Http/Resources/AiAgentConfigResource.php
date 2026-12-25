<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AiAgentConfigResource extends JsonResource
{
    /**
     * Mengubah data konfigurasi agen AI menjadi representasi API yang aman.
     *
     * @param  Request  $request
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'agent_key' => $this->resource['agent_key'],
            'display_name' => $this->resource['display_name'],
            'primary_model' => $this->resource['primary_model'],
            'fallback_model' => $this->resource['fallback_model'],
            'temperature' => $this->resource['temperature'],
            'max_tokens' => $this->resource['max_tokens'],
            'native_json_mode' => $this->resource['native_json_mode'],
            'is_active' => $this->resource['is_active'],
        ];
    }
}
