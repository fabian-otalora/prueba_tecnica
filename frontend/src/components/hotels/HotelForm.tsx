import { useState, type ChangeEvent, type FormEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFloppyDisk, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FormField } from '../ui/FormField';
import { buttonPrimary, inputClass } from '../ui/styles';
import { validateHotel } from '../../domain/hotelRules';
import type { City, HotelPayload, ValidationErrors } from '../../types';

type HotelFormValues = Record<keyof HotelPayload, string>;

interface HotelFormProps {
  cities: City[];
  initialValues?: HotelPayload;
  serverErrors?: ValidationErrors;
  submitting?: boolean;
  onSubmit: (payload: HotelPayload) => void | Promise<void>;
}

const EMPTY: HotelFormValues = { name: '', address: '', city_id: '', nit: '', max_rooms: '' };

const toFormValues = (p: HotelPayload): HotelFormValues => ({
  name: p.name,
  address: p.address,
  city_id: String(p.city_id),
  nit: p.nit,
  max_rooms: String(p.max_rooms),
});

/** Formulario de presentación para crear o editar un hotel. */
export function HotelForm({ cities, initialValues, serverErrors = {}, submitting = false, onSubmit }: HotelFormProps) {
  const [values, setValues] = useState<HotelFormValues>(() => (initialValues ? toFormValues(initialValues) : EMPTY));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const allErrors = { ...serverErrors, ...errors };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: HotelPayload = {
      name: values.name.trim().toUpperCase(),
      address: values.address.trim(),
      city_id: Number(values.city_id),
      nit: values.nit.trim(),
      max_rooms: Number(values.max_rooms),
    };
    const found = validateHotel(payload);
    setErrors(found);
    if (Object.keys(found).length === 0) void onSubmit(payload);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="name" label="Nombre" error={allErrors.name?.[0]}>
          <input id="name" name="name" value={values.name} onChange={handleChange} className={inputClass} />
        </FormField>
        <FormField id="nit" label="NIT" error={allErrors.nit?.[0]}>
          <input id="nit" name="nit" placeholder="900123456-7" value={values.nit} maxLength={11} onChange={handleChange} className={inputClass} />
        </FormField>
        <FormField id="address" label="Dirección" error={allErrors.address?.[0]}>
          <input id="address" name="address" value={values.address} onChange={handleChange} className={inputClass} />
        </FormField>
        <FormField id="city_id" label="Ciudad" error={allErrors.city_id?.[0]}>
          <select id="city_id" name="city_id" value={values.city_id} onChange={handleChange} className={inputClass}>
            <option value="">Seleccione…</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="max_rooms" label="Número de habitaciones" error={allErrors.max_rooms?.[0]}>
          <input id="max_rooms" name="max_rooms" type="number" min={1} value={values.max_rooms} onChange={handleChange} className={inputClass} />
        </FormField>
      </div>
      <div className="flex justify-end">
        <button type="submit" disabled={submitting} className={`${buttonPrimary} w-full sm:w-auto`}>
          <FontAwesomeIcon icon={submitting ? faSpinner : faFloppyDisk} spin={submitting} />
          Guardar hotel
        </button>
      </div>
    </form>
  );
}