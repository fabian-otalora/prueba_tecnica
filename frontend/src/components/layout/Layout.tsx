import type { ReactNode } from 'react';
import { Link } from 'react-router';
import logo from '../../assets/palmera.png';

/** Estructura general de la app: encabezado y contenido centrado. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-black text-white shadow">
        <div className="mx-auto flex max-w-6xl items-center px-4 py-3">
          <Link to="/" className="flex items-center gap-3" aria-label="Hoteles Decameron, ir al inicio">
            <img src={logo} alt="Logo Decameron" className="h-9 w-auto sm:h-12" />
            <span className="hidden text-lg font-semibold text-white sm:inline sm:text-xl">
              HOTELES DECAMERON
            </span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}