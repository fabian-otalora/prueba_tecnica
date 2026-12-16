<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Hotel de la compañía.
 *
 * @property int $id
 * @property string $name
 * @property int $max_rooms
 */
class Hotel extends Model
{
    protected $fillable = ['name', 'address', 'city_id', 'nit', 'max_rooms'];

    protected function casts(): array
    {
        return ['max_rooms' => 'integer', 'city_id' => 'integer'];
    }

    /** Guarda el nombre normalizado en mayúsculas para evitar duplicados por formato. */
    protected function name(): Attribute
    {
        return Attribute::make(set: fn (string $value) => mb_strtoupper(trim($value)));
    }

    public function city(): BelongsTo
    {
        return $this->belongsTo(City::class);
    }

    public function rooms(): HasMany
    {
        return $this->hasMany(HotelRoom::class);
    }
}