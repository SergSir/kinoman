export function selectMovies(movies, { search = '', genre = '', sort = 'default', year = '', duration = '', source = '' } = {}) {
  const query = search.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е');
  const result = movies.filter(movie =>
    [movie.title, movie.original].join(' ').toLocaleLowerCase('ru').replaceAll('ё', 'е').includes(query) &&
    (!source || (source === 'studio' ? movie.studio : !movie.studio)) &&
    (!year || movie.year === Number(year)) &&
    (!duration || movie.minutes <= Number(duration)) &&
    (!genre || movie.genre.split(',').map(g => g.trim().toLocaleLowerCase('ru')).includes(genre))
  );
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  if (sort === 'year') result.sort((a, b) => b.year - a.year);
  if (sort === 'short') result.sort((a, b) => a.minutes - b.minutes);
  if (sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return result;
}
export function getGenres(movies) {
  return [...new Set(movies.flatMap(movie => movie.genre.split(',').map(g => g.trim().toLocaleLowerCase('ru'))))].sort((a,b) => a.localeCompare(b,'ru'));
}
export function toggleId(ids, id) { return ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]; }
export function validateCollection(form, existing, editingId = null) {
  const name = form.name.trim();
  if (name.length < 2) return 'Введите название длиной не менее 2 символов.';
  if (name.length > 60) return 'Название не должно превышать 60 символов.';
  if (form.description.trim().length > 240) return 'Описание не должно превышать 240 символов.';
  if (existing.some(item => item.id !== editingId && item.name.toLocaleLowerCase('ru') === name.toLocaleLowerCase('ru'))) return 'Подборка с таким названием уже существует.';
  if (!form.movieIds.length) return 'Выберите хотя бы один фильм.';
  return '';
}
export function saveCollection(items, form, id) {
  const record = { id, name: form.name.trim(), description: form.description.trim(), movieIds: [...new Set(form.movieIds)] };
  return items.some(item => item.id === id) ? items.map(item => item.id === id ? record : item) : [...items, record];
}
export function removeCollection(items, id) { return items.filter(item => item.id !== id); }
export function validateProfile(form) {
  if (form.name.trim().length < 2 || form.name.trim().length > 40) return 'Имя должно содержать от 2 до 40 символов.';
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Укажите корректный адрес электронной почты.';
  return '';
}

export function runtime(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && hours + ' ч', rest && rest + ' мин'].filter(Boolean).join(' ');
}

export function filmCount(n) {
  if (n % 100 >= 11 && n % 100 <= 14) return n + ' фильмов';
  if (n % 10 === 1) return n + ' фильм';
  if ([2, 3, 4].includes(n % 10)) return n + ' фильма';
  return n + ' фильмов';
}

export function posterUrl(movie) {
  return movie.poster ? './covers/' + movie.poster + '.jpg' : movie.image;
}
