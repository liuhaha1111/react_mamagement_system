import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { UsersProvider, useUsersDispatch, useUsersState } from './UsersContext';

function StateProbe() {
  const { users } = useUsersState();
  return <p data-testid="count">{users.length}</p>;
}

function AddUserButton() {
  const dispatch = useUsersDispatch();

  return (
    <button
      type="button"
      onClick={() =>
        dispatch({
          type: 'ADD_USER',
          payload: {
            id: '2',
            name: 'Bob',
            email: 'bob@test.com',
            role: 'editor',
            status: 'active',
            createdAt: '2026-03-06'
          }
        })
      }
    >
      add
    </button>
  );
}

function TestHarness({ children }: { children: ReactNode }) {
  return <UsersProvider>{children}</UsersProvider>;
}

beforeEach(() => {
  localStorage.clear();
});

test('initializes users from storage', async () => {
  localStorage.setItem(
    'rms_users',
    JSON.stringify([
      {
        id: '1',
        name: 'Alice',
        email: 'alice@test.com',
        role: 'admin',
        status: 'active',
        createdAt: '2026-03-06'
      }
    ])
  );

  render(<StateProbe />, { wrapper: TestHarness });

  await waitFor(() => {
    expect(screen.getByTestId('count')).toHaveTextContent('1');
  });
});

test('persists users to storage after dispatch', async () => {
  const user = userEvent.setup();
  render(
    <>
      <StateProbe />
      <AddUserButton />
    </>,
    { wrapper: TestHarness }
  );

  await user.click(screen.getByRole('button', { name: 'add' }));

  await waitFor(() => {
    expect(screen.getByTestId('count')).toHaveTextContent('2');
  });

  const storedUsers = JSON.parse(localStorage.getItem('rms_users') ?? '[]');
  expect(storedUsers).toHaveLength(2);
  expect(storedUsers.some((user: { email: string }) => user.email === 'bob@test.com')).toBe(true);
});
