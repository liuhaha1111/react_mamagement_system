import { Link } from 'react-router-dom';
import { Pagination } from '../components/Pagination';
import { RoleFilter } from '../components/RoleFilter';
import { SearchBar } from '../components/SearchBar';
import { UserTable } from '../components/UserTable';
import { useUsersQuery } from '../hooks/useUsersQuery';
import { useUsersDispatch, useUsersState } from '../state/UsersContext';
import type { User } from '../types/user';

export function UsersListPage() {
  const { users } = useUsersState();
  const dispatch = useUsersDispatch();
  const {
    keyword,
    role,
    currentPage,
    totalPages,
    pagedUsers,
    setKeyword,
    setRole,
    setCurrentPage
  } = useUsersQuery(users, 10);

  const handleDelete = (user: User) => {
    const confirmed = window.confirm(`Delete user ${user.name}?`);
    if (!confirmed) {
      return;
    }

    dispatch({
      type: 'DELETE_USER',
      payload: user.id
    });
  };

  return (
    <main className="page">
      <header className="page-header">
        <h1>User Management</h1>
        <Link className="button-link" to="/users/new">
          Create User
        </Link>
      </header>
      <section className="filter-controls">
        <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
        <RoleFilter role={role} onRoleChange={setRole} />
      </section>
      <UserTable users={pagedUsers} onDelete={handleDelete} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}
