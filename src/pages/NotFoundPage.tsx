import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export function NotFoundPage(): React.JSX.Element {
  const { theme } = useTheme();

  return (
    <div className={`app-container theme-${theme} not-found-box`}>
      <h1>404 - 页面未找到</h1>
      <p className="page-desc">你访问的路径不存在，请检查网址或返回首页继续使用。</p>
      <div className="page-actions">
        <Link to="/" className="primary-link-btn">
          返回首页
        </Link>
        <Link to="/todos" className="secondary-link-btn">
          前往待办列表
        </Link>
      </div>
    </div>
  );
}