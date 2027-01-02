import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { completeStartup } from './lib/startup.js';
import './styles/base.css';
import './styles/layout.css';
import './styles/prose.css';
import './styles/pages.css';
import './styles/widgets.css';

function StartupReady() {
  useEffect(completeStartup, []);
  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <StartupReady />
  </StrictMode>
);
