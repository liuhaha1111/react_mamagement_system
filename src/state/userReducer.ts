import type { User } from '../types/user';

export interface UserState {
  users: User[];
}

export const initialUserState: UserState = {
  users: []
};

export type UserAction =
  | { type: 'INIT_USERS'; payload: User[] }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: string };

export function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'INIT_USERS':
      return { users: action.payload };
    case 'ADD_USER':
      return { users: [...state.users, action.payload] };
    case 'UPDATE_USER':
      return {
        users: state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user
        )
      };
    case 'DELETE_USER':
      return { users: state.users.filter((user) => user.id !== action.payload) };
    default:
      return state;
  }
}
