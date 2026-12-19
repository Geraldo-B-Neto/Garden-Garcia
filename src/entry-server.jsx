import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ContentProvider } from './content/ContentContext';
import { setServerUrl, normalizePath } from './router';
import { matchRoute, getAllPaths } from './routes';
import { getSeo, renderSeoTags, SITE_URL } from './seo/seo';

/**
 * Entrada usada só no build (scripts/prerender.mjs): gera o HTML de cada página.
 */
export function render(url, content) {
  setServerUrl(url);
  const html = renderToString(
    <ContentProvider initialContent={content}>
      <App />
    </ContentProvider>
  );
  const route = matchRoute(normalizePath(url), content);
  return { html, head: renderSeoTags(getSeo(route, content)) };
}

export { getAllPaths, SITE_URL };
export { localContent } from './content/localContent';
export { mergeContent } from './content/merge';
export { loadRemoteContent } from './content/sources';
