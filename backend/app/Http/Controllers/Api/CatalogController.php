<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AccommodationResource;
use App\Http\Resources\CityResource;
use App\Http\Resources\RoomTypeResource;
use App\Repositories\Contracts\CatalogRepositoryInterface;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/** Endpoints de solo lectura para los catálogos. */
class CatalogController extends Controller
{
    public function __construct(private readonly CatalogRepositoryInterface $catalog) {}

    public function cities(): AnonymousResourceCollection
    {
        return CityResource::collection($this->catalog->cities());
    }

    public function roomTypes(): AnonymousResourceCollection
    {
        return RoomTypeResource::collection($this->catalog->roomTypes());
    }

    public function accommodations(): AnonymousResourceCollection
    {
        return AccommodationResource::collection($this->catalog->accommodations());
    }
}