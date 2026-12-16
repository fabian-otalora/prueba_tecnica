<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** Hotel con el resumen de capacidad (configuradas y disponibles). */
class HotelResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $configured = (int) ($this->rooms_sum_quantity ?? 0);

        return [
            'id' => $this->id,
            'name' => $this->name,
            'address' => $this->address,
            'nit' => $this->nit,
            'max_rooms' => $this->max_rooms,
            'configured_rooms' => $configured,
            'available_rooms' => $this->max_rooms - $configured,
            'city' => CityResource::make($this->whenLoaded('city')),
            'rooms' => HotelRoomResource::collection($this->whenLoaded('rooms')),
        ];
    }
}