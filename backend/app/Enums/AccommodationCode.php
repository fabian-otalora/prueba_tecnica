<?php

namespace App\Enums;

/**
 * Acomodaciones del catálogo.
 */
enum AccommodationCode: string
{
    case SENCILLA = 'SENCILLA';
    case DOBLE = 'DOBLE';
    case TRIPLE = 'TRIPLE';
    case CUADRUPLE = 'CUADRUPLE';

    /** Nombre legible para mostrar. */
    public function label(): string
    {
        return match ($this) {
            self::SENCILLA => 'Sencilla',
            self::DOBLE => 'Doble',
            self::TRIPLE => 'Triple',
            self::CUADRUPLE => 'Cuádruple',
        };
    }
}