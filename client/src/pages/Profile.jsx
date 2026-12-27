import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Profile() {
  const { id } = useParams();
  const { data, error } = useFetch(`/users/${id}`);

  if (error) return <ErrorMessage text={error} />;
  if (!data) return <LoadingSpinner />;

  return (
    <div>
      {data.user.avatarUrl && <img src={data.user.avatarUrl} alt="" width="80" />}
      <h1>{data.user.name}</h1>
      <p>{data.user.bio}</p>
      {data.posts.length === 0 && <p>No posts yet.</p>}
      {data.posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}