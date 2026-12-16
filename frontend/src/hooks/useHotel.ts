import { useCallback, useEffect, useState } from 'react';
import { hotelService } from '../services/hotelService';
import { toApiError } from '../api/apiError';
import type { Hotel } from '../types';

/** Un hotel con sus habitaciones; si el id es null no consulta nada. */
export function useHotel(id: number | null) {
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(id !== null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (id === null) return;
    try {
      setHotel(await hotelService.get(id));
      setError(null);
    } catch (e) {
      setError(toApiError(e).message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { hotel, loading, error, reload };
}