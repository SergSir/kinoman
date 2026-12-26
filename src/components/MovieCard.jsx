import { Link } from 'react-router';
import { Heart, Star } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { posterUrl, runtime } from '../lib/model';

export function Rating({ movie }) {
  const hint = movie.studio ? 'Доля положительных рецензий RT по данным API, в пересчёте на 10' : 'Оценка каталога';
  return (
    <span className="rating" title={hint}>
      <Star size={16} fill="currentColor" />{movie.rating.toFixed(1)}
    </span>
  );
}

export function FavoriteButton({ movie, compact = false }) {
  const { favorites, toggleFavorite } = useCinema();
  const saved = favorites.includes(movie.id);
  const title = saved ? 'Убрать из избранного' : 'В избранное';
  return (
    <button type="button" className={compact ? 'fav icon' : 'fav btn ghost'}
      aria-pressed={saved} title={title} aria-label={title + ' · ' + movie.title}
      onClick={() => toggleFavorite(movie.id)}>
      <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
      {!compact && (saved ? 'В избранном' : title)}
    </button>
  );
}

export default function MovieCard({ movie, list = false }) {
  return (
    <article className="movie-card">
      <Link to={'/movie/' + movie.id} state={{ fromApp: true }} aria-label={movie.title}>
        <div className="cover">
          <img src={posterUrl(movie)} alt="" loading="lazy" />
          <Rating movie={movie} />
        </div>
        <div className="caption">
          <h3>{movie.title}</h3>
          <p>{movie.year} · {movie.genre.split(',')[0]}{list && ' · ' + runtime(movie.minutes)}</p>
          {list && <p className="synopsis">{movie.description}</p>}
        </div>
      </Link>
      <FavoriteButton movie={movie} compact />
    </article>
  );
}
