<?php

namespace App\Enums;

/**
 * Tipos de habitación y las acomodaciones que permite cada uno.
 * Es la fuente única de la regla de negocio; el seeder la lleva a la BD.
 */
enum RoomTypeCode: string
{
    case ESTANDAR = 'ESTANDAR';
    case JUNIOR = 'JUNIOR';
    case SUITE = 'SUITE';

    public function label(): string
    {
        return match ($this) {
            self::ESTANDAR => 'Estándar',
            self::JUNIOR => 'Junior',
            self::SUITE => 'Suite',
        };
    }

    /** @return list<AccommodationCode> */
    public function allowedAccommodations(): array
    {
        return match ($this) {
            self::ESTANDAR => [AccommodationCode::SENCILLA, AccommodationCode::DOBLE],
            self::JUNIOR => [AccommodationCode::TRIPLE, AccommodationCode::CUADRUPLE],
            self::SUITE => [AccommodationCode::SENCILLA, AccommodationCode::DOBLE, AccommodationCode::TRIPLE],
        };
    }
}