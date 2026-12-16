<?php

namespace App\Rules;

use App\Repositories\Contracts\CatalogRepositoryInterface;
use Closure;
use Illuminate\Contracts\Validation\DataAwareRule;
use Illuminate\Contracts\Validation\ValidationRule;

/**
 * Valida que la acomodación esté permitida para el tipo de habitación:
 * Estándar → Sencilla/Doble · Junior → Triple/Cuádruple · Suite → Sencilla/Doble/Triple.
 */
class AccommodationAllowedForRoomType implements DataAwareRule, ValidationRule
{
    private array $data = [];

    public function __construct(private readonly CatalogRepositoryInterface $catalog) {}

    public function setData(array $data): static
    {
        $this->data = $data;

        return $this;
    }

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $roomTypeId = $this->data['room_type_id'] ?? null;

        // Si faltan datos, las reglas required/integer ya reportan el error.
        if (! is_numeric($roomTypeId) || ! is_numeric($value)) {
            return;
        }

        if (! $this->catalog->isAccommodationAllowed((int) $roomTypeId, (int) $value)) {
            $fail('La acomodación seleccionada no es válida para el tipo de habitación.');
        }
    }
}