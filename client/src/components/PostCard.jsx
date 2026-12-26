import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <div>
      {post.coverImage && <img src={post.coverImage} alt="" />}
      <h2><Link to={`/post/${post.slug}`}>{post.title}</Link></h2>
      <p>{post.excerpt}</p>
      <small>
        <Link to={`/profile/${post.author?._id}`}>{post.author?.name}</Link>
        {' · '}{new Date(post.createdAt).toLocaleDateString()}{' '}
        {post.tags.map((t) => (
          <Link key={t._id} to={`/tag/${t.slug}`}> #{t.name}</Link>
        ))}
      </small>
    </div>
  );
}