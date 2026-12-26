import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Tags() {
  const [tags, setTags] = useState([]);

  useEffect(() => {
    api.get('/tags').then((res) => setTags(res.data));
  }, []);

  return (
    <div>
      <h1>All tags</h1>
      {tags.map((t) => (
        <p key={t.slug}><Link to={`/tag/${t.slug}`}>#{t.name}</Link> ({t.count})</p>
      ))}
    </div>
  );
}