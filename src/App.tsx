import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { TodoPage } from './pages/TodoPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App(): React.JSX.Element {
  const { theme } = useTheme();

  const getNavLinkClass = ({ isActive }: { isActive: boolean }): string =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <BrowserRouter>
      <nav className={`top-nav top-nav-${theme}`} aria-label="主导航">
        <NavLink to="/" end className={getNavLinkClass}>
          首页
        </NavLink>
        <NavLink to="/todos" className={getNavLinkClass}>
          待办列表
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todos" element={<TodoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}