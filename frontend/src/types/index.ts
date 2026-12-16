/** Elemento genérico de catálogo. */
export interface CatalogItem {
    id: number;
    code: string;
    name: string;
  }
  
  export interface City {
    id: number;
    name: string;
  }
  
  export type Accommodation = CatalogItem;
  
  /** Tipo de habitación con sus acomodaciones permitidas. */
  export interface RoomType extends CatalogItem {
    accommodations: Accommodation[];
  }
  
  export interface HotelRoom {
    id: number;
    quantity: number;
    room_type: CatalogItem;
    accommodation: Accommodation;
  }
  
  export interface Hotel {
    id: number;
    name: string;
    address: string;
    nit: string;
    max_rooms: number;
    configured_rooms: number;
    available_rooms: number;
    city?: City;
    rooms?: HotelRoom[];
  }
  
  export interface HotelPayload {
    name: string;
    address: string;
    city_id: number;
    nit: string;
    max_rooms: number;
  }
  
  export interface HotelRoomPayload {
    room_type_id: number;
    accommodation_id: number;
    quantity: number;
  }
  
  /** Errores por campo (mismo formato que Laravel). */
  export type ValidationErrors = Record<string, string[]>;
  
  /** Envoltura "data" de los API Resources de Laravel. */
  export interface ApiResponse<T> {
    data: T;
  }