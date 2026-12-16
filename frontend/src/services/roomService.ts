import { httpClient } from '../api/httpClient';
import type { ApiResponse, HotelRoom, HotelRoomPayload } from '../types';

/** Gestión de habitaciones asignadas a un hotel (recurso anidado). */
export const roomService = {
  async create(hotelId: number, payload: HotelRoomPayload): Promise<HotelRoom> {
    const { data } = await httpClient.post<ApiResponse<HotelRoom>>(`/hotels/${hotelId}/rooms`, payload);
    return data.data;
  },
  async update(hotelId: number, roomId: number, payload: HotelRoomPayload): Promise<HotelRoom> {
    const { data } = await httpClient.put<ApiResponse<HotelRoom>>(`/hotels/${hotelId}/rooms/${roomId}`, payload);
    return data.data;
  },
  async remove(hotelId: number, roomId: number): Promise<void> {
    await httpClient.delete(`/hotels/${hotelId}/rooms/${roomId}`);
  },
};