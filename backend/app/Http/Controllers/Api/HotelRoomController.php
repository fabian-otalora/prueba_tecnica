<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\HotelRoomRequest;
use App\Http\Resources\HotelRoomResource;
use App\Models\Hotel;
use App\Models\HotelRoom;
use App\Services\HotelRoomService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

/** Recurso anidado /hotels/{hotel}/rooms. */
class HotelRoomController extends Controller
{
    public function __construct(private readonly HotelRoomService $service) {}

    public function index(Hotel $hotel): AnonymousResourceCollection
    {
        return HotelRoomResource::collection($this->service->list($hotel));
    }

    public function store(HotelRoomRequest $request, Hotel $hotel): JsonResponse
    {
        return HotelRoomResource::make($this->service->add($hotel, $request->validated()))
            ->response()->setStatusCode(201);
    }

    public function update(HotelRoomRequest $request, Hotel $hotel, HotelRoom $room): HotelRoomResource
    {
        return HotelRoomResource::make($this->service->update($hotel, $room, $request->validated()));
    }

    public function destroy(Hotel $hotel, HotelRoom $room): Response
    {
        $this->service->remove($room);

        return response()->noContent();
    }
}