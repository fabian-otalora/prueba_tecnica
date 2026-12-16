import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faCircleExclamation } from '@fortawesome/free-solid-svg-icons';

interface AlertProps {
  type?: 'error' | 'success';
  message: string;
}

/** Mensaje de retroalimentación con ícono. */
export function Alert({ type = 'error', message }: AlertProps) {
  const isError = type === 'error';
  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
        isError ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
      }`}
    >
      <FontAwesomeIcon icon={isError ? faCircleExclamation : faCircleCheck} className="mt-0.5" />
      <span>{message}</span>
    </div>
  );
}