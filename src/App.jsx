import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router';
import { useCinema } from './CinemaContext';
import Header from './components/Header';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Favorites from './pages/Favorites';
import Collections from './pages/Collections';
import Profile from './pages/Profile';
import MoviePage from './pages/MoviePage';
import './App.css';

export default function App() {
  const { pathname } = useLocation();
  const { storageError } = useCinema();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <Header />
      <main className="shell">
        {storageError && <p role="alert">Браузер заблокировал сохранение. Изменения доступны только в этой вкладке.</p>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/movie/:id" element={<MoviePage />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<div className="empty"><h1>Страница не найдена</h1><Link to="/">На главную</Link></div>} />
        </Routes>
      </main>
      <footer className="shell">
        <span>КиноМан</span>
        <span>Данные и постеры · <a href="https://ghibliapi.vercel.app/" target="_blank" rel="noreferrer">Studio Ghibli API</a> · <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">TMDB</a></span>
      </footer>
    </>
  );
}
