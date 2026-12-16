import { useEffect, useState } from 'react';
import { catalogService } from '../services/catalogService';
import { toApiError } from '../api/apiError';
import type { City, RoomType } from '../types';

/** Carga los catálogos una sola vez. */
export function useCatalogs() {
  const [cities, setCities] = useState<City[]>([]);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([catalogService.getCities(), catalogService.getRoomTypes()])
      .then(([c, r]) => {
        if (active) {
          setCities(c);
          setRoomTypes(r);
        }
      })
      .catch((e) => active && setError(toApiError(e).message));
    return () => {
      active = false;
    };
  }, []);

  return { cities, roomTypes, error };
}