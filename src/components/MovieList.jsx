import MovieCard from './MovieCard';

export default function MovieList({ items, list = false }) {
  return (
    <div className={list ? 'movie-list' : 'movie-grid'}>
      {items.map(movie => <MovieCard movie={movie} key={movie.id} list={list} />)}
    </div>
  );
}
