<?php

namespace App\Repositories\Eloquent;

use App\Models\Hotel;
use App\Repositories\Contracts\HotelRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

/** Implementación Eloquent del repositorio de hoteles. */
class EloquentHotelRepository implements HotelRepositoryInterface
{
    public function all(): Collection
    {
        return Hotel::query()->with('city')->withSum('rooms', 'quantity')->orderBy('name')->get();
    }

    public function findWithDetails(int $id): Hotel
    {
        return Hotel::query()
            ->with(['city', 'rooms' => fn ($q) => $q->orderBy('id'), 'rooms.roomType', 'rooms.accommodation'])
            ->withSum('rooms', 'quantity')
            ->findOrFail($id);
    }

    public function create(array $data): Hotel
    {
        return Hotel::create($data);
    }

    public function update(Hotel $hotel, array $data): Hotel
    {
        $hotel->update($data);

        return $hotel;
    }

    public function delete(Hotel $hotel): void
    {
        $hotel->delete();
    }
}