import { useLocation, useSearchParams } from 'react-router';
import { LayoutGrid, List, Search, SearchX, RotateCcw } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { filmCount, getGenres, selectMovies } from '../lib/model';
import MovieList from '../components/MovieList';
import ApiStatus from '../components/ApiStatus';

export default function Catalog() {
  const { catalog, library, status } = useCinema();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const { q = '', genre = '', source = '', sort = '', duration = '', year = '', view } = Object.fromEntries(params);
  const items = selectMovies(catalog, { search: q, genre, sort, duration, year, source });
  const years = [...new Set(library.map(f => f.year))].sort((a, b) => b - a);
  const waiting = !items.length && status === 'loading' && source !== 'main';

  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  function reset() {
    setParams(view === 'list' ? { view } : {}, { replace: true });
  }

  return (
    <section className="page">
      <h1>Каталог фильмов</h1>
      <div className="filters">
        <label className="search-field">
          <Search size={20} />
          <input type="search" autoFocus={location.state?.focusSearch} value={q} aria-label="Название фильма" placeholder="Название фильма" onChange={e => change('q', e.target.value)} />
        </label>
        <select aria-label="Источник" value={source} onChange={e => change('source', e.target.value)}>
          <option value="">Все фильмы</option><option value="main">Основной каталог</option><option value="studio">Studio Ghibli</option>
        </select>
        <select aria-label="Жанр" value={genre} onChange={e => change('genre', e.target.value)}>
          <option value="">Все жанры</option>
          {getGenres(library).map(g => <option value={g} key={g}>{g[0].toUpperCase()+g.slice(1)}</option>)}
        </select>
        <select value={year} aria-label="Год выпуска" onChange={e => change('year', e.target.value)}>
          <option value="">Любой год</option>
          {years.map(y => <option key={y}>{y}</option>)}
        </select>
        <select aria-label="Длительность" value={duration} onChange={e => change('duration', e.target.value)}>
          <option value="">Длительность</option>
          {[90, 120, 150].map(n => <option value={n} key={n}>До {n} мин</option>)}
        </select>
        <button className="reset" onClick={reset}><RotateCcw size={17} /> Сбросить</button>
      </div>
      {source !== 'main' && <ApiStatus showSuccess />}
      <div className="between toolbar">
        <span role="status">{waiting ? 'Идёт поиск…' : filmCount(items.length)}</span>
        <div className="actions">
          <select aria-label="Сортировка" value={sort} onChange={e => change('sort', e.target.value)}>
            <option value="">По умолчанию</option><option value="rating">По оценке</option>
            <option value="year">Сначала новые</option><option value="short">Сначала короткие</option><option value="title">По названию</option>
          </select>
          <div className="view-toggle" role="group" aria-label="Вид каталога">
            <button aria-pressed={view !== 'list'} aria-label="Карточки" onClick={() => change('view', '')}><LayoutGrid /></button>
            <button aria-pressed={view === 'list'} aria-label="Список" onClick={() => change('view', 'list')}><List /></button>
          </div>
        </div>
      </div>
      {waiting ? <div className="skeleton" aria-busy="true" /> : items.length ? (
        <MovieList items={items} list={view === 'list'} />
      ) : (
        <div className="empty">
          <SearchX /><h2>Ничего не найдено</h2>
          <p>Попробуйте другое название или измените фильтры.</p>
          <button className="btn ghost" onClick={reset}>Сбросить фильтры</button>
        </div>
      )}
    </section>
  );
}
