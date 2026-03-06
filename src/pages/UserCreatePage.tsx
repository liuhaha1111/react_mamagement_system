import { Link, useNavigate } from 'react-router-dom';
import { UserForm } from '../components/UserForm';
import { useUsersDispatch, useUsersState } from '../state/UsersContext';
import type { UserRole, UserStatus } from '../types/user';

function createUserId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return String(Date.now());
}

export function UserCreatePage() {
  const { users } = useUsersState();
  const dispatch = useUsersDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values: {
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
  }) => {
    dispatch({
      type: 'ADD_USER',
      payload: {
        id: createUserId(),
        createdAt: new Date().toISOString(),
        ...values
      }
    });

    navigate('/users');
  };

  return (
    <main className="page">
      <header className="page-header">
        <h1>Create User</h1>
        <Link to="/users">Back to Users</Link>
      </header>
      <UserForm existingUsers={users} onSubmit={handleSubmit} submitLabel="Save" />
    </main>
  );
}
