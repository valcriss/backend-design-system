import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@backoffice-ds/tokens/css';
import '@backoffice-ds/ui/styles.css';
import './styles.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
);
