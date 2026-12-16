<?php

namespace App\Repositories\Contracts;

use Illuminate\Database\Eloquent\Collection;

/** Contrato de lectura de catálogos. */
interface CatalogRepositoryInterface
{
    public function cities(): Collection;

    /** Tipos de habitación con sus acomodaciones permitidas. */
    public function roomTypes(): Collection;

    public function accommodations(): Collection;

    public function isAccommodationAllowed(int $roomTypeId, int $accommodationId): bool;
}