import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@valcriss/backoffice-ds-tokens/css';
import '@valcriss/backoffice-ds-ui/styles.css';
import './styles.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
);
