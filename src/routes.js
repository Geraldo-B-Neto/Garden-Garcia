/**
 * Rotas do site. Usadas pelo App (navegador) e pela pré-renderização (build),
 * para que as duas pontas gerem exatamente as mesmas páginas.
 */

export function matchRoute(path, content) {
  if (path === '/') return { name: 'home' };
  if (path === '/contato') return { name: 'contato' };
  if (path === '/catalogo') return { name: 'catalogo', category: '' };

  let m = path.match(/^\/catalogo\/([^/]+)$/);
  if (m) {
    const category = decodeURIComponent(m[1]);
    return content.catalogCategories.some((c) => c.id === category)
      ? { name: 'catalogo', category }
      : { name: 'notFound' };
  }

  m = path.match(/^\/servico\/([^/]+)$/);
  if (m) {
    const slug = decodeURIComponent(m[1]);
    return content.services.some((s) => s.slug === slug) ? { name: 'servico', slug } : { name: 'notFound' };
  }

  m = path.match(/^\/artigo\/([^/]+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    return content.posts.some((p) => p.id === id) ? { name: 'artigo', id } : { name: 'notFound' };
  }

  return { name: 'notFound' };
}

// Todas as páginas que devem existir como HTML estático e entrar no sitemap
export function getAllPaths(content) {
  return [
    '/',
    '/catalogo',
    ...content.catalogCategories.map((c) => `/catalogo/${c.id}`),
    ...content.services.map((s) => `/servico/${s.slug}`),
    ...content.posts.map((p) => `/artigo/${p.id}`),
    '/contato',
  ];
}
