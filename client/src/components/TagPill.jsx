import { Link } from 'react-router-dom';

export default function TagPill({ tag }) {
  return <Link to={`/tag/${tag.slug}`}> #{tag.name}</Link>;
}