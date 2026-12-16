import type { HotelPayload, ValidationErrors } from '../types';

export const NIT_PATTERN = /^\d{9}-\d$/;

/** Valida los datos básicos y tributarios de un hotel. */
export function validateHotel(p: HotelPayload): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!p.name) errors.name = ['El nombre es obligatorio.'];
  if (!p.address) errors.address = ['La dirección es obligatoria.'];
  if (!p.city_id) errors.city_id = ['Seleccione una ciudad.'];
  if (!NIT_PATTERN.test(p.nit)) errors.nit = ['El NIT debe tener 9 dígitos más un dígito de verificación separado por un guion (ej: 900123456-7).'];
  if (!Number.isInteger(p.max_rooms) || p.max_rooms < 1) {
    errors.max_rooms = ['El número de habitaciones debe ser un entero mayor a 0.'];
  }
  return errors;
}