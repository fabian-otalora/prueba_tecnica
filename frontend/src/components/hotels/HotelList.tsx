import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faLocationDot, faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { iconButton } from '../ui/styles';
import type { Hotel } from '../../types';

interface HotelListProps {
  hotels: Hotel[];
  onDelete: (hotel: Hotel) => void;
}

/** Grilla responsive de hoteles (1, 2 o 3 columnas según el ancho). */
export function HotelList({ hotels, onDelete }: HotelListProps) {
  if (hotels.length === 0) {
    return <p className="rounded-xl bg-white p-6 text-center text-slate-500 shadow-sm">No hay hoteles registrados.</p>;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((hotel) => {
        const percent = Math.min(100, Math.round((hotel.configured_rooms / hotel.max_rooms) * 100));
        return (
          <li key={hotel.id} className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm">
            <div>
              <h2 className="font-semibold">{hotel.name}</h2>
              <p className="text-sm text-slate-500">
                <FontAwesomeIcon icon={faLocationDot} className="mr-1" />
                {hotel.address} · {hotel.city?.name}
              </p>
              <p className="text-xs text-slate-500">NIT {hotel.nit}</p>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs text-slate-600">
                <span>Habitaciones configuradas</span>
                <span>
                  {hotel.configured_rooms}/{hotel.max_rooms}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200">
                <div className="h-2 rounded-full bg-sky-600" style={{ width: `${percent}%` }} />
              </div>
            </div>
            <div className="mt-auto flex justify-end gap-1">
              <Link to={`/hotels/${hotel.id}`} className={iconButton} aria-label={`Ver ${hotel.name}`}>
                <FontAwesomeIcon icon={faEye} />
              </Link>
              <Link to={`/hotels/${hotel.id}/edit`} className={iconButton} aria-label={`Editar ${hotel.name}`}>
                <FontAwesomeIcon icon={faPen} />
              </Link>
              <button type="button" onClick={() => onDelete(hotel)} className={`${iconButton} hover:text-red-600`} aria-label={`Eliminar ${hotel.name}`}>
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}