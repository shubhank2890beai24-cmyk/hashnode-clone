import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Dashboard() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get('/posts/mine').then((res) => setPosts(res.data));
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    setPosts(posts.filter((p) => p._id !== id));
  };

  return (
    <div>
      <h1>My posts</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p) => (
        <p key={p._id}>
          {p.title} ({p.status}) <Link to={`/editor/${p._id}`}>Edit</Link>{' '}
          <button onClick={() => remove(p._id)}>Delete</button>
        </p>
      ))}
    </div>
  );
}