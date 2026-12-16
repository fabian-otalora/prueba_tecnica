import { useCallback, useEffect, useState } from 'react';
import { hotelService } from '../services/hotelService';
import { toApiError } from '../api/apiError';
import type { Hotel } from '../types';

/** Lista de hoteles con recarga y eliminación. */
export function useHotels() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setHotels(await hotelService.list());
      setError(null);
    } catch (e) {
      setError(toApiError(e).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async (id: number) => {
    try {
      await hotelService.remove(id);
      setHotels((prev) => prev.filter((h) => h.id !== id));
    } catch (e) {
      setError(toApiError(e).message);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { hotels, loading, error, reload, remove };
}