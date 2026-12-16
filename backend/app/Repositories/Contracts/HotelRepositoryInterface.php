<?php

namespace App\Repositories\Contracts;

use App\Models\Hotel;
use Illuminate\Database\Eloquent\Collection;

/** Contrato de persistencia de hoteles. */
interface HotelRepositoryInterface
{
    /** @return Collection<int, Hotel> */
    public function all(): Collection;

    /** Hotel con ciudad, habitaciones y total configurado. */
    public function findWithDetails(int $id): Hotel;

    public function create(array $data): Hotel;

    public function update(Hotel $hotel, array $data): Hotel;

    public function delete(Hotel $hotel): void;
}