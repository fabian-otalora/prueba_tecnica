<?php

namespace App\Exceptions;

use Exception;
use Illuminate\Http\JsonResponse;

/**
 * Violación de una regla de negocio.
 * Responde 422 con el mismo formato que las validaciones de Laravel.
 */
class BusinessRuleException extends Exception
{
    public function __construct(string $message, private readonly string $field = 'general')
    {
        parent::__construct($message);
    }

    public function field(): string
    {
        return $this->field;
    }

    public function render(): JsonResponse
    {
        return response()->json([
            'message' => $this->getMessage(),
            'errors' => [$this->field => [$this->getMessage()]],
        ], 422);
    }
}