<?php

namespace App\Http\Requests;

use App\Repositories\Contracts\CatalogRepositoryInterface;
use App\Rules\AccommodationAllowedForRoomType;
use Illuminate\Foundation\Http\FormRequest;

/** Valida la asignación de habitaciones a un hotel. */
class HotelRoomRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'room_type_id' => ['required', 'integer', 'exists:room_types,id'],
            'accommodation_id' => [
                'required', 'integer', 'exists:accommodations,id',
                new AccommodationAllowedForRoomType(app(CatalogRepositoryInterface::class)),
            ],
            'quantity' => ['required', 'integer', 'min:1'],
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'El campo :attribute es obligatorio.',
            'min' => 'La :attribute debe ser al menos :min.',
        ];
    }

    public function attributes(): array
    {
        return ['room_type_id' => 'tipo de habitación', 'accommodation_id' => 'acomodación', 'quantity' => 'cantidad'];
    }
}