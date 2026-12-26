import { useState, useEffect } from 'react';
import { fetchFilms, normalizeFilms } from './api.js';
import backup from '../data/backup.json';
import { movies } from '../data/movies.js';

const savedFilms = normalizeFilms(backup);

export function useFilms() {
  const [remote, setRemote] = useState([]);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    let active = true;

    async function load() {
      try {
        const films = await fetchFilms(controller.signal);
        if (!active) return;
        setRemote(films);
        setStatus(films.length ? 'success' : 'empty');
      } catch {
        if (active) setStatus('error');
      } finally {
        clearTimeout(timeout);
      }
    }

    load();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  function reload() {
    setStatus('loading');
    setAttempt(n => n + 1);
  }

  // Резервные записи сохраняют доступ к добавленным фильмам при недоступности API.
  const available = status === 'error' && !remote.length ? savedFilms : remote;
  const catalog = [...movies, ...available];
  const library = [...catalog, ...savedFilms.filter(f => !available.some(m => m.id === f.id))];

  return { catalog, library, status, reload, remote: available };
}
