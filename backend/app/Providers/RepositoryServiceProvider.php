<?php

namespace App\Providers;

use App\Repositories\Contracts\CatalogRepositoryInterface;
use App\Repositories\Contracts\HotelRepositoryInterface;
use App\Repositories\Contracts\HotelRoomRepositoryInterface;
use App\Repositories\Eloquent\EloquentCatalogRepository;
use App\Repositories\Eloquent\EloquentHotelRepository;
use App\Repositories\Eloquent\EloquentHotelRoomRepository;
use Illuminate\Support\ServiceProvider;

/** Enlaza las abstracciones con sus implementaciones (Inversión de Dependencias). */
class RepositoryServiceProvider extends ServiceProvider
{
    public array $bindings = [
        HotelRepositoryInterface::class => EloquentHotelRepository::class,
        HotelRoomRepositoryInterface::class => EloquentHotelRoomRepository::class,
        CatalogRepositoryInterface::class => EloquentCatalogRepository::class,
    ];
}
