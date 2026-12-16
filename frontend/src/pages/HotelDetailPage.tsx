import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faPen } from '@fortawesome/free-solid-svg-icons';
import { useHotel } from '../hooks/useHotel';
import { useCatalogs } from '../hooks/useCatalogs';
import { roomService } from '../services/roomService';
import { toApiError } from '../api/apiError';
import { RoomForm } from '../components/rooms/RoomForm';
import { RoomTable } from '../components/rooms/RoomTable';
import { Alert } from '../components/ui/Alert';
import { buttonSecondary } from '../components/ui/styles';
import type { HotelRoom, HotelRoomPayload, ValidationErrors } from '../types';

type Feedback = { type: 'error' | 'success'; message: string } | null;

/** Detalle del hotel y configuración de sus habitaciones. */
export function HotelDetailPage() {
  const hotelId = Number(useParams().id);
  const { hotel, loading, error, reload } = useHotel(hotelId);
  const { roomTypes } = useCatalogs();
  const [editing, setEditing] = useState<HotelRoom | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [serverErrors, setServerErrors] = useState<ValidationErrors>({});
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setEditing(null);
    setServerErrors({});
    setFormKey((k) => k + 1);
  };

  const handleSubmit = async (payload: HotelRoomPayload) => {
    setSubmitting(true);
    setServerErrors({});
    setFeedback(null);
    try {
      if (editing) await roomService.update(hotelId, editing.id, payload);
      else await roomService.create(hotelId, payload);
      resetForm();
      setFeedback({ type: 'success', message: 'Configuración guardada.' });
      await reload();
    } catch (e) {
      const apiError = toApiError(e);
      setServerErrors(apiError.errors);
      setFeedback({ type: 'error', message: apiError.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (room: HotelRoom) => {
    if (!window.confirm('¿Eliminar esta configuración de habitaciones?')) return;
    try {
      await roomService.remove(hotelId, room.id);
      if (editing?.id === room.id) resetForm();
      await reload();
    } catch (e) {
      setFeedback({ type: 'error', message: toApiError(e).message });
    }
  };

  if (loading) return <p className="text-slate-500">Cargando…</p>;
  if (error || !hotel) return <Alert message={error ?? 'Hotel no encontrado.'} />;

  const rooms = hotel.rooms ?? [];

  return (
    <section className="space-y-6">
      <Link to="/" className="text-sm text-sky-700 hover:underline">
        <FontAwesomeIcon icon={faArrowLeft} /> Volver
      </Link>

      <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="sr-only">Nombre</dt>
            <dd className="text-xl font-semibold">{hotel.name}</dd>
          </div>
          <div><dt className="text-slate-500">Dirección</dt><dd>{hotel.address}</dd></div>
          <div><dt className="text-slate-500">Ciudad</dt><dd>{hotel.city?.name}</dd></div>
          <div><dt className="text-slate-500">NIT</dt><dd>{hotel.nit}</dd></div>
          <div><dt className="text-slate-500">Habitaciones</dt><dd>{hotel.configured_rooms} de {hotel.max_rooms} configuradas</dd></div>
        </dl>
        <Link to={`/hotels/${hotel.id}/edit`} className={buttonSecondary}>
          <FontAwesomeIcon icon={faPen} /> Editar
        </Link>
      </div>

      {feedback && <Alert type={feedback.type} message={feedback.message} />}

      <RoomForm
        key={editing ? `edit-${editing.id}` : `new-${formKey}`}
        roomTypes={roomTypes}
        rooms={rooms}
        maxRooms={hotel.max_rooms}
        editing={editing}
        serverErrors={serverErrors}
        submitting={submitting}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <RoomTable rooms={rooms} onEdit={setEditing} onDelete={(r) => void handleDelete(r)} />
    </section>
  );
}