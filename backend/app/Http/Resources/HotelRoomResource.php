<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HotelRoomResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'quantity' => $this->quantity,
            'room_type' => RoomTypeResource::make($this->whenLoaded('roomType')),
            'accommodation' => AccommodationResource::make($this->whenLoaded('accommodation')),
        ];
    }
}