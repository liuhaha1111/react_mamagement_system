import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode
} from 'react';
import { loadUsers, saveUsers } from '../lib/usersStorage';
import {
  initialUserState,
  userReducer,
  type UserAction,
  type UserState
} from './userReducer';
import type { User } from '../types/user';

const UsersStateContext = createContext<UserState | undefined>(undefined);
const UsersDispatchContext = createContext<Dispatch<UserAction> | undefined>(
  undefined
);

interface UsersProviderProps {
  children: ReactNode;
}

const DEMO_USERS: User[] = [
  {
    id: 'demo-1',
    name: 'Demo Admin',
    email: 'demo.admin@example.com',
    role: 'admin',
    status: 'active',
    createdAt: '2026-03-06'
  }
];

export function UsersProvider({ children }: UsersProviderProps) {
  const [state, dispatch] = useReducer(userReducer, initialUserState, () => ({
    users: (() => {
      const storedUsers = loadUsers();
      return storedUsers.length > 0 ? storedUsers : DEMO_USERS;
    })()
  }));

  useEffect(() => {
    saveUsers(state.users);
  }, [state.users]);

  const memoizedState = useMemo(() => state, [state]);

  return (
    <UsersStateContext.Provider value={memoizedState}>
      <UsersDispatchContext.Provider value={dispatch}>
        {children}
      </UsersDispatchContext.Provider>
    </UsersStateContext.Provider>
  );
}

export function useUsersState(): UserState {
  const context = useContext(UsersStateContext);
  if (!context) {
    throw new Error('useUsersState must be used within UsersProvider');
  }
  return context;
}

export function useUsersDispatch(): Dispatch<UserAction> {
  const context = useContext(UsersDispatchContext);
  if (!context) {
    throw new Error('useUsersDispatch must be used within UsersProvider');
  }
  return context;
}
