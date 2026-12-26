import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      {data.user.avatarUrl && <img src={data.user.avatarUrl} alt="" width="80" />}
      <h1>{data.user.name}</h1>
      <p>{data.user.bio}</p>
      {data.posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}