import { Navigate, Route, Routes } from 'react-router-dom';
import { UserCreatePage } from './pages/UserCreatePage';
import { UserEditPage } from './pages/UserEditPage';
import { UsersListPage } from './pages/UsersListPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/users" replace />} />
      <Route path="/users" element={<UsersListPage />} />
      <Route path="/users/new" element={<UserCreatePage />} />
      <Route path="/users/:id/edit" element={<UserEditPage />} />
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  );
}
