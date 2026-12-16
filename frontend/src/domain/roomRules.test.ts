import { describe, expect, it } from 'vitest';
import { getAllowedAccommodations, validateRoom } from './roomRules';
import { validateHotel } from './hotelRules';
import { makeRoom, roomTypes } from '../test/fixtures';

const ctx = (rooms = [makeRoom(1, 1, 1, 25)], editingId?: number) => ({ roomTypes, rooms, maxRooms: 43, editingId });

describe('roomRules', () => {
  it('Estándar solo permite Sencilla o Doble', () => {
    expect(getAllowedAccommodations(roomTypes, 1).map((a) => a.code)).toEqual(['SENCILLA', 'DOBLE']);
  });

  it('Junior solo permite Triple o Cuádruple', () => {
    expect(getAllowedAccommodations(roomTypes, 2).map((a) => a.code)).toEqual(['TRIPLE', 'CUADRUPLE']);
  });

  it('rechaza una acomodación no permitida', () => {
    expect(validateRoom({ room_type_id: 2, accommodation_id: 1, quantity: 1 }, ctx()).accommodation_id).toBeDefined();
  });

  it('rechaza una combinación repetida en el mismo hotel', () => {
    expect(validateRoom({ room_type_id: 1, accommodation_id: 1, quantity: 1 }, ctx()).accommodation_id?.[0]).toMatch(/ya está configurada/);
  });

  it('rechaza cuando se supera el máximo del hotel', () => {
    expect(validateRoom({ room_type_id: 2, accommodation_id: 3, quantity: 19 }, ctx()).quantity?.[0]).toMatch(/supera/);
  });

  it('al editar no cuenta el propio registro', () => {
    expect(validateRoom({ room_type_id: 1, accommodation_id: 1, quantity: 43 }, ctx(undefined, 1))).toEqual({});
  });
});

describe('hotelRules', () => {
  const base = { name: 'X', address: 'Y', city_id: 1, max_rooms: 1 };

  it('acepta 9 dígitos, guion y dígito de verificación', () => {
    expect(validateHotel({ ...base, nit: '900123456-7' })).toEqual({});
  });

  it.each(['12345678-9', '1234567890-1', '123456789', '123456789-12', 'ABC456789-1'])(
    'rechaza el NIT con formato inválido %s',
    (nit) => {
      expect(validateHotel({ ...base, nit }).nit).toBeDefined();
    },
  );
});