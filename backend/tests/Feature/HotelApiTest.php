<?php

namespace Tests\Feature;

use App\Models\Accommodation;
use App\Models\City;
use App\Models\RoomType;
use Database\Seeders\CatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class HotelApiTest extends TestCase
{
    use RefreshDatabase;

    protected bool $seed = true;
    protected string $seeder = CatalogSeeder::class;

    private function createHotel(array $overrides = []): TestResponse
    {
        return $this->postJson('/api/v1/hotels', array_merge([
            'name' => 'Decameron Cartagena',
            'address' => 'Calle 23 58-25',
            'city_id' => City::where('name', 'CARTAGENA')->value('id'),
            'nit' => '900123456-7',
            'max_rooms' => 43,
        ], $overrides));
    }

    private function room(string $type, string $accommodation, int $quantity): array
    {
        return [
            'room_type_id' => RoomType::where('code', $type)->value('id'),
            'accommodation_id' => Accommodation::where('code', $accommodation)->value('id'),
            'quantity' => $quantity,
        ];
    }

    public function test_registers_the_example_hotel(): void
    {
        $id = $this->createHotel()->assertCreated()->json('data.id');

        foreach ([['ESTANDAR', 'SENCILLA', 25], ['JUNIOR', 'TRIPLE', 12], ['ESTANDAR', 'DOBLE', 5], ['SUITE', 'SENCILLA', 1]] as [$t, $a, $q]) {
            $this->postJson("/api/v1/hotels/{$id}/rooms", $this->room($t, $a, $q))->assertCreated();
        }

        $this->getJson("/api/v1/hotels/{$id}")
            ->assertOk()
            ->assertJsonPath('data.configured_rooms', 43)
            ->assertJsonPath('data.available_rooms', 0);
    }

    public function test_rejects_duplicated_hotel(): void
    {
        $this->createHotel();
        $this->createHotel(['name' => 'decameron cartagena', 'nit' => '900999999-1'])
            ->assertUnprocessable()->assertJsonValidationErrors('name');
    }

    public function test_rejects_invalid_accommodation_for_room_type(): void
    {
        $id = $this->createHotel()->json('data.id');
        $this->postJson("/api/v1/hotels/{$id}/rooms", $this->room('JUNIOR', 'SENCILLA', 1))
            ->assertUnprocessable()->assertJsonValidationErrors('accommodation_id');
    }

    public function test_rejects_duplicated_type_and_accommodation(): void
    {
        $id = $this->createHotel()->json('data.id');
        $this->postJson("/api/v1/hotels/{$id}/rooms", $this->room('SUITE', 'DOBLE', 1))->assertCreated();
        $this->postJson("/api/v1/hotels/{$id}/rooms", $this->room('SUITE', 'DOBLE', 1))
            ->assertUnprocessable()->assertJsonValidationErrors('accommodation_id');
    }

    public function test_rejects_rooms_over_hotel_capacity(): void
    {
        $id = $this->createHotel(['max_rooms' => 10])->json('data.id');
        $this->postJson("/api/v1/hotels/{$id}/rooms", $this->room('ESTANDAR', 'DOBLE', 11))
            ->assertUnprocessable()->assertJsonValidationErrors('quantity');
    }

    public function test_rejects_nit_with_invalid_format(): void
    {
        foreach (['12345678-9', '1234567890-1', '123456789', '123456789-12', 'ABC456789-1'] as $nit) {
            $this->createHotel(['nit' => $nit])
                ->assertUnprocessable()
                ->assertJsonValidationErrors('nit');
        }
    }
}