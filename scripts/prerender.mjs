/**
 * Pré-renderização (SSG): depois do build, gera um HTML completo para cada página do site,
 * com título, descrição, canonical, Open Graph e dados estruturados próprios.
 * Também gera sitemap.xml, robots.txt e 404.html.
 *
 * Roda automaticamente em `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const ssr = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { render, getAllPaths, SITE_URL, localContent, mergeContent, loadRemoteContent } = ssr;

// Conteúdo do CMS (se configurado) entra no HTML; sem CMS, fica o conteúdo local
const remote = await loadRemoteContent({ timeoutMs: 20000 });
const content = mergeContent(localContent, remote);
console.log(remote ? '[prerender] Conteúdo do CMS carregado e mesclado ao local.' : '[prerender] Usando conteúdo local.');

const remoteScript = remote
  ? `<script>window.__REMOTE_CONTENT__=${JSON.stringify(remote).replace(/</g, '\\u003c')}</script>`
  : '';

function buildPage(url, dataPath) {
  const { html, head } = render(url, content);
  return template
    .replace('<!--app-head-->', `${head}\n    ${remoteScript}`)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-path="${dataPath}">${html}</div>`);
}

// /           -> dist/index.html
// /catalogo   -> dist/catalogo.html   (servido como /catalogo graças ao cleanUrls da Vercel)
const fileFor = (url) => (url === '/' ? 'index.html' : `${url.slice(1)}.html`);

const paths = getAllPaths(content);
for (const url of paths) {
  const file = path.join(distDir, fileFor(url));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buildPage(url, url));
}

// Página 404 (noindex). O navegador renderiza a 404 no endereço que o visitante digitou.
fs.writeFileSync(path.join(distDir, '404.html'), buildPage('/404', '__404__'));

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const priority = (url) => (url === '/' ? '1.0' : url.startsWith('/servico/') || url === '/catalogo' ? '0.8' : '0.6');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((url) => `  <url><loc>${SITE_URL}${url === '/' ? '/' : url}</loc><lastmod>${today}</lastmod><priority>${priority(url)}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`[prerender] ${paths.length} páginas + 404.html, sitemap.xml e robots.txt gerados em dist/.`);
