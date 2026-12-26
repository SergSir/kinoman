import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

export default function FilmRow({ title, items, to }) {
  const row = useRef(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const strip = row.current;
    function update() {
      setStart(strip.scrollLeft < 2);
      setEnd(strip.scrollWidth - strip.clientWidth - strip.scrollLeft < 2);
    }
    const observer = new ResizeObserver(update);
    observer.observe(strip);
    strip.addEventListener('scroll', update);
    update();
    return () => {
      observer.disconnect();
      strip.removeEventListener('scroll', update);
    };
  }, [items.length]);

  function scroll(direction) {
    const strip = row.current;
    const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    strip.scrollBy({ left: direction * Math.floor((strip.clientWidth + 24) / step) * step });
  }

  return (
    <section className="film-row" aria-label={title}>
      <div className="between">
        <h2>{title}</h2>
        <div className="row-actions">
          <Link to={to}>Все фильмы</Link>
          {!(start && end) && <>
            <button type="button" className="icon" disabled={start} onClick={() => scroll(-1)} aria-label={'Назад · ' + title}><ChevronLeft /></button>
            <button type="button" className="icon" disabled={end} onClick={() => scroll(1)} aria-label={'Дальше · ' + title}><ChevronRight /></button>
          </>}
        </div>
      </div>
      <div className="strip" ref={row}>
        {items.map(movie => <MovieCard key={movie.id} movie={movie} />)}
      </div>
    </section>
  );
}
