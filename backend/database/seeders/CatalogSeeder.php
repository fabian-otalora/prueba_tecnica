<?php

namespace Database\Seeders;

use App\Enums\AccommodationCode;
use App\Enums\RoomTypeCode;
use App\Models\Accommodation;
use App\Models\City;
use App\Models\RoomType;
use Illuminate\Database\Seeder;

/**
 * Carga los catálogos y las reglas tipo ↔ acomodación.
 * Es idempotente: se puede ejecutar varias veces.
 */
class CatalogSeeder extends Seeder
{
    private const CITIES = [
        'BARRANQUILLA', 'BOGOTÁ', 'CALI', 'CARTAGENA',
        'MEDELLÍN', 'SAN ANDRÉS', 'SANTA MARTA', 'VILLAVICENCIO',
    ];

    public function run(): void
    {
        foreach (self::CITIES as $city) {
            City::firstOrCreate(['name' => $city]);
        }

        foreach (AccommodationCode::cases() as $accommodation) {
            Accommodation::updateOrCreate(['code' => $accommodation->value], ['name' => $accommodation->label()]);
        }

        foreach (RoomTypeCode::cases() as $type) {
            $roomType = RoomType::updateOrCreate(['code' => $type->value], ['name' => $type->label()]);
            $codes = array_map(fn (AccommodationCode $a) => $a->value, $type->allowedAccommodations());
            $roomType->accommodations()->sync(Accommodation::whereIn('code', $codes)->pluck('id'));
        }
    }
}