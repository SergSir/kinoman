import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import MovieList from '../components/MovieList';

export default function Favorites() {
  const { library, favorites } = useCinema();
  const items = favorites.map(id => library.find(m => m.id === id)).filter(Boolean);
  return (
    <section className="page">
      <h1>Избранное</h1>
      {items.length > 0 ? <MovieList items={items} /> : (
        <div className="empty">
          <Heart /><h2>Сохраните первый фильм</h2>
          <p>Нажмите на сердечко на постере, и фильм появится здесь.</p>
          <Link to="/catalog" className="btn primary">Открыть каталог</Link>
        </div>
      )}
    </section>
  );
}
