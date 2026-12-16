<?php

use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\HotelController;
use App\Http\Controllers\Api\HotelRoomController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::controller(CatalogController::class)->prefix('catalogs')->group(function () {
        Route::get('cities', 'cities');
        Route::get('room-types', 'roomTypes');
        Route::get('accommodations', 'accommodations');
    });

    Route::apiResource('hotels', HotelController::class);

    // scoped(): una habitación solo se resuelve si pertenece al hotel de la URL
    Route::apiResource('hotels.rooms', HotelRoomController::class)->scoped()->except('show');
});
