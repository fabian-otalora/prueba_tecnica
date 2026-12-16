import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { iconButton } from '../ui/styles';
import type { HotelRoom } from '../../types';

interface RoomTableProps {
  rooms: HotelRoom[];
  onEdit: (room: HotelRoom) => void;
  onDelete: (room: HotelRoom) => void;
}

/** Tabla CANTIDAD | TIPO | ACOMODACIÓN con desplazamiento horizontal en móviles. */
export function RoomTable({ rooms, onEdit, onDelete }: RoomTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase text-slate-600">
          <tr>
            <th className="px-4 py-3">Cantidad</th>
            <th className="px-4 py-3">Tipo</th>
            <th className="px-4 py-3">Acomodación</th>
            <th className="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rooms.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-slate-500">
                Sin habitaciones configuradas.
              </td>
            </tr>
          )}
          {rooms.map((room) => (
            <tr key={room.id}>
              <td className="px-4 py-3 font-medium">{room.quantity}</td>
              <td className="px-4 py-3">{room.room_type.name}</td>
              <td className="px-4 py-3">{room.accommodation.name}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                <button type="button" onClick={() => onEdit(room)} className={iconButton} aria-label="Editar">
                  <FontAwesomeIcon icon={faPen} />
                </button>
                <button type="button" onClick={() => onDelete(room)} className={`${iconButton} hover:text-red-600`} aria-label="Eliminar">
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}