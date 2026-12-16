import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { HotelForm } from '../components/hotels/HotelForm';
import { Alert } from '../components/ui/Alert';
import { useCatalogs } from '../hooks/useCatalogs';
import { useHotel } from '../hooks/useHotel';
import { hotelService } from '../services/hotelService';
import { toApiError } from '../api/apiError';
import type { HotelPayload, ValidationErrors } from '../types';

/** Crear (/hotels/new) o editar (/hotels/:id/edit) un hotel. */
export function HotelFormPage() {
  const { id } = useParams();
  const hotelId = id ? Number(id) : null;
  const navigate = useNavigate();
  const { cities, error: catalogError } = useCatalogs();
  const { hotel, loading } = useHotel(hotelId);
  const [serverErrors, setServerErrors] = useState<ValidationErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (payload: HotelPayload) => {
    setSubmitting(true);
    setServerErrors({});
    setMessage(null);
    try {
      const saved = hotelId ? await hotelService.update(hotelId, payload) : await hotelService.create(payload);
      navigate(`/hotels/${saved.id}`);
    } catch (e) {
      const apiError = toApiError(e);
      setServerErrors(apiError.errors);
      setMessage(apiError.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (hotelId && loading) return <p className="text-slate-500">Cargando…</p>;

  const initialValues = hotel
    ? { name: hotel.name, address: hotel.address, city_id: hotel.city?.id ?? 0, nit: hotel.nit, max_rooms: hotel.max_rooms }
    : undefined;

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Link to="/" className="text-sm text-sky-700 hover:underline">
        <FontAwesomeIcon icon={faArrowLeft} /> Volver
      </Link>
      <h1 className="text-2xl font-semibold">{hotelId ? 'Editar hotel' : 'Nuevo hotel'}</h1>
      {(catalogError || message) && <Alert message={catalogError ?? message ?? ''} />}
      <HotelForm cities={cities} initialValues={initialValues} serverErrors={serverErrors} submitting={submitting} onSubmit={handleSubmit} />
    </section>
  );
}