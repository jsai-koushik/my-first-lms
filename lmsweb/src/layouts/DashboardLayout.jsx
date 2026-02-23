import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: '📊', text: 'Dashboard', path: `/${user?.role === 'creator' ? 'content-creator' : user?.role}` },
    { icon: '📚', text: 'Courses', path: user?.role === 'student' ? '/student/all-courses' : '#' },
    { icon: '📝', text: 'Assignments', path: user?.role === 'student' ? '/student/assignments' : user?.role === 'instructor' ? '/instructor/assignments' : '#' },
    { icon: '📢', text: 'Announcements', path: '#' },
    { icon: '💬', text: 'Messages', path: '#' },
    { icon: '⚙️', text: 'Settings', path: '#' }
  ];

  return (
    <div className="dashboard-wrapper">
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          {!collapsed && 'LMS Portal'}
          {collapsed && '📚'}
        </div>
        <ul className="sidebar-menu">
          {menuItems.map((item, index) => (
            <Link to={item.path} className="sidebar-item" key={index}>
              <span>{item.icon}</span>
              <span className="sidebar-text">{item.text}</span>
            </Link>
          ))}
          <a onClick={handleLogout} className="sidebar-item" style={{ cursor: 'pointer' }}>
            <span>🚪</span>
            <span className="sidebar-text">Logout</span>
          </a>
        </ul>
      </aside>

      <div className={`main-content ${collapsed ? 'expanded' : ''}`}>
        <nav className="top-navbar">
          <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
            ☰
          </button>
          <div className="user-info">
            <span>{user?.name}</span>
            <span className="role-badge">{user?.role}</span>
            <div className="dropdown">
              <button className="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                Profile
              </button>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">My Profile</a></li>
                <li><a className="dropdown-item" href="#">Account Settings</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" onClick={handleLogout}>Logout</a></li>
              </ul>
            </div>
          </div>
        </nav>
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
