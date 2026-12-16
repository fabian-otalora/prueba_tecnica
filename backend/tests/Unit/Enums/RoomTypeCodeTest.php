<?php

namespace Tests\Unit\Enums;

use App\Enums\AccommodationCode as A;
use App\Enums\RoomTypeCode;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class RoomTypeCodeTest extends TestCase
{
    public static function rules(): array
    {
        return [
            'estándar' => [RoomTypeCode::ESTANDAR, [A::SENCILLA, A::DOBLE]],
            'junior' => [RoomTypeCode::JUNIOR, [A::TRIPLE, A::CUADRUPLE]],
            'suite' => [RoomTypeCode::SUITE, [A::SENCILLA, A::DOBLE, A::TRIPLE]],
        ];
    }

    #[DataProvider('rules')]
    public function test_allowed_accommodations_by_room_type(RoomTypeCode $type, array $expected): void
    {
        $this->assertSame($expected, $type->allowedAccommodations());
    }
}