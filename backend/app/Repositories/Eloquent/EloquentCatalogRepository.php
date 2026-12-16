<?php

namespace App\Repositories\Eloquent;

use App\Models\Accommodation;
use App\Models\City;
use App\Models\RoomType;
use App\Repositories\Contracts\CatalogRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

/** Lectura de catálogos con Eloquent. */
class EloquentCatalogRepository implements CatalogRepositoryInterface
{
    public function cities(): Collection
    {
        return City::query()->orderBy('name')->get();
    }

    public function roomTypes(): Collection
    {
        return RoomType::query()
            ->with(['accommodations' => fn ($q) => $q->orderBy('accommodations.id')])
            ->orderBy('id')->get();
    }

    public function accommodations(): Collection
    {
        return Accommodation::query()->orderBy('id')->get();
    }

    public function isAccommodationAllowed(int $roomTypeId, int $accommodationId): bool
    {
        return DB::table('room_type_accommodation')
            ->where('room_type_id', $roomTypeId)
            ->where('accommodation_id', $accommodationId)
            ->exists();
    }
}