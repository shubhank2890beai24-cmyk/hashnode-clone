import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function TagPage() {
  const { slug } = useParams();
  const { data: posts, error } = useFetch(`/tags/${slug}/posts`);

  if (error) return <ErrorMessage text={error} />;
  if (!posts) return <LoadingSpinner />;

  return (
    <div>
      <h1>#{slug}</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}