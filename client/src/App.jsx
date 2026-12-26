import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Feed from './pages/Feed';
import PostDetail from './pages/PostDetail';
import AuthForm from './pages/AuthForm';
import Dashboard from './pages/Dashboard';
import PostEditor from './pages/PostEditor';
import TagPage from './pages/TagPage';
import Tags from './pages/Tags';
import Profile from './pages/Profile';
import ProfileSettings from './pages/ProfileSettings';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <Link to="/">Hashnode Clone</Link>{' | '}
      <Link to="/tags">Tags</Link>{' | '}
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>{' | '}
          <Link to="/settings">Settings</Link>{' | '}
          <Link to="/editor/new">New post</Link>{' | '}
          Hi, {user.name} <button onClick={logout}>Logout</button>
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

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/login" element={<AuthForm key="login" type="login" />} />
          <Route path="/register" element={<AuthForm key="register" type="register" />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/editor/new" element={<ProtectedRoute><PostEditor key="new" /></ProtectedRoute>} />
          <Route path="/editor/:id" element={<ProtectedRoute><PostEditor /></ProtectedRoute>} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/tag/:slug" element={<TagPage />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/settings" element={<ProtectedRoute><ProfileSettings /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}