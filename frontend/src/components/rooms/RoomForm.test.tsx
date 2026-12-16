import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RoomForm } from './RoomForm';
import { makeRoom, roomTypes } from '../../test/fixtures';

describe('RoomForm', () => {
  it('muestra solo las acomodaciones permitidas para el tipo seleccionado', async () => {
    const user = userEvent.setup();
    render(<RoomForm roomTypes={roomTypes} rooms={[]} maxRooms={43} onSubmit={vi.fn()} />);

    await user.selectOptions(screen.getByLabelText('Tipo de habitación'), '2');

    const options = within(screen.getByLabelText('Acomodación')).getAllByRole('option').map((o) => o.textContent);
    expect(options).toEqual(['Seleccione…', 'Triple', 'Cuádruple']);
  });

  it('no envía si la cantidad supera las disponibles', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<RoomForm roomTypes={roomTypes} rooms={[makeRoom(1, 2, 3, 40)]} maxRooms={43} onSubmit={onSubmit} />);

    await user.selectOptions(screen.getByLabelText('Tipo de habitación'), '1');
    await user.selectOptions(screen.getByLabelText('Acomodación'), '1');
    await user.type(screen.getByLabelText('Cantidad'), '5');
    await user.click(screen.getByRole('button', { name: /agregar/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText(/supera las habitaciones disponibles/)).toBeInTheDocument();
  });

  it('envía el payload cuando los datos son válidos', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<RoomForm roomTypes={roomTypes} rooms={[]} maxRooms={43} onSubmit={onSubmit} />);

    await user.selectOptions(screen.getByLabelText('Tipo de habitación'), '1');
    await user.selectOptions(screen.getByLabelText('Acomodación'), '2');
    await user.type(screen.getByLabelText('Cantidad'), '5');
    await user.click(screen.getByRole('button', { name: /agregar/i }));

    expect(onSubmit).toHaveBeenCalledWith({ room_type_id: 1, accommodation_id: 2, quantity: 5 });
  });
});