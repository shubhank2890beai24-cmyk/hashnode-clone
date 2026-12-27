import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setData(null);
    setError('');
    api.get(url)
      .then((res) => setData(res.data))
      .catch(() => setError('Could not load this page'));
  }, [url]);

  return { data, setData, error };
}