import type { UserRoleFilter } from '../hooks/useUsersQuery';

interface RoleFilterProps {
  role: UserRoleFilter;
  onRoleChange: (role: UserRoleFilter) => void;
}

export function RoleFilter({ role, onRoleChange }: RoleFilterProps) {
  return (
    <div className="role-filter">
      <label htmlFor="user-role-filter">Role</label>
      <select
        id="user-role-filter"
        value={role}
        onChange={(event) => onRoleChange(event.target.value as UserRoleFilter)}
      >
        <option value="all">All</option>
        <option value="admin">admin</option>
        <option value="editor">editor</option>
        <option value="viewer">viewer</option>
      </select>
    </div>
  );
}
