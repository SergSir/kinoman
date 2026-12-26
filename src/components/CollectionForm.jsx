import { useState } from 'react';
import { useCinema } from '../CinemaContext';
import { validateCollection, saveCollection, toggleId, posterUrl, selectMovies } from '../lib/model';
import Modal from './Modal';

export default function CollectionForm({ initial, close, onSaved }) {
  const { collections, setCollections, library } = useCinema();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const visible = selectMovies(library, { search: query });

  function change(field, value) {
    setForm({ ...form, [field]: value });
    setError('');
  }

  function submit(e) {
    e.preventDefault();
    const message = validateCollection(form, collections, initial.id);
    if (message) {
      setError(message);
      return;
    }
    const id = initial.id || crypto.randomUUID();
    setCollections(previous => saveCollection(previous, form, id));
    onSaved(initial.id ? 'Изменения сохранены' : 'Подборка создана');
  }

  return (
    <Modal title={initial.id ? 'Редактировать подборку' : 'Новая подборка'} close={close}>
      <form className="fields" onSubmit={submit} noValidate>
        <label>Название
          <input required minLength={2} maxLength={60} placeholder="Кино на выходные" value={form.name} onChange={e => change('name', e.target.value)} />
        </label>
        <label>Описание
          <textarea maxLength={240} placeholder="Необязательно" rows={2} value={form.description} onChange={e => change('description', e.target.value)} />
        </label>
        <label>Фильмы · Выбрано {form.movieIds.length}
          <input type="search" placeholder="Поиск фильма" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
        <div className="options">
          {visible.map(movie => (
            <label key={movie.id}>
              <img src={posterUrl(movie)} alt="" loading="lazy" />
              <span>{movie.title} <small>{movie.year}</small></span>
              <input type="checkbox" checked={form.movieIds.includes(movie.id)}
                onChange={() => change('movieIds', toggleId(form.movieIds, movie.id))} />
            </label>
          ))}
          {!visible.length && <p>Совпадений нет. Измените запрос.</p>}
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button type="submit" className="btn primary">{initial.id ? 'Сохранить' : 'Создать'}</button>
          <button type="button" className="btn ghost" onClick={close}>Отмена</button>
        </div>
      </form>
    </Modal>
  );
}
