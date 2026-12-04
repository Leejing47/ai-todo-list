import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export function HomePage(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app-container theme-${theme}`}>
      <div className="header-bar">
        <h1>Todo 工程化应用 V4.0 RC</h1>
        <button type="button" className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 切换深色 (Dark)' : '☀️ 切换浅色 (Light)'}
        </button>
      </div>
      <p className="page-desc">
        本项目基于 React 18 + TypeScript + Vite + React Router 构建，支持 Context 全局深浅色主题切换、
        localStorage 安全持久化与 Vitest 单元测试。
      </p>
      <div className="page-actions">
        <Link to="/todos" className="primary-link-btn">
          进入待办列表 →
        </Link>
      </div>
    </div>
  );
}