import { isAxiosError } from 'axios';
import type { ValidationErrors } from '../types';

export interface ApiError {
  message: string;
  errors: ValidationErrors;
}

/** Adapter: convierte cualquier error de red o de Laravel a un formato único. */
export function toApiError(error: unknown): ApiError {
  if (isAxiosError(error) && error.response?.data) {
    const data = error.response.data as Partial<ApiError>;
    return { message: data.message ?? 'Error inesperado del servidor.', errors: data.errors ?? {} };
  }
  return { message: 'No fue posible conectar con el servidor.', errors: {} };
}