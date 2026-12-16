import type { City, HotelRoom, RoomType } from '../types';

const acc = (id: number, code: string, name: string) => ({ id, code, name });

export const SENCILLA = acc(1, 'SENCILLA', 'Sencilla');
export const DOBLE = acc(2, 'DOBLE', 'Doble');
export const TRIPLE = acc(3, 'TRIPLE', 'Triple');
export const CUADRUPLE = acc(4, 'CUADRUPLE', 'Cuádruple');

export const roomTypes: RoomType[] = [
  { id: 1, code: 'ESTANDAR', name: 'Estándar', accommodations: [SENCILLA, DOBLE] },
  { id: 2, code: 'JUNIOR', name: 'Junior', accommodations: [TRIPLE, CUADRUPLE] },
  { id: 3, code: 'SUITE', name: 'Suite', accommodations: [SENCILLA, DOBLE, TRIPLE] },
];

export const cities: City[] = [{ id: 1, name: 'CARTAGENA' }];

/** Crea una fila de configuración de habitaciones para las pruebas. */
export const makeRoom = (id: number, typeId: number, accId: number, quantity: number): HotelRoom => ({
  id,
  quantity,
  room_type: roomTypes.find((t) => t.id === typeId)!,
  accommodation: [SENCILLA, DOBLE, TRIPLE, CUADRUPLE].find((a) => a.id === accId)!,
});