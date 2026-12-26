import { useEffect, useState } from 'react';
import api from '../api/axios';
import PostCard from '../components/PostCard';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts', { params: { search } })
      .then((res) => {
        setPosts(res.data);
        setError('');
      })
      .catch(() => setError('Could not load posts'))
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div>
      <h1>Latest posts</h1>
      <input
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && posts.length === 0 && <p>No posts found.</p>}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}