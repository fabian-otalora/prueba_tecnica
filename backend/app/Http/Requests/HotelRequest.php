<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/** Valida la creación y edición de hoteles. */
class HotelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** Normaliza antes de validar para detectar duplicados sin importar mayúsculas. */
    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => mb_strtoupper(trim((string) $this->input('name'))),
            'nit' => trim((string) $this->input('nit')),
        ]);
    }

    public function rules(): array
    {
        $hotel = $this->route('hotel'); // null al crear

        return [
            'name' => ['required', 'string', 'max:150', Rule::unique('hotels', 'name')->ignore($hotel)],
            'address' => ['required', 'string', 'max:200'],
            'city_id' => ['required', 'integer', 'exists:cities,id'],
            'nit' => ['required', 'string', 'max:20', 'regex:/^\d{9}-\d$/', Rule::unique('hotels', 'nit')->ignore($hotel)],
            'max_rooms' => ['required', 'integer', 'min:1', 'max:10000'],
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'El campo :attribute es obligatorio.',
            'name.unique' => 'Ya existe un hotel con ese nombre.',
            'nit.unique' => 'Ya existe un hotel con ese NIT.',
            'nit.regex' => 'El NIT debe tener 9 dígitos más un dígito de verificación separado por un guion (ej: 900123456-7).',
            'exists' => 'El :attribute seleccionado no existe.',
            'min' => 'El campo :attribute debe ser al menos :min.',
        ];
    }

    public function attributes(): array
    {
        return ['name' => 'nombre', 'address' => 'dirección', 'city_id' => 'ciudad', 'max_rooms' => 'número de habitaciones'];
    }
}