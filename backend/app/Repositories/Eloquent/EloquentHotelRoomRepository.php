<?php

namespace App\Repositories\Eloquent;

use App\Models\HotelRoom;
use App\Repositories\Contracts\HotelRoomRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

/** Implementación Eloquent del repositorio de habitaciones por hotel. */
class EloquentHotelRoomRepository implements HotelRoomRepositoryInterface
{
    public function forHotel(int $hotelId): Collection
    {
        return HotelRoom::query()->with(['roomType', 'accommodation'])
            ->where('hotel_id', $hotelId)->orderBy('id')->get();
    }

    public function totalQuantity(int $hotelId, ?int $exceptRoomId = null): int
    {
        return (int) HotelRoom::query()
            ->where('hotel_id', $hotelId)
            ->when($exceptRoomId, fn ($q) => $q->whereKeyNot($exceptRoomId))
            ->sum('quantity');
    }

    public function combinationExists(int $hotelId, int $roomTypeId, int $accommodationId, ?int $exceptRoomId = null): bool
    {
        return HotelRoom::query()
            ->where(['hotel_id' => $hotelId, 'room_type_id' => $roomTypeId, 'accommodation_id' => $accommodationId])
            ->when($exceptRoomId, fn ($q) => $q->whereKeyNot($exceptRoomId))
            ->exists();
    }

    public function create(array $data): HotelRoom
    {
        return HotelRoom::create($data)->load(['roomType', 'accommodation']);
    }

    public function update(HotelRoom $room, array $data): HotelRoom
    {
        $room->update($data);

        return $room->load(['roomType', 'accommodation']);
    }

    public function delete(HotelRoom $room): void
    {
        $room->delete();
    }
}