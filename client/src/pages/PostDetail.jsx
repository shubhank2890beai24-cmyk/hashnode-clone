import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import api from '../api/axios';

// colours code blocks that name a language, like ```js
export function Code({ className, children }) {
  const match = /language-(\w+)/.exec(className || '');
  if (!match) return <code className={className}>{children}</code>;
  return (
    <SyntaxHighlighter language={match[1]} PreTag="div">
      {String(children).replace(/\n$/, '')}
    </SyntaxHighlighter>
  );
}

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/posts/${slug}`)
      .then((res) => setPost(res.data))
      .catch(() => setError('Post not found'));
  }, [slug]);

  if (error) return <p>{error}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <article>
      <h1>{post.title}</h1>
      <small>By {post.author?.name}</small>
      <Markdown components={{ code: Code }}>{post.content}</Markdown>
    </article>
  );
}