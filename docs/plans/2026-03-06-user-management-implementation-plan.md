# React User Management Teaching Project Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a multi-page React + TypeScript user management teaching app with list/search/create/edit/delete and localStorage persistence.

**Architecture:** Use React Router for pages and Context + useReducer for global user state. Keep local UI state (search keyword, form errors) inside components, and persist user data via a storage utility. Favor reusable presentational components (`UserForm`, `UserTable`, `SearchBar`) and strict typed domain models.

**Tech Stack:** React 18, TypeScript, Vite, React Router DOM, Vitest, React Testing Library, CSS.

---

### Task 1: Scaffold project and testing baseline

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `src/setupTests.ts`

**Step 1: Write the failing test**

Create `src/App.smoke.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders users route container', () => {
  render(
    <MemoryRouter initialEntries={['/users']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/user management/i)).toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/App.smoke.test.tsx`  
Expected: FAIL (cannot find app files/dependencies yet)

**Step 3: Write minimal implementation**

- Add Vite + React + TS + Vitest config files.
- Add minimal `App.tsx` and `main.tsx` mounting path.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/App.smoke.test.tsx`  
Expected: PASS

**Step 5: Commit**

```bash
git add package.json tsconfig.json tsconfig.node.json vite.config.ts index.html src/main.tsx src/App.tsx src/styles.css src/setupTests.ts src/App.smoke.test.tsx
git commit -m "chore: scaffold react ts app with vitest baseline"
```

If no git repository exists, skip commit and continue.

### Task 2: Define domain types and storage utility

**Files:**
- Create: `src/types/user.ts`
- Create: `src/lib/usersStorage.ts`
- Test: `src/lib/usersStorage.test.ts`

**Step 1: Write the failing test**

Create `src/lib/usersStorage.test.ts`:

```tsx
import { loadUsers, saveUsers } from './usersStorage';

test('returns empty array when storage is empty', () => {
  localStorage.removeItem('rms_users');
  expect(loadUsers()).toEqual([]);
});

