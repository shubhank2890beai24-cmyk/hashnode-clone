import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import api from '../api/axios';
import { Code } from './PostDetail';

export default function PostEditor() {
  const { id } = useParams(); // only set when editing
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', coverImage: '', tags: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api.get('/posts/mine').then((res) => {
      const p = res.data.find((post) => post._id === id);
      if (p) setForm({
        title: p.title,
        content: p.content,
        coverImage: p.coverImage,
        tags: p.tags.map((t) => t.name).join(', '),
      });
    });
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
      <textarea name="content" rows="10" style={{ width: '100%' }}
        placeholder="Write in Markdown" value={form.content} onChange={change} />
      {error && <p>{error}</p>}
      <button onClick={() => save('draft')}>Save draft</button>
      <button onClick={() => save('published')}>Publish</button>
      <h3>Preview</h3>
      <Markdown components={{ code: Code }}>{form.content}</Markdown>
    </div>
  );
}