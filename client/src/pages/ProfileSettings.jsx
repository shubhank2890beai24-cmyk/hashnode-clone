import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function ProfileSettings() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', bio: '', avatarUrl: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/users/${user.id || user._id}`).then((res) => {
      const { name, bio = '', avatarUrl = '' } = res.data.user;
      setForm({ name, bio, avatarUrl });
    });
  }, [user]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    try {
      await api.put('/users/me', form);
      setMessage('Saved');
    } catch {
      setMessage('Could not save');
    }
  };

  return (
    <div>
      <h1>Settings</h1>
      <input name="name" placeholder="Name" value={form.name} onChange={change} />
      <input name="bio" placeholder="Short bio" maxLength="200" value={form.bio} onChange={change} />
      <input name="avatarUrl" placeholder="Avatar URL" value={form.avatarUrl} onChange={change} />
      <button onClick={save}>Save</button>
      <p>{message}</p>
    </div>
  );
}