test('saves and loads users', () => {
  const users = [
    { id: '1', name: 'A', email: 'a@test.com', role: 'admin', status: 'active', createdAt: '2026-03-06' }
  ];
  saveUsers(users);
  expect(loadUsers()).toEqual(users);
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/usersStorage.test.ts`  
Expected: FAIL (`loadUsers/saveUsers` missing)

**Step 3: Write minimal implementation**

- Create `User` model types.
- Implement safe JSON parse with try/catch.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/lib/usersStorage.test.ts`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/types/user.ts src/lib/usersStorage.ts src/lib/usersStorage.test.ts
git commit -m "feat: add user domain model and local storage helpers"
```

If no git repository exists, skip commit and continue.

### Task 3: Build reducer with tests first

**Files:**
- Create: `src/state/userReducer.ts`
- Test: `src/state/userReducer.test.ts`

**Step 1: Write the failing test**

Create tests for:
- `INIT_USERS` sets initial state
- `ADD_USER` appends user
- `UPDATE_USER` updates by id
- `DELETE_USER` removes by id

Example:

```tsx
import { userReducer, initialUserState } from './userReducer';

test('adds user', () => {
  const state = userReducer(initialUserState, {
    type: 'ADD_USER',
    payload: { id: '1', name: 'A', email: 'a@test.com', role: 'admin', status: 'active', createdAt: '2026-03-06' }
  });
  expect(state.users).toHaveLength(1);
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/state/userReducer.test.ts`  
Expected: FAIL

**Step 3: Write minimal implementation**

- Define `UserState`, action union, reducer function.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/state/userReducer.test.ts`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/state/userReducer.ts src/state/userReducer.test.ts
git commit -m "feat: implement user reducer with typed actions"
```

If no git repository exists, skip commit and continue.

### Task 4: Add Users context provider and persistence integration

**Files:**
- Create: `src/state/UsersContext.tsx`
- Modify: `src/main.tsx`
- Test: `src/state/UsersContext.test.tsx`

**Step 1: Write the failing test**

Create test that:
- Provider initializes from storage.
- Dispatch updates state and storage.

**Step 2: Run test to verify it fails**

Run: `npm test -- src/state/UsersContext.test.tsx`  
Expected: FAIL

**Step 3: Write minimal implementation**

- Build provider around reducer.
- On mount: load users + `INIT_USERS`.
- On users change: save users.
- Expose `useUsersState` and `useUsersDispatch`.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/state/UsersContext.test.tsx`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/state/UsersContext.tsx src/state/UsersContext.test.tsx src/main.tsx
git commit -m "feat: add users provider with localStorage sync"
```

If no git repository exists, skip commit and continue.

### Task 5: Build reusable user form with validation

**Files:**
- Create: `src/components/UserForm.tsx`
- Create: `src/components/FormField.tsx`
- Test: `src/components/UserForm.test.tsx`

**Step 1: Write the failing test**

Cover:
- required `name/email/role/status`
- name length 2-20
- email format
- duplicate email validation (except current editing user)
- submit callback returns normalized payload

**Step 2: Run test to verify it fails**

Run: `npm test -- src/components/UserForm.test.tsx`  
Expected: FAIL

**Step 3: Write minimal implementation**

- Implement controlled inputs and inline error rendering.
- Keep validation pure in same module (extract later only if needed).

**Step 4: Run test to verify it passes**

Run: `npm test -- src/components/UserForm.test.tsx`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/components/UserForm.tsx src/components/FormField.tsx src/components/UserForm.test.tsx
git commit -m "feat: add reusable user form with validation rules"
```

If no git repository exists, skip commit and continue.

### Task 6: Build list/search/table and route pages

**Files:**
- Create: `src/components/SearchBar.tsx`
- Create: `src/components/UserTable.tsx`
- Create: `src/pages/UsersListPage.tsx`
- Create: `src/pages/UserCreatePage.tsx`
- Create: `src/pages/UserEditPage.tsx`
- Modify: `src/App.tsx`
- Test: `src/pages/UsersFlow.test.tsx`

**Step 1: Write the failing test**

Add flow tests:
- `/users` shows seeded users
- keyword search filters table
- create flow adds user and navigates back list
- edit flow updates user
- delete flow removes user after confirm
- edit route with invalid id shows fallback message

**Step 2: Run test to verify it fails**

Run: `npm test -- src/pages/UsersFlow.test.tsx`  
Expected: FAIL

**Step 3: Write minimal implementation**

- Implement list page local search state.
- Implement table action buttons.
- Implement create/edit pages using shared `UserForm`.
- Add route links and navigation.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/pages/UsersFlow.test.tsx`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/components/SearchBar.tsx src/components/UserTable.tsx src/pages/UsersListPage.tsx src/pages/UserCreatePage.tsx src/pages/UserEditPage.tsx src/App.tsx src/pages/UsersFlow.test.tsx
git commit -m "feat: implement multi-page user management flows"
```

If no git repository exists, skip commit and continue.

### Task 7: Styling, sample data, and full verification

**Files:**
- Modify: `src/styles.css`
- Modify: `src/state/UsersContext.tsx`
- Modify: `README.md`

**Step 1: Write the failing test**

Create/extend smoke test for:
- first run seeds at least one demo user
- key UI labels render correctly (`User Management`, `Create User`)

**Step 2: Run test to verify it fails**

Run: `npm test -- src/App.smoke.test.tsx`  
Expected: FAIL

**Step 3: Write minimal implementation**

- Add clear, teachable styles.
- Seed demo user only when storage empty.
- Document run/test instructions in README.

**Step 4: Run test to verify it passes**

Run:
- `npm test`
- `npm run build`

Expected:
- Tests all PASS
- Build succeeds without type errors

**Step 5: Commit**

```bash
git add src/styles.css src/state/UsersContext.tsx README.md src/App.smoke.test.tsx
git commit -m "docs: finalize teaching demo styles and verification docs"
```

If no git repository exists, skip commit and continue.
