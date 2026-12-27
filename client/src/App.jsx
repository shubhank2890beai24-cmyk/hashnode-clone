import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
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
          <Route path="/tags" element={<Tags />} />
          <Route path="/tag/:slug" element={<TagPage />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><ProfileSettings /></ProtectedRoute>} />
          <Route path="/editor/new" element={<ProtectedRoute><PostEditor key="new" /></ProtectedRoute>} />
          <Route path="/editor/:id" element={<ProtectedRoute><PostEditor /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}