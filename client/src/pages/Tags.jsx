import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Tags() {
  const { data: tags, error } = useFetch('/tags');

  if (error) return <ErrorMessage text={error} />;
  if (!tags) return <LoadingSpinner />;

  return (
    <div>
      <h1>All tags</h1>
      {tags.length === 0 && <p>No tags yet.</p>}
      {tags.map((t) => (
        <p key={t.slug}><Link to={`/tag/${t.slug}`}>#{t.name}</Link> ({t.count})</p>
      ))}
    </div>
  );
}