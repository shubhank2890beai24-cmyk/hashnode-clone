import { Link } from 'react-router-dom';
import api from '../api/axios';
import useFetch from '../hooks/useFetch';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Dashboard() {
  const { data: posts, setData, error } = useFetch('/posts/mine');

  const remove = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      setData(posts.filter((p) => p._id !== id));
    } catch {
      window.alert('Could not delete the post');
    }
  };

  if (error) return <ErrorMessage text={error} />;
  if (!posts) return <LoadingSpinner />;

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