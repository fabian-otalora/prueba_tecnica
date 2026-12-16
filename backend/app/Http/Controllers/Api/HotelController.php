<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\HotelRequest;
use App\Http\Resources\HotelResource;
use App\Models\Hotel;
use App\Services\HotelService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

/** CRUD REST de hoteles. */
class HotelController extends Controller
{
    public function __construct(private readonly HotelService $service) {}

    /** GET /hotels */
    public function index(): AnonymousResourceCollection
    {
        return HotelResource::collection($this->service->list());
    }

    /** POST /hotels */
    public function store(HotelRequest $request): JsonResponse
    {
        return HotelResource::make($this->service->create($request->validated()))
            ->response()->setStatusCode(201);
    }

    /** GET /hotels/{hotel} */
    public function show(Hotel $hotel): HotelResource
    {
        return HotelResource::make($this->service->find($hotel->id));
    }

    /** PUT /hotels/{hotel} */
    public function update(HotelRequest $request, Hotel $hotel): HotelResource
    {
        return HotelResource::make($this->service->update($hotel, $request->validated()));
    }

    /** DELETE /hotels/{hotel} */
    public function destroy(Hotel $hotel): Response
    {
        $this->service->delete($hotel);

        return response()->noContent();
    }
}