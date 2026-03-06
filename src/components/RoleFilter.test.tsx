import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RoleFilter } from './RoleFilter';

test('renders role dropdown with expected options', () => {
  render(<RoleFilter role="all" onRoleChange={() => undefined} />);

  const select = screen.getByLabelText(/role/i);
  expect(select).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'All' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'admin' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'editor' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'viewer' })).toBeInTheDocument();
});

test('calls onRoleChange when selecting role', async () => {
  const user = userEvent.setup();
  const onRoleChange = vi.fn();

  render(<RoleFilter role="all" onRoleChange={onRoleChange} />);

  await user.selectOptions(screen.getByLabelText(/role/i), 'editor');

  expect(onRoleChange).toHaveBeenCalledWith('editor');
});
