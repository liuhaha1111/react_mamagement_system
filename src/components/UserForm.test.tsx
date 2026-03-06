import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { User } from '../types/user';
import { UserForm } from './UserForm';

const existingUsers: User[] = [
  {
    id: 'u1',
    name: 'Alice',
    email: 'alice@test.com',
    role: 'admin',
    status: 'active',
    createdAt: '2026-03-06'
  }
];

test('shows required errors for empty fields', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();

  render(<UserForm existingUsers={existingUsers} onSubmit={onSubmit} />);

  await user.click(screen.getByRole('button', { name: /save/i }));

  expect(screen.getByText('Name is required')).toBeInTheDocument();
  expect(screen.getByText('Email is required')).toBeInTheDocument();
  expect(screen.getByText('Role is required')).toBeInTheDocument();
  expect(screen.getByText('Status is required')).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});

test('shows error for invalid email format', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();

  render(<UserForm existingUsers={existingUsers} onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText(/name/i), 'Tom');
  await user.type(screen.getByLabelText(/email/i), 'invalid-email');
  await user.selectOptions(screen.getByLabelText(/role/i), 'viewer');
  await user.selectOptions(screen.getByLabelText(/status/i), 'active');
  await user.click(screen.getByRole('button', { name: /save/i }));

  expect(screen.getByText('Email format is invalid')).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});

test('shows duplicate email error when creating', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();

  render(<UserForm existingUsers={existingUsers} onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText(/name/i), 'New User');
  await user.type(screen.getByLabelText(/email/i), 'alice@test.com');
  await user.selectOptions(screen.getByLabelText(/role/i), 'editor');
  await user.selectOptions(screen.getByLabelText(/status/i), 'active');
  await user.click(screen.getByRole('button', { name: /save/i }));

  expect(screen.getByText('Email already exists')).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});

test('submits valid form and ignores self duplicate when editing', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();

  render(
    <UserForm
      existingUsers={existingUsers}
      currentUserId="u1"
      initialValues={{
        name: 'Alice',
        email: 'alice@test.com',
        role: 'admin',
        status: 'active'
      }}
      onSubmit={onSubmit}
      submitLabel="Update"
    />
  );

  await user.clear(screen.getByLabelText(/name/i));
  await user.type(screen.getByLabelText(/name/i), 'Alice Updated');
  await user.click(screen.getByRole('button', { name: /update/i }));

  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit).toHaveBeenCalledWith({
    name: 'Alice Updated',
    email: 'alice@test.com',
    role: 'admin',
    status: 'active'
  });
});
