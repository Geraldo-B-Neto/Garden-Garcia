import { useSyncExternalStore } from 'react';

/**
 * Roteador mínimo baseado no History API (URLs reais, boas para SEO).
 * - No navegador lê window.location.
 * - Na pré-renderização (build) usa a URL definida com setServerUrl().
 */

const listeners = new Set();
let serverUrl = '/';

export function setServerUrl(url) {
  serverUrl = url;
}

// Remove a barra final (exceto na raiz) para que /catalogo/ e /catalogo sejam a mesma página
export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

const getSnapshot = () => window.location.pathname + window.location.hash;
const getServerSnapshot = () => serverUrl;

export function useLocation() {
  const href = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hashIndex = href.indexOf('#');
  const pathname = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : href.slice(hashIndex);
  return { path: normalizePath(pathname), hash };
}

export function navigate(to, { replace = false } = {}) {
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to);
  notify();
}

export function scrollToHash(hash, behavior = 'smooth') {
  const id = decodeURIComponent(hash.replace('#', ''));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior });
  return true;
}

/**
 * Intercepta cliques em links internos (<a href="/...">) para navegar sem recarregar a página.
 * Links externos, com target="_blank", download ou teclas modificadoras seguem o comportamento normal.
 */
export function interceptLinkClicks() {
  const onClick = (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const anchor = event.target.closest('a[href]');
    if (!anchor || anchor.hasAttribute('download')) return;
    if (anchor.target && anchor.target !== '_self') return;

    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    const samePage = normalizePath(url.pathname) === normalizePath(window.location.pathname);

    if (samePage && url.hash) {
      // Âncora na mesma página: atualiza a URL e rola até a seção
      if (url.hash !== window.location.hash) navigate(url.pathname + url.hash);
      scrollToHash(url.hash);
      return;
    }

    if (samePage && !url.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash) navigate(url.pathname);
      return;
    }

    navigate(url.pathname + url.hash);
  };

  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
