import type { Accommodation, HotelRoom, HotelRoomPayload, RoomType, ValidationErrors } from '../types';

export interface RoomValidationContext {
  roomTypes: RoomType[];
  rooms: HotelRoom[];
  maxRooms: number;
  /** Id del registro en edición; no cuenta en los totales ni en los duplicados. */
  editingId?: number | null;
}

/** Acomodaciones permitidas para un tipo de habitación. */
export function getAllowedAccommodations(roomTypes: RoomType[], roomTypeId: number): Accommodation[] {
  return roomTypes.find((t) => t.id === roomTypeId)?.accommodations ?? [];
}

/** Total de habitaciones configuradas, sin contar opcionalmente un registro. */
export function configuredRooms(rooms: HotelRoom[], excludeId?: number | null): number {
  return rooms.filter((r) => r.id !== excludeId).reduce((sum, r) => sum + r.quantity, 0);
}

/** Aplica las reglas de acomodación válida, combinación única y capacidad máxima. */
export function validateRoom(payload: HotelRoomPayload, ctx: RoomValidationContext): ValidationErrors {
  const errors: ValidationErrors = {};
  const allowed = getAllowedAccommodations(ctx.roomTypes, payload.room_type_id);

  if (!payload.room_type_id) errors.room_type_id = ['Seleccione un tipo de habitación.'];

  if (!payload.accommodation_id) {
    errors.accommodation_id = ['Seleccione una acomodación.'];
  } else if (!allowed.some((a) => a.id === payload.accommodation_id)) {
    errors.accommodation_id = ['La acomodación no es válida para el tipo de habitación.'];
  } else if (
    ctx.rooms.some(
      (r) =>
        r.id !== ctx.editingId &&
        r.room_type.id === payload.room_type_id &&
        r.accommodation.id === payload.accommodation_id,
    )
  ) {
    errors.accommodation_id = ['Esta combinación ya está configurada para el hotel.'];
  }

  const available = ctx.maxRooms - configuredRooms(ctx.rooms, ctx.editingId);
  if (!Number.isInteger(payload.quantity) || payload.quantity < 1) {
    errors.quantity = ['La cantidad debe ser un entero mayor a 0.'];
  } else if (payload.quantity > available) {
    errors.quantity = [`La cantidad supera las habitaciones disponibles (${available}).`];
  }

  return errors;
}