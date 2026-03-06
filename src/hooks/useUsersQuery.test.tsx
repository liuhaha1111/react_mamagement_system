import { act, renderHook } from '@testing-library/react';
import type { User } from '../types/user';
import { useUsersQuery } from './useUsersQuery';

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

test('returns paged users with default page size 10', () => {
  const users = buildUsers(25);
  const { result } = renderHook(() => useUsersQuery(users));

  expect(result.current.currentPage).toBe(1);
  expect(result.current.totalPages).toBe(3);
  expect(result.current.pagedUsers).toHaveLength(10);
  expect(result.current.pagedUsers[0].name).toBe('User 1');
});

test('navigates between pages', () => {
  const users = buildUsers(25);
  const { result } = renderHook(() => useUsersQuery(users));

  act(() => {
    result.current.setCurrentPage(2);
  });

  expect(result.current.currentPage).toBe(2);
  expect(result.current.pagedUsers[0].name).toBe('User 11');
});

test('filters by role with dropdown value', () => {
  const users = buildUsers(25);
  const { result } = renderHook(() => useUsersQuery(users));

  act(() => {
    result.current.setRole('admin');
  });

  expect(result.current.filteredUsers.every((user) => user.role === 'admin')).toBe(
    true
  );
});

test('resets to first page when keyword changes', () => {
  const users = buildUsers(25);
  const { result } = renderHook(() => useUsersQuery(users));

  act(() => {
    result.current.setCurrentPage(3);
  });
  expect(result.current.currentPage).toBe(3);

  act(() => {
    result.current.setKeyword('User 1');
  });

  expect(result.current.currentPage).toBe(1);
});

test('clamps current page when filtered pages shrink', () => {
  const users = buildUsers(25);
  const { result } = renderHook(() => useUsersQuery(users));

  act(() => {
    result.current.setCurrentPage(3);
  });
  expect(result.current.currentPage).toBe(3);

  act(() => {
    result.current.setRole('viewer');
  });

  expect(result.current.totalPages).toBe(1);
  expect(result.current.currentPage).toBe(1);
});
