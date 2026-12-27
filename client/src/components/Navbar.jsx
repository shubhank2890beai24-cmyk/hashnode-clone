import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <Link to="/">Hashnode Clone</Link>{' | '}
      <Link to="/tags">Tags</Link>{' | '}
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>{' | '}
          <Link to="/editor/new">New post</Link>{' | '}
          <Link to="/settings">Settings</Link>{' | '}
          {user.avatarUrl && (
            <img src={user.avatarUrl} alt="" width="24" height="24"
              style={{ borderRadius: '50%', verticalAlign: 'middle' }} />
          )}{' '}
          {user.name} <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>{' | '}
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}