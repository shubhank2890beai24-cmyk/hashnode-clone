import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import MarkdownEditor from '../components/MarkdownEditor';
import MarkdownPreview from '../components/MarkdownPreview';
import ErrorMessage from '../components/ErrorMessage';

export default function PostEditor() {
  const { id } = useParams(); // only set when editing
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', coverImage: '', tags: '' });
  const [error, setError] = useState('');

  // fill the form with the old post when editing
  useEffect(() => {
    if (!id) return;
    api.get('/posts/mine')
      .then((res) => {
        const post = res.data.find((p) => p._id === id);
        if (!post) return setError('Post not found');
        setForm({
          title: post.title,
          content: post.content,
          coverImage: post.coverImage,
          tags: post.tags.map((t) => t.name).join(', '),
        });
      })
      .catch(() => setError('Could not load the post'));
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async (status) => {
    const data = { ...form, status, tags: form.tags.split(',') };
    try {
      if (id) await api.put(`/posts/${id}`, data);
      else await api.post('/posts', data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save');
    }
  };

  return (
    <div>
      <h1>{id ? 'Edit post' : 'New post'}</h1>
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      <input name="coverImage" placeholder="Cover image URL" value={form.coverImage} onChange={change} />
      <input name="tags" placeholder="Tags, separated by commas" value={form.tags} onChange={change} />
      <MarkdownEditor value={form.content} onChange={change} />
      {error && <ErrorMessage text={error} />}
      <button onClick={() => save('draft')}>Save draft</button>
      <button onClick={() => save('published')}>Publish</button>
      <h3>Preview</h3>
      <MarkdownPreview text={form.content} />
    </div>
  );
}