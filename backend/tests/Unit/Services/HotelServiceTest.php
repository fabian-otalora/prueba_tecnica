<?php

namespace Tests\Unit\Services;

use App\Exceptions\BusinessRuleException;
use App\Models\Hotel;
use App\Repositories\Contracts\HotelRepositoryInterface;
use App\Repositories\Contracts\HotelRoomRepositoryInterface;
use App\Services\HotelService;
use Mockery;
use Tests\TestCase;

class HotelServiceTest extends TestCase
{
    public function test_cannot_reduce_max_rooms_below_configured(): void
    {
        $hotels = Mockery::mock(HotelRepositoryInterface::class);
        $rooms = Mockery::mock(HotelRoomRepositoryInterface::class);
        $rooms->shouldReceive('totalQuantity')->with(1)->andReturn(43);
        $hotels->shouldNotReceive('update');

        $this->expectException(BusinessRuleException::class);
        (new HotelService($hotels, $rooms))
            ->update((new Hotel)->forceFill(['id' => 1, 'max_rooms' => 43]), ['max_rooms' => 40]);
    }
}