import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <Link to="/" className="logo">Hashnode Clone</Link>
      <Link to="/tags">Tags</Link>
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/editor/new" className="write">Write</Link>
          {user.avatarUrl && <img src={user.avatarUrl} alt="" className="avatar" />}
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register" className="write">Register</Link>
        </>
      )}
    </nav>
  );
}