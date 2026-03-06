import type { User } from '../types/user';
import { loadUsers, saveUsers } from './usersStorage';

const STORAGE_KEY = 'rms_users';

beforeEach(() => {
  localStorage.clear();
});

test('returns empty array when storage is empty', () => {
  expect(loadUsers()).toEqual([]);
});

test('saves and loads users', () => {
  const users: User[] = [
    {
      id: '1',
      name: 'Alice',
      email: 'alice@test.com',
      role: 'admin',
      status: 'active',
      createdAt: '2026-03-06'
    }
  ];

  saveUsers(users);

  expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')).toEqual(users);
  expect(loadUsers()).toEqual(users);
});

test('returns empty array when storage JSON is invalid', () => {
  localStorage.setItem(STORAGE_KEY, '{broken_json');

  expect(loadUsers()).toEqual([]);
});
