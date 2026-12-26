import { createContext, useContext } from 'react';
import { useFilms } from './lib/useFilms';
import { useLocalStorage } from './lib/useLocalStorage';
import { toggleId } from './lib/model';

const CinemaContext = createContext(null);

export function CinemaProvider({ children }) {
  const films = useFilms();
  const [favorites, setFavorites, favError] = useLocalStorage('kinoman.favorites.v1', []);
  const [collections, setCollections, listError] = useLocalStorage('kinoman.collections.v1', []);
  const [profile, setProfile, profileError] = useLocalStorage('kinoman.profile.v1', {
    name: '', email: '', genre: ''
  });

  function toggleFavorite(id) {
    setFavorites(previous => toggleId(previous, id));
  }

  const value = {
    ...films, favorites, toggleFavorite, collections, setCollections, profile, setProfile,
    storageError: favError || listError || profileError
  };

  return <CinemaContext.Provider value={value}>{children}</CinemaContext.Provider>;
}

export function useCinema() {
  return useContext(CinemaContext);
}
