import { Link } from 'react-router-dom';
import type { User } from '../types/user';

interface UserTableProps {
  users: User[];
  onDelete: (user: User) => void;
}

export function UserTable({ users, onDelete }: UserTableProps) {
  return (
    <table className="users-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan={5}>No users found</td>
          </tr>
        ) : (
          users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.status}</td>
              <td className="table-actions">
                <Link to={`/users/${user.id}/edit`}>Edit</Link>
                <button
                  type="button"
                  aria-label={`Delete ${user.name}`}
                  onClick={() => onDelete(user)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
