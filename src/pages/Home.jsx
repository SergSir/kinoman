import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { FavoriteButton, Rating } from '../components/MovieCard';
import FilmRow from '../components/FilmRow';
import ApiStatus from '../components/ApiStatus';
import { runtime } from '../lib/model';
import { movies } from '../data/movies';

const slides = movies.filter(movie => movie.hero);
const picks = [4, 7, 8, 2, 11, 9, 5, 6, 12, 3, 10, 1].map(id => movies.find(f => f.id === id));

function Spotlight() {
  const [index, setIndex] = useState(0);
  const movie = slides[index];

  function move(direction) {
    setIndex(i => (i + direction + slides.length) % slides.length);
  }

  return (
    <section className="hero" aria-label="Фильмы недели" aria-roledescription="Карусель">
      <img className={'hero-image ' + movie.hero} key={movie.id} src={'./hero/' + movie.hero + '.jpg'} alt="" fetchPriority="high" />
      <div className="hero-copy" aria-live="polite">
        <p className="eyebrow"><span />Фильм недели</p>
        <h1>{movie.title}</h1>
        <div className="meta"><Rating movie={movie} /><span>{movie.year}</span><span>{runtime(movie.minutes)}</span><span>{movie.genre.split(',')[0]}</span></div>
        <p className="summary">{movie.description}</p>
        <div className="actions">
          <Link className="btn primary" to={'/movie/' + movie.id} state={{ fromApp: true }}>Подробнее</Link>
          <FavoriteButton movie={movie} />
        </div>
      </div>
      <div className="dots">
        {slides.map((slide, i) => <button key={slide.id} type="button" aria-label={'Показать фильм «' + slide.title + '»'} aria-pressed={index === i} onClick={() => setIndex(i)} />)}
      </div>
      <div className="slide-controls">
        <button type="button" className="icon" aria-label="Предыдущий фильм" onClick={() => move(-1)}><ChevronLeft /></button>
        <button type="button" className="icon" aria-label="Следующий фильм" onClick={() => move(1)}><ChevronRight /></button>
      </div>
    </section>
  );
}

export default function Home() {
  const { remote, catalog, profile } = useCinema();
  const suggestions = profile.genre && catalog.filter(movie => movie.genre.toLowerCase().split(', ').includes(profile.genre));

  return (
    <>
      <Spotlight />
      <FilmRow title="Выбор редакции" items={picks} to="/catalog?source=main" />
      {suggestions.length > 0 && <FilmRow title={'Для вас · ' + profile.genre} items={suggestions} to={'/catalog?genre=' + profile.genre} />}
      <ApiStatus />
      {remote.length > 0 && <FilmRow title="Мир Studio Ghibli" items={remote} to="/catalog?source=studio" />}
    </>
  );
}
