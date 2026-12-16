<?php

namespace App\Repositories\Contracts;

use App\Models\HotelRoom;
use Illuminate\Database\Eloquent\Collection;

/** Contrato de persistencia de la configuración de habitaciones. */
interface HotelRoomRepositoryInterface
{
    /** @return Collection<int, HotelRoom> */
    public function forHotel(int $hotelId): Collection;

    /** Suma de habitaciones configuradas, sin contar opcionalmente un registro. */
    public function totalQuantity(int $hotelId, ?int $exceptRoomId = null): int;

    /** Indica si el hotel ya tiene esa combinación tipo + acomodación. */
    public function combinationExists(int $hotelId, int $roomTypeId, int $accommodationId, ?int $exceptRoomId = null): bool;

    public function create(array $data): HotelRoom;

    public function update(HotelRoom $room, array $data): HotelRoom;

    public function delete(HotelRoom $room): void;
}