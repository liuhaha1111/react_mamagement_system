import { useEffect, useMemo, useState } from 'react';
import type { User } from '../types/user';

export type UserRoleFilter = 'all' | User['role'];

interface UseUsersQueryResult {
  keyword: string;
  role: UserRoleFilter;
  currentPage: number;
  totalPages: number;
  filteredUsers: User[];
  pagedUsers: User[];
  setKeyword: (keyword: string) => void;
  setRole: (role: UserRoleFilter) => void;
  setCurrentPage: (page: number) => void;
}

export function useUsersQuery(
  users: User[],
  pageSize = 10
): UseUsersQueryResult {
  const [keyword, setKeywordState] = useState('');
  const [role, setRoleState] = useState<UserRoleFilter>('all');
  const [currentPage, setCurrentPageState] = useState(1);

  const filteredUsers = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();

    return users.filter((user) => {
      const roleMatched = role === 'all' || user.role === role;
      const keywordMatched =
        normalized.length === 0 ||
        [user.name, user.email, user.role, user.status]
          .join(' ')
          .toLowerCase()
          .includes(normalized);

      return roleMatched && keywordMatched;
    });
  }, [keyword, role, users]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));

  useEffect(() => {
    setCurrentPageState((prev) => Math.min(Math.max(prev, 1), totalPages));
  }, [totalPages]);

  const pagedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [currentPage, filteredUsers, pageSize]);

  const setKeyword = (nextKeyword: string) => {
    setKeywordState(nextKeyword);
    setCurrentPageState(1);
  };

  const setRole = (nextRole: UserRoleFilter) => {
    setRoleState(nextRole);
    setCurrentPageState(1);
  };

  const setCurrentPage = (page: number) => {
    setCurrentPageState(Math.min(Math.max(page, 1), totalPages));
  };

  return {
    keyword,
    role,
    currentPage,
    totalPages,
    filteredUsers,
    pagedUsers,
    setKeyword,
    setRole,
    setCurrentPage
  };
}
