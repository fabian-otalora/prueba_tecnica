import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { useHotels } from '../hooks/useHotels';
import { HotelList } from '../components/hotels/HotelList';
import { Alert } from '../components/ui/Alert';
import { buttonPrimary } from '../components/ui/styles';
import type { Hotel } from '../types';

/** Listado de hoteles. */
export function HotelsPage() {
  const { hotels, loading, error, remove } = useHotels();

  const handleDelete = (hotel: Hotel) => {
    if (window.confirm(`¿Eliminar el hotel ${hotel.name}?`)) void remove(hotel.id);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Hoteles</h1>
        <Link to="/hotels/new" className={buttonPrimary}>
          <FontAwesomeIcon icon={faPlus} /> Nuevo hotel
        </Link>
      </div>
      {error && <Alert message={error} />}
      {loading ? <p className="text-slate-500">Cargando…</p> : <HotelList hotels={hotels} onDelete={handleDelete} />}
    </section>
  );
}