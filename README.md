# React User Management Teaching Project

A simple multi-page management system for React + TypeScript beginners.

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Vitest + React Testing Library

## Features

- User list page (`/users`)
- Search users by keyword
- Role filter (`All/admin/editor/viewer`)
- Pagination (10 users per page)
- Create user (`/users/new`)
- Edit user (`/users/:id/edit`)
- Delete user with confirmation
- localStorage persistence
- Auto-seeded demo user on first run

## Scripts

```bash
npm install
npm run dev
npm test
npm run build
```

## Teaching Focus

- Component composition and reuse
- Props and local state
- Context + useReducer state management
- Form validation and error rendering
- Basic routing and page flow
- Test-first implementation workflow

## Project Structure

```txt
src/
  components/
  lib/
  pages/
  state/
  types/
```
