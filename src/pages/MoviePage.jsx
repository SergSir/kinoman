import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { ChevronLeft, ListPlus } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { FavoriteButton, Rating } from '../components/MovieCard';
import FilmRow from '../components/FilmRow';
import { posterUrl, runtime } from '../lib/model';

export default function MoviePage() {
  const { id } = useParams();
  const { library, status } = useCinema();
  const navigate = useNavigate();
  const { state } = useLocation();
  const movie = library.find(item => String(item.id) === id);
  if (!movie && status === 'loading') return <p role="status">Загрузка фильма…</p>;
  if (!movie) return <div className="empty"><h1>Фильм не найден</h1><Link to="/catalog">Открыть каталог</Link></div>;

  const genre = movie.genre.split(',')[0].toLowerCase();
  const related = library.filter(m => m.id !== movie.id && m.genre.toLowerCase().includes(genre));
  return (
    <section className="details">
      <button className="back" onClick={() => state?.fromApp ? navigate(-1) : navigate('/catalog')}><ChevronLeft size={18} /> Назад</button>
      <div className="detail-grid">
        <img src={posterUrl(movie)} alt={'Постер «' + movie.title + '»'} />
        <div>
          <h1>{movie.title}</h1>
          <p className="muted">{movie.original}</p>
          <div className="meta"><Rating movie={movie} /><span>{movie.year}</span><span>{runtime(movie.minutes)}</span></div>
          <p>{movie.description}</p>
          <dl>
            <dt>Режиссёр</dt><dd>{movie.director}</dd>
            <dt>Жанры</dt><dd>{movie.genre}</dd>
            <dt>Оценка</dt><dd>{movie.studio ? 'RT · ' + Math.round(movie.rating * 10) + '% положительных рецензий, по данным Studio Ghibli API' : 'КиноМан · оценка каталога из 10'}</dd>
          </dl>
          <div className="actions">
            <FavoriteButton movie={movie} />
            <Link to={'/collections?add=' + id} className="btn primary"><ListPlus size={20} />В подборку</Link>
          </div>
        </div>
      </div>
      {related.length > 0 && <FilmRow title="Похожие фильмы" items={related} to={'/catalog?genre=' + genre} />}
    </section>
  );
}
