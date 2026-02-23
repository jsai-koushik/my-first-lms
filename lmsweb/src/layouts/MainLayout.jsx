import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Layout.css';

const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleLinks = {
    admin: [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/users', label: 'Users' },
      { to: '/admin/courses', label: 'Courses' }
    ],
    instructor: [
      { to: '/instructor', label: 'Dashboard' },
      { to: '/instructor/courses', label: 'My Courses' },
      { to: '/instructor/students', label: 'Students' }
    ],
    student: [
      { to: '/student', label: 'Dashboard' },
      { to: '/student/courses', label: 'My Courses' },
      { to: '/student/assignments', label: 'Assignments' }
    ],
    creator: [
      { to: '/creator', label: 'Dashboard' },
      { to: '/creator/content', label: 'Content Library' },
      { to: '/creator/create', label: 'Create' }
    ]
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">LMS Portal</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              {user && roleLinks[user.role]?.map(link => (
                <li className="nav-item" key={link.to}>
                  <Link className="nav-link" to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <div className="d-flex align-items-center">
              {user ? (
                <>
                  <span className="text-white me-3">
                    {user.name}
                    <span className="user-badge">{user.role}</span>
                  </span>
                  <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <Link className="btn btn-light btn-sm" to="/login">Login</Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="container mt-4">{children}</main>
    </div>
  );
};

export default MainLayout;
