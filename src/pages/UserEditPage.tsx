import { Link, useNavigate, useParams } from 'react-router-dom';
import { UserForm } from '../components/UserForm';
import { useUsersDispatch, useUsersState } from '../state/UsersContext';
import type { UserRole, UserStatus } from '../types/user';

export function UserEditPage() {
  const { id } = useParams();
  const { users } = useUsersState();
  const dispatch = useUsersDispatch();
  const navigate = useNavigate();

  const user = users.find((item) => item.id === id);

  if (!user) {
    return (
      <main className="page">
        <h1>User not found</h1>
        <Link to="/users">Back to Users</Link>
      </main>
    );
  }

  const handleSubmit = (values: {
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
  }) => {
    dispatch({
      type: 'UPDATE_USER',
      payload: {
        ...user,
        ...values
      }
    });
    navigate('/users');
  };

  return (
    <main className="page">
      <header className="page-header">
        <h1>Edit User</h1>
        <Link to="/users">Back to Users</Link>
      </header>
      <UserForm
        existingUsers={users}
        currentUserId={user.id}
        initialValues={{
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status
        }}
        onSubmit={handleSubmit}
        submitLabel="Update"
      />
    </main>
  );
}
