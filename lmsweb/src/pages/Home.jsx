import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="text-center py-5">
      <h1 className="display-4 mb-4">Welcome to LMS Portal</h1>
      <p className="lead mb-4">Modern Learning Management System</p>
      {!user ? (
        <Link to="/login" className="btn btn-primary btn-lg">Get Started</Link>
      ) : (
        <Link to={`/${user.role}`} className="btn btn-primary btn-lg">Go to Dashboard</Link>
      )}
    </div>
  );
};

export default Home;
