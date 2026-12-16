<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Acomodación del catálogo (Sencilla, Doble, Triple, Cuádruple). */
class Accommodation extends Model
{
    protected $fillable = ['code', 'name'];
}