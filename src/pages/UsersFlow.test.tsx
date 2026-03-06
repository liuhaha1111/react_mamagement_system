import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { UsersProvider } from '../state/UsersContext';
import type { User } from '../types/user';

function renderApp(initialPath: string) {
  render(
    <UsersProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <App />
      </MemoryRouter>
    </UsersProvider>
  );
}

beforeEach(() => {
  localStorage.clear();
});

function buildUsers(count: number): User[] {
  const roles: Array<User['role']> = ['admin', 'editor', 'viewer'];
  return Array.from({ length: count }, (_, index) => {
    const id = index + 1;
    return {
      id: `u${id}`,
      name: `User ${id}`,
      email: `user${id}@test.com`,
      role: roles[index % roles.length],
      status: id % 2 === 0 ? 'active' : 'inactive',
      createdAt: '2026-03-06'
    };
  });
}

test('shows users on list page', async () => {
  localStorage.setItem(
    'rms_users',
    JSON.stringify([
      {
        id: 'u1',
        name: 'Alice',
        email: 'alice@test.com',
        role: 'admin',
        status: 'active',
        createdAt: '2026-03-06'
      },
      {
        id: 'u2',
        name: 'Bob',
        email: 'bob@test.com',
        role: 'editor',
        status: 'inactive',
        createdAt: '2026-03-06'
      }
    ])
  );

  renderApp('/users');

  expect(await screen.findByText('Alice')).toBeInTheDocument();
  expect(screen.getByText('Bob')).toBeInTheDocument();
});

test('filters users by search keyword', async () => {
  const user = userEvent.setup();
  localStorage.setItem(
    'rms_users',
    JSON.stringify([
      {
        id: 'u1',
        name: 'Alice',
        email: 'alice@test.com',
        role: 'admin',
        status: 'active',
        createdAt: '2026-03-06'
      },
      {
        id: 'u2',
        name: 'Bob',
        email: 'bob@test.com',
        role: 'editor',
        status: 'inactive',
        createdAt: '2026-03-06'
      }
    ])
  );

  renderApp('/users');
  await user.type(screen.getByLabelText(/search/i), 'alice');

  expect(screen.getByText('Alice')).toBeInTheDocument();
  expect(screen.queryByText('Bob')).not.toBeInTheDocument();
});

test('filters users by role', async () => {
  const user = userEvent.setup();
  localStorage.setItem('rms_users', JSON.stringify(buildUsers(12)));

  renderApp('/users');
  await user.selectOptions(screen.getByLabelText(/role/i), 'editor');

  expect(screen.getByText('User 2')).toBeInTheDocument();
  expect(screen.queryByText('User 1')).not.toBeInTheDocument();
});

test('paginates users with 10 rows per page and page buttons', async () => {
  const user = userEvent.setup();
  localStorage.setItem('rms_users', JSON.stringify(buildUsers(21)));

  renderApp('/users');
  expect(await screen.findByText('User 1')).toBeInTheDocument();
  expect(screen.getByText('User 10')).toBeInTheDocument();
  expect(screen.queryByText('User 11')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: '2' }));

  expect(screen.getByText('User 11')).toBeInTheDocument();
  expect(screen.queryByText('User 1')).not.toBeInTheDocument();
});

test('resets to page 1 when role filter changes', async () => {
  const user = userEvent.setup();
  localStorage.setItem('rms_users', JSON.stringify(buildUsers(21)));

  renderApp('/users');
  await user.click(screen.getByRole('button', { name: '2' }));
  expect(screen.getByText('User 11')).toBeInTheDocument();

  await user.selectOptions(screen.getByLabelText(/role/i), 'admin');
  expect(screen.getByText('User 1')).toBeInTheDocument();
  expect(screen.queryByText('User 11')).not.toBeInTheDocument();
});

test('creates a new user and navigates back to list', async () => {
  const user = userEvent.setup();
  renderApp('/users/new');

  await user.type(screen.getByLabelText(/name/i), 'Charlie');
  await user.type(screen.getByLabelText(/email/i), 'charlie@test.com');
  await user.selectOptions(screen.getByLabelText(/role/i), 'viewer');
  await user.selectOptions(screen.getByLabelText(/status/i), 'active');
  await user.click(screen.getByRole('button', { name: /save/i }));

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: /user management/i })).toBeInTheDocument();
  });
  expect(screen.getByText('Charlie')).toBeInTheDocument();
});

test('edits an existing user', async () => {
  const user = userEvent.setup();
  localStorage.setItem(
    'rms_users',
    JSON.stringify([
      {
        id: 'u1',
        name: 'Alice',
        email: 'alice@test.com',
        role: 'admin',
        status: 'active',
        createdAt: '2026-03-06'
      }
    ])
  );

  renderApp('/users/u1/edit');

  await user.clear(screen.getByLabelText(/name/i));
  await user.type(screen.getByLabelText(/name/i), 'Alice Updated');
  await user.click(screen.getByRole('button', { name: /update/i }));

  await waitFor(() => {
    expect(screen.getByText('Alice Updated')).toBeInTheDocument();
  });
});

test('deletes user after confirmation', async () => {
  const user = userEvent.setup();
  localStorage.setItem(
    'rms_users',
    JSON.stringify([
      {
        id: 'u1',
        name: 'Alice',
        email: 'alice@test.com',
        role: 'admin',
        status: 'active',
        createdAt: '2026-03-06'
      }
    ])
  );

  const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
  renderApp('/users');

  expect(await screen.findByText('Alice')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /delete alice/i }));

  await waitFor(() => {
    expect(screen.queryByText('Alice')).not.toBeInTheDocument();
  });

  confirmSpy.mockRestore();
});

test('shows fallback when editing user id does not exist', async () => {
  renderApp('/users/missing-id/edit');

  expect(await screen.findByText('User not found')).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /back to users/i })
  ).toHaveAttribute('href', '/users');
});
