import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBed, faLocationDot, faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import type { Hotel } from '../../types';

interface HotelListProps {
  hotels: Hotel[];
  onDelete: (hotel: Hotel) => void;
}

/** Botón de acción de las cards: ícono negro con área de clic amplia. */
const actionButton =
  'flex h-10 w-10 items-center justify-center rounded-lg text-black transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-300';

/** Grilla responsive de hoteles: 1 columna en móvil, 2 en tablet y 3 en pantallas grandes. */
export function HotelList({ hotels, onDelete }: HotelListProps) {
  if (hotels.length === 0) {
    return (
      <p className="rounded-xl bg-white p-8 text-center text-base text-slate-500 shadow-sm">
        No hay hoteles registrados.
      </p>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {hotels.map((hotel) => {
        const percent = Math.min(100, Math.round((hotel.configured_rooms / hotel.max_rooms) * 100));
        return (
          <li key={hotel.id} className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold sm:text-xl">{hotel.name}</h2>
              <p className="text-base text-slate-600">
                <FontAwesomeIcon icon={faLocationDot} className="mr-2" />
                {hotel.address} · {hotel.city?.name}
              </p>
              <p className="text-sm text-slate-500">NIT {hotel.nit}</p>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm text-slate-600">
                <span>Habitaciones configuradas</span>
                <span className="font-medium">
                  {hotel.configured_rooms}/{hotel.max_rooms}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200">
                <div className="h-2.5 rounded-full bg-sky-600" style={{ width: `${percent}%` }} />
              </div>
            </div>

            <div className="mt-auto flex justify-end gap-2 border-t border-slate-100 pt-3">
              <Link to={`/hotels/${hotel.id}`} className={actionButton} aria-label={`Ver ${hotel.name}`} title="Ver detalle">
                <FontAwesomeIcon icon={faBed} />
              </Link>
              <Link to={`/hotels/${hotel.id}/edit`} className={actionButton} aria-label={`Editar ${hotel.name}`} title="Editar">
                <FontAwesomeIcon icon={faPen} />
              </Link>
              <button type="button" onClick={() => onDelete(hotel)} className={actionButton} aria-label={`Eliminar ${hotel.name}`} title="Eliminar">
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}