/** Clases Tailwind compartidas para mantener una apariencia consistente. */
export const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200 disabled:bg-slate-100';

const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50';

export const buttonPrimary = `${btn} bg-sky-600 text-white hover:bg-sky-700`;
export const buttonSecondary = `${btn} border border-slate-300 bg-white text-slate-700 hover:bg-slate-100`;
export const buttonDanger = `${btn} bg-red-600 text-white hover:bg-red-700`;
export const iconButton = 'rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800';