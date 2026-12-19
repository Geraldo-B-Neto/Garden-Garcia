import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { ContentProvider } from './content/ContentContext';
import { localContent } from './content/localContent';
import { mergeContent } from './content/merge';
import { normalizePath, setServerUrl } from './router';
import './styles/globals.css';

// Links antigos com # (ex.: /#/servico/plantio) passam para o endereço novo (/servico/plantio)
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1));
}

// Na hidratação o React lê o "snapshot de servidor" do roteador: tem que ser a URL atual
setServerUrl(window.location.pathname + window.location.hash);

// Conteúdo do CMS que entrou no HTML durante o build (se houver), para hidratar sem diferenças
const initialContent = mergeContent(localContent, window.__REMOTE_CONTENT__);

const app = (
  <React.StrictMode>
    <ContentProvider initialContent={initialContent}>
      <App />
    </ContentProvider>
  </React.StrictMode>
);

const rootEl = document.getElementById('root');
const prerenderedPath = rootEl.dataset.path;

// Hidrata o HTML pré-renderizado quando ele é desta mesma página; senão, renderiza do zero
if (rootEl.firstElementChild && prerenderedPath === normalizePath(window.location.pathname)) {
  hydrateRoot(rootEl, app);
} else {
  rootEl.textContent = '';
  createRoot(rootEl).render(app);
}
