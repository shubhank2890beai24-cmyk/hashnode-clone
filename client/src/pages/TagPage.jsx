import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import PostCard from '../components/PostCard';

export default function TagPage() {
  const { slug } = useParams();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get(`/tags/${slug}/posts`).then((res) => setPosts(res.data));
  }, [slug]);

  return (
    <div>
      <h1>#{slug}</h1>
      {posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}