import { useEffect, useState } from 'react';
import api from '../api/axios';
import PostList from '../components/PostList';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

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
      <div className="hero">
        <h1>Latest posts</h1>
        <p>Stories and tutorials from developers.</p>
      </div>

      <input
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <ErrorMessage text={error} />}
      {loading && <LoadingSpinner />}
      {!loading && !error && posts.length === 0 && <p>No posts found.</p>}

      <PostList posts={posts} />
    </div>
  );
}