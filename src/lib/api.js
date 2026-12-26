import { translations, directors } from '../data/translations.js';

export const API_URL = 'https://ghibliapi.vercel.app/films';

// Приводим два источника к единому формату для MovieCard.
export function normalizeFilms(data) {
  if (!Array.isArray(data)) throw new Error('В ответе нет списка фильмов');
  return data.map(film => {
    if (!film?.id || !film.title || !Number(film.release_date) || !Number(film.running_time)) {
      throw new Error('Не хватает данных о фильме');
    }
    const key = film.id.slice(0, 8);
    const [title, genre, description] = translations[key] || [film.title, '', film.description];
    return {
      id: film.id, title, original: film.title, description,
      director: directors[film.director] || film.director,
      genre: genre ? 'Анимация, ' + genre : 'Анимация',
      year: Number(film.release_date), minutes: Number(film.running_time),
      rating: Number(film.rt_score) / 10,
      poster: translations[key] ? key : null, image: film.image, studio: true
    };
  });
}

export async function fetchFilms(signal) {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) throw new Error('Ошибка HTTP ' + response.status);
  const films = await response.json();
  return normalizeFilms(films);
}
