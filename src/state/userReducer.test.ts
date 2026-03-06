import type { User } from '../types/user';
import { initialUserState, userReducer } from './userReducer';

const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Alice',
    email: 'alice@test.com',
    role: 'admin',
    status: 'active',
    createdAt: '2026-03-06'
  },
  {
    id: '2',
    name: 'Bob',
    email: 'bob@test.com',
    role: 'editor',
    status: 'inactive',
    createdAt: '2026-03-06'
  }
];

test('initializes users from payload', () => {
  const nextState = userReducer(initialUserState, {
    type: 'INIT_USERS',
    payload: sampleUsers
  });

  expect(nextState.users).toEqual(sampleUsers);
});

test('adds a user', () => {
  const nextState = userReducer(initialUserState, {
    type: 'ADD_USER',
    payload: sampleUsers[0]
  });

  expect(nextState.users).toEqual([sampleUsers[0]]);
});

test('updates a user by id', () => {
  const previousState = { users: sampleUsers };
  const nextState = userReducer(previousState, {
    type: 'UPDATE_USER',
    payload: { ...sampleUsers[0], name: 'Alice Updated' }
  });

  expect(nextState.users[0].name).toBe('Alice Updated');
  expect(nextState.users[1]).toEqual(sampleUsers[1]);
});

test('deletes a user by id', () => {
  const previousState = { users: sampleUsers };
  const nextState = userReducer(previousState, {
    type: 'DELETE_USER',
    payload: '1'
  });

  expect(nextState.users).toEqual([sampleUsers[1]]);
});
