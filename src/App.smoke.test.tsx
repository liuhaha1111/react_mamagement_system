import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { UsersProvider } from './state/UsersContext';

beforeEach(() => {
  localStorage.clear();
});

test('renders users route container', () => {
  render(
    <UsersProvider>
      <MemoryRouter initialEntries={['/users']}>
        <App />
      </MemoryRouter>
    </UsersProvider>
  );

  expect(screen.getByText(/user management/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /create user/i })).toBeInTheDocument();
  expect(screen.getByText('Demo Admin')).toBeInTheDocument();
  const raw = localStorage.getItem('rms_users');
  expect(raw).not.toBeNull();
  expect(JSON.parse(raw ?? '[]').length).toBeGreaterThan(0);
});
