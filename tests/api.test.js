import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fetchFilms, normalizeFilms, API_URL } from '../src/lib/api.js';
import { selectMovies, posterUrl, runtime, filmCount } from '../src/lib/model.js';
import { movies } from '../src/data/movies.js';
import backup from '../src/data/backup.json' with { type: 'json' };

const all = [...movies, ...normalizeFilms(backup)];

test('HTTP 200: запрос по адресу API и преобразование полей', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async () => Response.json([backup[2]]));
  const [movie] = await fetchFilms();
  assert.equal(mock.mock.calls[0].arguments[0], API_URL);
  assert.equal(movie.title, 'Мой сосед Тоторо');
  assert.equal(movie.year, 1988);
  assert.equal(movie.minutes, 86);
  assert.equal(movie.rating, 9.3);
});

test('Пустой массив остаётся пустым', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json([]));
  assert.deepEqual(await fetchFilms(), []);
});

test('HTTP 503 приводит к ошибке', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, {status:503}));
  await assert.rejects(fetchFilms(), /503/);
});

test('Ошибка сети не подменяется пустым ответом', async t => {
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('offline'); });
  await assert.rejects(fetchFilms(), /offline/);
});

test('Отмена запроса через AbortController', async t => {
  t.mock.method(globalThis, 'fetch', async (_, { signal }) => signal.throwIfAborted());
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(fetchFilms(controller.signal), { name: 'AbortError' });
});

test('Неверные данные вызывают ошибку обработки', () => {
  assert.throws(() => normalizeFilms({}));
  assert.throws(() => normalizeFilms([{title:'Пример'}]));
});

test('Для каждого фильма есть обложка, все ID уникальны', () => {
  assert.equal(all.length, 34);
  assert.equal(new Set(all.map(m => m.id)).size, all.length);
  for (const movie of all) {
    assert.ok(existsSync('public/' + posterUrl(movie)), movie.title);
    if (movie.hero) assert.ok(existsSync('public/hero/' + movie.hero + '.jpg'));
  }
});

test('Совместная фильтрация по источнику, году, жанру и длительности', () => {
  const result = selectMovies(all, { source:'studio', year:'1988', duration:'90', genre:'фэнтези' });
  assert.deepEqual(result.map(m => m.title), ['Мой сосед Тоторо']);
  assert.equal(selectMovies(all, {source:'main'}).length, 12);
});

test('Поиск по английскому названию и сортировка по времени', () => {
  assert.equal(selectMovies(all, {search:'Spirited Away'})[0].title, 'Унесённые призраками');
  const short = selectMovies(all, {sort:'short'});
  assert.ok(short.every((m,i) => !i || m.minutes >= short[i-1].minutes));
});

test('Время и склонение количества фильмов', () => {
  assert.equal(runtime(120), '2 ч');
  assert.equal(runtime(84), '1 ч 24 мин');
  assert.equal(filmCount(21), '21 фильм');
  assert.equal(filmCount(22), '22 фильма');
  assert.equal(filmCount(12), '12 фильмов');
});
