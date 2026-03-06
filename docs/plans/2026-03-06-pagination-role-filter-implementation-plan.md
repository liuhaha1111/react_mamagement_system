# Pagination And Role Filter Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add role dropdown filtering and 10-items-per-page pagination to the user list while keeping create/edit/delete flows intact.

**Architecture:** Introduce a dedicated `useUsersQuery` hook to own list query state (`keyword`, `role`, `currentPage`) and derived results (`filteredUsers`, `pagedUsers`, `totalPages`). Keep rendering components simple by adding `RoleFilter` and `Pagination` components and wiring them from `UsersListPage`. Apply TDD: failing tests first for query logic and UI behavior, then minimal implementation.

**Tech Stack:** React 18, TypeScript, React Router DOM, Vitest, React Testing Library.

---

### Task 1: Add query hook tests (filter + paging behavior)

**Files:**
- Create: `src/hooks/useUsersQuery.test.tsx`
- Create: `src/hooks/useUsersQuery.ts`

**Step 1: Write the failing test**

Write tests for:
- keyword filter matches name/email/role/status
- role filter matches selected role
- paged results contain at most 10 users
- changing keyword/role resets page to 1
- current page clamps to valid range when total pages shrink

**Step 2: Run test to verify it fails**

Run: `npm test -- src/hooks/useUsersQuery.test.tsx`  
Expected: FAIL because `useUsersQuery` does not exist

**Step 3: Write minimal implementation**

Implement hook API:
- input: `users: User[]`, optional `pageSize` default `10`
- state: `keyword`, `role`, `currentPage`
- output: query setters + `filteredUsers`, `pagedUsers`, `totalPages`

**Step 4: Run test to verify it passes**

Run: `npm test -- src/hooks/useUsersQuery.test.tsx`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/hooks/useUsersQuery.ts src/hooks/useUsersQuery.test.tsx
git commit -m "feat: add users query hook for filtering and pagination"
```

If no git repository exists, skip commit and continue.

### Task 2: Add RoleFilter + Pagination components via tests

**Files:**
- Create: `src/components/RoleFilter.tsx`
- Create: `src/components/Pagination.tsx`
- Create: `src/components/RoleFilter.test.tsx`
- Create: `src/components/Pagination.test.tsx`

**Step 1: Write the failing test**

`RoleFilter` tests:
- renders label + select
- emits selected value

`Pagination` tests:
- hides when only one page
- renders page buttons for >1 page
- click page N triggers callback
- active page button has active style marker/class

**Step 2: Run test to verify it fails**

Run:
- `npm test -- src/components/RoleFilter.test.tsx`
- `npm test -- src/components/Pagination.test.tsx`

Expected: FAIL (components missing)

**Step 3: Write minimal implementation**

Build both components with typed props and accessible labels.

**Step 4: Run test to verify it passes**

Run:
- `npm test -- src/components/RoleFilter.test.tsx`
- `npm test -- src/components/Pagination.test.tsx`

Expected: PASS

**Step 5: Commit**

```bash
git add src/components/RoleFilter.tsx src/components/Pagination.tsx src/components/RoleFilter.test.tsx src/components/Pagination.test.tsx
git commit -m "feat: add role filter and pagination components"
```

If no git repository exists, skip commit and continue.

### Task 3: Integrate into UsersListPage with flow tests first

**Files:**
- Modify: `src/pages/UsersListPage.tsx`
- Modify: `src/pages/UsersFlow.test.tsx`

**Step 1: Write the failing test**

Add/extend flow tests for:
- role filter dropdown filters to selected role only
- list paginates 10 users per page with page buttons
- changing search/role resets to page 1
- delete on last page clamps to previous valid page

**Step 2: Run test to verify it fails**

Run: `npm test -- src/pages/UsersFlow.test.tsx`  
Expected: FAIL because behavior is not implemented

**Step 3: Write minimal implementation**

In `UsersListPage`:
- replace local filter logic with `useUsersQuery`
- render `RoleFilter` beside `SearchBar`
- render `UserTable` with paged users
- render `Pagination` with query page state

**Step 4: Run test to verify it passes**

Run: `npm test -- src/pages/UsersFlow.test.tsx`  
Expected: PASS

**Step 5: Commit**

```bash
git add src/pages/UsersListPage.tsx src/pages/UsersFlow.test.tsx
git commit -m "feat: integrate role filter and pagination on users list"
```

If no git repository exists, skip commit and continue.

### Task 4: Styling and final regression verification

**Files:**
- Modify: `src/styles.css`
- Modify: `README.md`

**Step 1: Write the failing test**

No new behavior tests required; rely on previous functional tests.

**Step 2: Run targeted verification**

Run:
- `npm test -- src/hooks/useUsersQuery.test.tsx`
- `npm test -- src/pages/UsersFlow.test.tsx`

Expected: PASS

**Step 3: Write minimal implementation**

Add styles for:
- filter control row
- pagination container/buttons
- active page button state

Update README feature list to mention role filter and pagination.

**Step 4: Run full verification**

Run:
- `npm test`
- `npm run build`

Expected:
- all tests PASS
- build PASS

**Step 5: Commit**

```bash
git add src/styles.css README.md
git commit -m "docs: add pagination and role filter usage details"
```

If no git repository exists, skip commit and continue.
