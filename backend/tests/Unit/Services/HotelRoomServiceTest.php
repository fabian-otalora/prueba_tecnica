<?php

namespace Tests\Unit\Services;

use App\Exceptions\BusinessRuleException;
use App\Models\Hotel;
use App\Models\HotelRoom;
use App\Repositories\Contracts\HotelRoomRepositoryInterface;
use App\Services\HotelRoomService;
use Mockery;
use Mockery\MockInterface;
use Tests\TestCase;

/** Pruebas unitarias de las reglas de negocio, aisladas de la BD con mocks. */
class HotelRoomServiceTest extends TestCase
{
    private HotelRoomRepositoryInterface&MockInterface $rooms;
    private HotelRoomService $service;
    private Hotel $hotel;

    protected function setUp(): void
    {
        parent::setUp();
        $this->rooms = Mockery::mock(HotelRoomRepositoryInterface::class);
        $this->service = new HotelRoomService($this->rooms);
        $this->hotel = (new Hotel)->forceFill(['id' => 1, 'max_rooms' => 43]);
    }

    public function test_adds_room_when_capacity_is_available(): void
    {
        $data = ['room_type_id' => 1, 'accommodation_id' => 1, 'quantity' => 25];
        $this->rooms->shouldReceive('combinationExists')->once()->with(1, 1, 1, null)->andReturnFalse();
        $this->rooms->shouldReceive('totalQuantity')->once()->with(1, null)->andReturn(18);
        $this->rooms->shouldReceive('create')->once()->with([...$data, 'hotel_id' => 1])->andReturn(new HotelRoom($data));

        $this->assertSame(25, $this->service->add($this->hotel, $data)->quantity);
    }

    public function test_rejects_when_quantity_exceeds_max_rooms(): void
    {
        $this->rooms->shouldReceive('combinationExists')->andReturnFalse();
        $this->rooms->shouldReceive('totalQuantity')->andReturn(40);
        $this->rooms->shouldNotReceive('create');

        $this->expectException(BusinessRuleException::class);
        $this->service->add($this->hotel, ['room_type_id' => 1, 'accommodation_id' => 1, 'quantity' => 5]);
    }

    public function test_rejects_duplicated_type_and_accommodation(): void
    {
        $this->rooms->shouldReceive('combinationExists')->andReturnTrue();
        $this->rooms->shouldNotReceive('create');

        $this->expectException(BusinessRuleException::class);
        $this->service->add($this->hotel, ['room_type_id' => 1, 'accommodation_id' => 1, 'quantity' => 1]);
    }

    public function test_update_excludes_current_room_from_capacity(): void
    {
        $room = (new HotelRoom)->forceFill(['id' => 7, 'quantity' => 10]);
        $data = ['room_type_id' => 1, 'accommodation_id' => 1, 'quantity' => 13];
        $this->rooms->shouldReceive('combinationExists')->with(1, 1, 1, 7)->andReturnFalse();
        $this->rooms->shouldReceive('totalQuantity')->with(1, 7)->andReturn(30); // 30 + 13 = 43 ≤ 43
        $this->rooms->shouldReceive('update')->once()->andReturn($room);

        $this->assertSame($room, $this->service->update($this->hotel, $room, $data));
    }
}