import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Global styles (imports colors.css internally)
import './styles/global.css';
import './styles/nav.css';
import './styles/hero.css';
import './styles/pricing.css';
import './styles/modelos.css';
import './styles/sections.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
