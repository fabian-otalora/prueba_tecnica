<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/** Tipo de habitación (Estándar, Junior, Suite). */
class RoomType extends Model
{
    protected $fillable = ['code', 'name'];

    /** Acomodaciones permitidas para este tipo. */
    public function accommodations(): BelongsToMany
    {
        return $this->belongsToMany(Accommodation::class, 'room_type_accommodation');
    }
}