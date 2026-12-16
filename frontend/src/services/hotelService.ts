import { httpClient } from '../api/httpClient';
import type { ApiResponse, Hotel, HotelPayload } from '../types';

/** CRUD de hoteles contra la API REST. */
export const hotelService = {
  async list(): Promise<Hotel[]> {
    const { data } = await httpClient.get<ApiResponse<Hotel[]>>('/hotels');
    return data.data;
  },
  async get(id: number): Promise<Hotel> {
    const { data } = await httpClient.get<ApiResponse<Hotel>>(`/hotels/${id}`);
    return data.data;
  },
  async create(payload: HotelPayload): Promise<Hotel> {
    const { data } = await httpClient.post<ApiResponse<Hotel>>('/hotels', payload);
    return data.data;
  },
  async update(id: number, payload: HotelPayload): Promise<Hotel> {
    const { data } = await httpClient.put<ApiResponse<Hotel>>(`/hotels/${id}`, payload);
    return data.data;
  },
  async remove(id: number): Promise<void> {
    await httpClient.delete(`/hotels/${id}`);
  },
};