import { httpClient } from '../api/httpClient';
import type { ApiResponse, City, RoomType } from '../types';

/** Consulta los catálogos de solo lectura. */
export const catalogService = {
  async getCities(): Promise<City[]> {
    const { data } = await httpClient.get<ApiResponse<City[]>>('/catalogs/cities');
    return data.data;
  },
  async getRoomTypes(): Promise<RoomType[]> {
    const { data } = await httpClient.get<ApiResponse<RoomType[]>>('/catalogs/room-types');
    return data.data;
  },
};