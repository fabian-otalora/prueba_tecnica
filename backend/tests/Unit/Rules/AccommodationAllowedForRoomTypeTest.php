<?php

namespace Tests\Unit\Rules;

use App\Repositories\Contracts\CatalogRepositoryInterface;
use App\Rules\AccommodationAllowedForRoomType;
use Mockery;
use Tests\TestCase;

class AccommodationAllowedForRoomTypeTest extends TestCase
{
    private function runRule(bool $allowed): bool
    {
        $catalog = Mockery::mock(CatalogRepositoryInterface::class);
        $catalog->shouldReceive('isAccommodationAllowed')->with(2, 1)->andReturn($allowed);

        $failed = false;
        (new AccommodationAllowedForRoomType($catalog))
            ->setData(['room_type_id' => 2])
            ->validate('accommodation_id', 1, function () use (&$failed) { $failed = true; });

        return $failed;
    }

    public function test_fails_when_accommodation_is_not_allowed(): void
    {
        $this->assertTrue($this->runRule(false));
    }

    public function test_passes_when_accommodation_is_allowed(): void
    {
        $this->assertFalse($this->runRule(true));
    }
}