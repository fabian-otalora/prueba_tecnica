<?php

namespace App\Services;

use App\Exceptions\BusinessRuleException;
use App\Models\Hotel;
use App\Models\HotelRoom;
use App\Repositories\Contracts\HotelRoomRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

/**
 * Configuración de habitaciones de un hotel.
 * Reglas: combinación tipo + acomodación única y total ≤ máximo del hotel.
 */
class HotelRoomService
{
    public function __construct(private readonly HotelRoomRepositoryInterface $rooms) {}

    public function list(Hotel $hotel): Collection
    {
        return $this->rooms->forHotel($hotel->id);
    }

    /** @throws BusinessRuleException */
    public function add(Hotel $hotel, array $data): HotelRoom
    {
        $this->ensureUniqueCombination($hotel, $data);
        $this->ensureCapacity($hotel, (int) $data['quantity']);

        return $this->rooms->create([...$data, 'hotel_id' => $hotel->id]);
    }

    /** @throws BusinessRuleException */
    public function update(Hotel $hotel, HotelRoom $room, array $data): HotelRoom
    {
        $this->ensureUniqueCombination($hotel, $data, $room->id);
        $this->ensureCapacity($hotel, (int) $data['quantity'], $room->id);

        return $this->rooms->update($room, $data);
    }

    public function remove(HotelRoom $room): void
    {
        $this->rooms->delete($room);
    }

    private function ensureUniqueCombination(Hotel $hotel, array $data, ?int $exceptId = null): void
    {
        $exists = $this->rooms->combinationExists(
            $hotel->id, (int) $data['room_type_id'], (int) $data['accommodation_id'], $exceptId
        );

        if ($exists) {
            throw new BusinessRuleException(
                'El hotel ya tiene configurado ese tipo de habitación con esa acomodación.',
                'accommodation_id'
            );
        }
    }

    private function ensureCapacity(Hotel $hotel, int $quantity, ?int $exceptId = null): void
    {
        $available = $hotel->max_rooms - $this->rooms->totalQuantity($hotel->id, $exceptId);

        if ($quantity > $available) {
            throw new BusinessRuleException(
                "La cantidad supera las habitaciones disponibles del hotel ({$available}).",
                'quantity'
            );
        }
    }
}