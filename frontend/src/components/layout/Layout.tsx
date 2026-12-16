import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHotel } from '@fortawesome/free-solid-svg-icons';

/** Estructura general de la app: encabezado y contenido centrado. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-sky-700 text-white shadow">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
          <FontAwesomeIcon icon={faHotel} className="text-2xl" />
          <Link to="/" className="text-lg font-semibold sm:text-xl">
            Hoteles Decameron
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}