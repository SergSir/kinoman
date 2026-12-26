import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router';
import { Search, UserRound } from 'lucide-react';
import { useCinema } from '../CinemaContext';

export default function Header() {
  const { favorites, profile } = useCinema();
  const [query, setQuery] = useState('');
  const input = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    function focusSearch(e) {
      if (input.current?.offsetWidth && e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey &&
        !e.target.matches('input, textarea, select, [contenteditable]') && !document.querySelector('dialog[open]')) {
        e.preventDefault();
        input.current.focus();
      }
    }
    document.addEventListener('keydown', focusSearch);
    return () => document.removeEventListener('keydown', focusSearch);
  }, []);

  function submit(e) {
    e.preventDefault();
    navigate('/catalog?q=' + encodeURIComponent(query.trim()));
    setQuery('');
    input.current.blur();
  }

  return (
    <header className="top">
      <div className="shell top-inner">
        <Link className="brand" to="/"><img src="./mark.svg" alt="" />КиноМан</Link>
        <nav aria-label="Разделы">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/favorites">Избранное{favorites.length > 0 && <b>{favorites.length}</b>}</NavLink>
          <NavLink to="/collections">Подборки</NavLink>
        </nav>
        <form className="quick" onSubmit={submit} role="search">
          <button type="submit" aria-label="Искать в каталоге"><Search size={20} /></button>
          <input ref={input} type="search" aria-label="Поиск фильма по названию" placeholder="Поиск фильмов" value={query} onChange={e => setQuery(e.target.value)} />
          {!query && <kbd>/</kbd>}
        </form>
        <NavLink to="/profile" className="avatar" aria-label="Профиль" title={profile.name || 'Профиль'}>
          {profile.name ? profile.name[0].toUpperCase() : <UserRound size={21} />}
        </NavLink>
        <Link className="quick-mobile" to="/catalog" state={{ focusSearch: pathname !== '/catalog' }} aria-label="Поиск фильмов">
          <Search size={23} />
        </Link>
      </div>
    </header>
  );
}
