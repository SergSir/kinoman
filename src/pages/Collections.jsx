import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Check, FolderPlus, Pencil, Plus, Trash2 } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { posterUrl, filmCount, saveCollection, removeCollection } from '../lib/model';
import Modal from '../components/Modal';
import CollectionForm from '../components/CollectionForm';

export default function Collections() {
  const { library, collections, setCollections } = useCinema();
  const [params, setParams] = useSearchParams();
  const target = library.find(movie => String(movie.id) === params.get('add'));
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState('');

  function startCreate() {
    setEditing({ name: '', description: '', movieIds: target ? [target.id] : [] });
  }

  function finish(message) {
    setEditing(null);
    setDeleting(null);
    setNotice(message);
    setParams({}, { replace: true });
  }

  function addTo(item) {
    const updated = { ...item, movieIds: [...item.movieIds, target.id] };
    setCollections(previous => saveCollection(previous, updated, item.id));
    finish('Фильм добавлен в подборку «' + item.name + '»');
  }

  function confirmDelete() {
    setCollections(previous => removeCollection(previous, deleting.id));
    finish('Подборка удалена');
  }

  return (
    <section className="page">
      <div className="between page-title">
        <h1>Мои подборки</h1>
        <button className="btn primary" onClick={startCreate}><Plus size={19} />Создать подборку</button>
      </div>
      {target && <div className="panel chooser">
        <div className="between">
          <h2>Куда добавить «{target.title}»?</h2>
          <button className="btn ghost" onClick={() => finish('')}>Отмена</button>
        </div>
        {collections.map(item => (
          <button className="add-option" key={item.id} disabled={item.movieIds.includes(target.id)} onClick={() => addTo(item)}>
            {item.name}{item.movieIds.includes(target.id) ? <span><Check size={18} /> Уже добавлен</span> : <Plus />}
          </button>
        ))}
        <button className="add-option" onClick={startCreate}>В новую подборку <FolderPlus /></button>
      </div>}
      {notice && <p className="notice" role="status">{notice}</p>}
      {!collections.length && !target && (
        <div className="empty">
          <FolderPlus /><h2>Соберите фильмы для вечера</h2>
          <p>Придумайте название и выберите хотя бы один фильм.</p>
        </div>
      )}
      <div className="collection-grid">
        {collections.map(item => {
          const items = item.movieIds.map(id => library.find(m => m.id === id)).filter(Boolean);
          return (
            <article key={item.id} className="panel collection">
              <div className="thumbnails">
                {items.slice(0, 4).map(movie => <Link key={movie.id} to={'/movie/' + movie.id} state={{ fromApp: true }}>
                  <img src={posterUrl(movie)} alt={movie.title} />
                </Link>)}
              </div>
              <h2>{item.name}</h2>
              {item.description && <p>{item.description}</p>}
              <details>
                <summary>{filmCount(items.length)}</summary>
                {items.map(movie => <Link key={movie.id} to={'/movie/' + movie.id} state={{ fromApp: true }}>{movie.title} · {movie.year}</Link>)}
              </details>
              <div className="actions">
                <button className="btn ghost" onClick={() => setEditing(item)}><Pencil size={17} />Редактировать</button>
                <button className="icon trash" aria-label={'Удалить подборку «' + item.name + '»'} title="Удалить подборку" onClick={() => setDeleting(item)}><Trash2 size={19} /></button>
              </div>
            </article>
          );
        })}
      </div>
      {editing && <CollectionForm initial={editing} close={() => setEditing(null)} onSaved={finish} />}
      {deleting && <Modal title="Удалить подборку?" close={() => setDeleting(null)}>
        <p>Подборка «{deleting.name}» исчезнет. Фильмы останутся в каталоге и избранном.</p>
        <div className="actions">
          <button className="btn ghost" onClick={() => setDeleting(null)}>Отмена</button>
          <button className="btn primary" onClick={confirmDelete}>Удалить</button>
        </div>
      </Modal>}
    </section>
  );
}
