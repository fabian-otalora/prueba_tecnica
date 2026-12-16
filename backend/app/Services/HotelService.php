<?php

namespace App\Services;

use App\Exceptions\BusinessRuleException;
use App\Models\Hotel;
use App\Repositories\Contracts\HotelRepositoryInterface;
use App\Repositories\Contracts\HotelRoomRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

/** Casos de uso de hoteles. */
class HotelService
{
    public function __construct(
        private readonly HotelRepositoryInterface $hotels,
        private readonly HotelRoomRepositoryInterface $rooms,
    ) {}

    public function list(): Collection
    {
        return $this->hotels->all();
    }

    public function find(int $id): Hotel
    {
        return $this->hotels->findWithDetails($id);
    }

    public function create(array $data): Hotel
    {
        $hotel = $this->hotels->create($data);

        return $this->hotels->findWithDetails($hotel->id);
    }

    /**
     * Actualiza el hotel.
     *
     * @throws BusinessRuleException si el nuevo máximo es menor que las habitaciones ya configuradas.
     */
    public function update(Hotel $hotel, array $data): Hotel
    {
        $configured = $this->rooms->totalQuantity($hotel->id);

        if ((int) $data['max_rooms'] < $configured) {
            throw new BusinessRuleException(
                "El máximo de habitaciones no puede ser menor a las ya configuradas ({$configured}).",
                'max_rooms'
            );
        }

        $this->hotels->update($hotel, $data);

        return $this->hotels->findWithDetails($hotel->id);
    }

    public function delete(Hotel $hotel): void
    {
        $this->hotels->delete($hotel);
    }
}