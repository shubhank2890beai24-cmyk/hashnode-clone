import { Link } from 'react-router-dom';
import TagPill from './TagPill';

export default function PostCard({ post }) {
  return (
    <div className="card">
      {post.coverImage && <img src={post.coverImage} alt="" />}
      <h2><Link to={`/post/${post.slug}`}>{post.title}</Link></h2>
      <p>{post.excerpt}</p>
      <small>
        <Link to={`/profile/${post.author?._id}`}>{post.author?.name}</Link>
        {' · '}{new Date(post.createdAt).toLocaleDateString()}{' '}
        {post.tags.map((t) => <TagPill key={t._id} tag={t} />)}
      </small>
    </div>
  );
}