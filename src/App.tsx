import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import type { Role } from './types';

import { AppLayout } from "./components/AppLayout";
import { AdminLayout } from "./components/AdminLayout";
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from "./pages/login/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { AdminHome, AdminTests, AdminUsers } from "./pages/admin/AdminPages";
import { TestsPage } from './pages/tests/TestsPage';
import { StatisticsPage } from './pages/statistics/StatisticsPage';
import { ProfilePage } from './pages/profile/ProfilePage';

const KEY = 'testing-system-role';

function getSavedRole(): Role | null {
  const savedRole =
    localStorage.getItem(KEY) ||
    sessionStorage.getItem(KEY);
 
  return savedRole === 'student' || savedRole === 'admin'
    ? savedRole
    : null;
}

function App() {
  const [role, setRole] = useState<Role | null>(getSavedRole);

  function login(newRole: Role, remember: boolean) {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(KEY, newRole);
    setRole(newRole);
  }

  function logout() {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    setRole(null);
  }

  const homePath =
    role === 'admin'
      ? '/admin'
      : role === 'student'
        ? '/student/tests'
        : '/login';

  return (
    <BrowserRouter>
      <Routes>
        {/* Главная автоматически редиректит */}
        <Route path="/" element={<Navigate to={homePath} replace />} />
        
        {/* Шаг 6: Страница логина (доступна всем) */}
        <Route path="/login" element={<LoginPage role={role} login={login} />} />

        {/* Шаг 10: Защищенные маршруты СТУДЕНТА */}
        <Route element={<ProtectedRoute role={role} allowedRole="student" />}>
          <Route path="/student" element={<AppLayout logout={logout} />}>
            {/* Шаг 14: Индексный маршрут /student -> /student/tests */}
            <Route index element={<Navigate to="tests" replace />} />
            <Route path="tests" element={<TestsPage />} />
            <Route path="tests/:testId" element={<TestsPage />} />
            <Route path="statistics" element={<StatisticsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>

        {/* Шаг 10: Защищенные маршруты АДМИНИСТРАТОРА */}
        <Route element={<ProtectedRoute role={role} allowedRole="admin" />}>
          <Route path="/admin" element={<AdminLayout logout={logout} />}>
            <Route index element={<AdminHome />} />
            <Route path="tests" element={<AdminTests />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;