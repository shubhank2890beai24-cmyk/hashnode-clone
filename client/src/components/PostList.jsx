import PostCard from './PostCard';

export default function PostList({ posts }) {
  return posts.map((p) => <PostCard key={p._id} post={p} />);
}