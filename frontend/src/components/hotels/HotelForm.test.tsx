import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HotelForm } from './HotelForm';
import { cities } from '../../test/fixtures';

describe('HotelForm', () => {
  it('muestra errores y no envía si el formulario está vacío', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<HotelForm cities={cities} onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /guardar/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
  });

  it('envía los datos normalizados', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<HotelForm cities={cities} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Nombre'), ' Decameron Cartagena ');
    await user.type(screen.getByLabelText('NIT'), '900123456-7');
    await user.type(screen.getByLabelText('Dirección'), 'Calle 23 58-25');
    await user.selectOptions(screen.getByLabelText('Ciudad'), '1');
    await user.type(screen.getByLabelText('Número de habitaciones'), '43');
    await user.click(screen.getByRole('button', { name: /guardar/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'DECAMERON CARTAGENA', address: 'Calle 23 58-25', city_id: 1, nit: '900123456-7', max_rooms: 43,
    });
  });
});