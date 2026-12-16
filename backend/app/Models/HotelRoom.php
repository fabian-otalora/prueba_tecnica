<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Configuración de habitaciones: cantidad de un tipo y acomodación en un hotel. */
class HotelRoom extends Model
{
    protected $fillable = ['hotel_id', 'room_type_id', 'accommodation_id', 'quantity'];

    protected function casts(): array
    {
        return [
            'hotel_id' => 'integer',
            'room_type_id' => 'integer',
            'accommodation_id' => 'integer',
            'quantity' => 'integer',
        ];
    }

    public function hotel(): BelongsTo
    {
        return $this->belongsTo(Hotel::class);
    }

    public function roomType(): BelongsTo
    {
        return $this->belongsTo(RoomType::class);
    }

    public function accommodation(): BelongsTo
    {
        return $this->belongsTo(Accommodation::class);
    }
}