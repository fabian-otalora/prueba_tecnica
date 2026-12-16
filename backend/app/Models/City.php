<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** Ciudad del catálogo. */
class City extends Model
{
    protected $fillable = ['name'];

    public function hotels(): HasMany
    {
        return $this->hasMany(Hotel::class);
    }
}