import { useState } from 'react';
import { Link } from 'react-router';
import { UserRound } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { getGenres, validateProfile } from '../lib/model';

export default function Profile() {
  const { profile, setProfile, favorites, collections, library, storageError } = useCinema();
  const [form, setForm] = useState(profile);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSaved(false);
  }

  function submit(e) {
    e.preventDefault();
    const message = validateProfile(form);
    if (message) return setError(message);
    const updated = { ...form, name: form.name.trim(), email: form.email.trim() };
    setProfile(updated);
    setForm(updated);
    setSaved(true);
  }

  return (
    <section className="page">
      <h1>Профиль</h1>
      <div className="profile-layout">
        <aside className="panel user">
          <span className="avatar">{profile.name ? profile.name[0].toUpperCase() : <UserRound size={30} />}</span>
          <h2>{profile.name || 'Киноман'}</h2>
          <Link to="/favorites">Избранное <b>{favorites.length}</b></Link>
          <Link to="/collections">Подборки <b>{collections.length}</b></Link>
          <p className="muted">Данные сохраняются только в этом браузере.</p>
        </aside>
        <form className="panel fields" onSubmit={submit} noValidate>
          <h2>Настройки</h2>
          <label>Имя<input name="name" required maxLength={40} autoComplete="given-name" placeholder="Как к вам обращаться?" value={form.name} onChange={change} /></label>
          <label>Электронная почта<input type="email" name="email" autoComplete="email" placeholder="Необязательно" value={form.email} onChange={change} /></label>
          <label>Любимый жанр
            <select name="genre" value={form.genre} onChange={change}>
              <option value="">Не выбран</option>
              {getGenres(library).map(g => <option key={g} value={g}>{g[0].toUpperCase()+g.slice(1)}</option>)}
            </select>
            <small>Фильмы этого жанра появятся на главной.</small>
          </label>
          {error && <p role="alert">{error}</p>}
          {saved && !storageError && <p className="notice" role="status">Настройки сохранены</p>}
          <button className="btn primary" type="submit">Сохранить профиль</button>
        </form>
      </div>
    </section>
  );
}
