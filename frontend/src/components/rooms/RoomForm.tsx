import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faRotate, faSpinner, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FormField } from '../ui/FormField';
import { buttonPrimary, buttonSecondary, inputClass } from '../ui/styles';
import { configuredRooms, getAllowedAccommodations, validateRoom } from '../../domain/roomRules';
import type { HotelRoom, HotelRoomPayload, RoomType, ValidationErrors } from '../../types';

interface RoomFormProps {
  roomTypes: RoomType[];
  rooms: HotelRoom[];
  maxRooms: number;
  editing?: HotelRoom | null;
  serverErrors?: ValidationErrors;
  submitting?: boolean;
  onSubmit: (payload: HotelRoomPayload) => void | Promise<void>;
  onCancel?: () => void;
}

/**
 * Asigna tipo, acomodación y cantidad.
 * Al cambiar el tipo, la lista de acomodaciones se filtra con las permitidas.
 */
export function RoomForm({
  roomTypes, rooms, maxRooms, editing = null, serverErrors = {}, submitting = false, onSubmit, onCancel,
}: RoomFormProps) {
  const [roomTypeId, setRoomTypeId] = useState(editing ? String(editing.room_type.id) : '');
  const [accommodationId, setAccommodationId] = useState(editing ? String(editing.accommodation.id) : '');
  const [quantity, setQuantity] = useState(editing ? String(editing.quantity) : '');
  const [errors, setErrors] = useState<ValidationErrors>({});

  const allowed = useMemo(() => getAllowedAccommodations(roomTypes, Number(roomTypeId)), [roomTypes, roomTypeId]);
  const available = maxRooms - configuredRooms(rooms, editing?.id);
  const allErrors = { ...serverErrors, ...errors };

  const handleTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setRoomTypeId(e.target.value);
    setAccommodationId(''); // la acomodación anterior podría no ser válida para el nuevo tipo
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: HotelRoomPayload = {
      room_type_id: Number(roomTypeId),
      accommodation_id: Number(accommodationId),
      quantity: Number(quantity),
    };
    const found = validateRoom(payload, { roomTypes, rooms, maxRooms, editingId: editing?.id });
    setErrors(found);
    if (Object.keys(found).length === 0) void onSubmit(payload);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-semibold">{editing ? 'Editar habitaciones' : 'Asignar habitaciones'}</h2>
        <span className="text-sm text-slate-500">Habitaciones disponibles: {available}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <FormField id="room_type_id" label="Tipo de habitación" error={allErrors.room_type_id?.[0]}>
          <select id="room_type_id" value={roomTypeId} onChange={handleTypeChange} className={inputClass}>
            <option value="">Seleccione…</option>
            {roomTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="accommodation_id" label="Acomodación" error={allErrors.accommodation_id?.[0]}>
          <select
            id="accommodation_id"
            value={accommodationId}
            onChange={(e) => setAccommodationId(e.target.value)}
            disabled={!roomTypeId}
            className={inputClass}
          >
            <option value="">Seleccione…</option>
            {allowed.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="quantity" label="Cantidad" error={allErrors.quantity?.[0]}>
          <input id="quantity" type="number" min={1} value={quantity} onChange={(e) => setQuantity(e.target.value)} className={inputClass} />
        </FormField>
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {editing && onCancel && (
          <button type="button" onClick={onCancel} className={buttonSecondary}>
            <FontAwesomeIcon icon={faXmark} /> Cancelar
          </button>
        )}
        <button type="submit" disabled={submitting} className={buttonPrimary}>
          <FontAwesomeIcon icon={submitting ? faSpinner : editing ? faRotate : faPlus} spin={submitting} />
          {editing ? 'Actualizar' : 'Agregar'}
        </button>
      </div>
    </form>
  );
}