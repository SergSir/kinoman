import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import '@fontsource-variable/onest';
import './index.css';
import { CinemaProvider } from './CinemaContext';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <CinemaProvider><App /></CinemaProvider>
    </HashRouter>
  </StrictMode>
);
