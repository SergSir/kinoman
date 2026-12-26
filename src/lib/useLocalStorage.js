import { useState, useEffect } from 'react';

export function useLocalStorage(key, initial) {
  const [failed, setFailed] = useState(false);
  const [value, setValue] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) !== Array.isArray(initial)) return initial;
      return Array.isArray(parsed) ? parsed : { ...initial, ...parsed };
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [key, value]);

  return [value, setValue, failed];
}
