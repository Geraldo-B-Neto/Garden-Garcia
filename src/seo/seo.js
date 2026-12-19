import { siteInfo, mapsUrl } from '../data/siteInfo';

/**
 * SEO por página: título, descrição, canonical, Open Graph, Twitter e dados estruturados (JSON-LD).
 * A mesma função alimenta a pré-renderização (HTML estático) e o navegador (troca de página),
 * então o que o Google lê no HTML é igual ao que o usuário vê.
 *
 * Domínio: VITE_SITE_URL (ex.: https://www.gardengarcia.com.br). Padrão: endereço da Vercel.
 */

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://garden-garcia.vercel.app').replace(/\/$/, '');
const DEFAULT_IMAGE = '/og-image.jpg';
const LOCATION = `${siteInfo.city}/${siteInfo.state}`;
const BUSINESS_ID = `${SITE_URL}/#empresa`;

export const absoluteUrl = (path) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`);

const clip = (text, max = 158) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
};

const MONTHS = {
  JANEIRO: '01', FEVEREIRO: '02', MARÇO: '03', MARCO: '03', ABRIL: '04', MAIO: '05', JUNHO: '06',
  JULHO: '07', AGOSTO: '08', SETEMBRO: '09', OUTUBRO: '10', NOVEMBRO: '11', DEZEMBRO: '12',
};

// "30 NOVEMBRO, 2026" ou "DEZEMBRO, 2026" -> "2026-11-30" / "2026-12-01"
function toIsoDate(text) {
  const m = String(text || '').toUpperCase().match(/(?:(\d{1,2})\s+)?([A-ZÇ]+),?\s+(\d{4})/);
  if (!m || !MONTHS[m[2]]) return undefined;
  return `${m[3]}-${MONTHS[m[2]]}-${String(m[1] || 1).padStart(2, '0')}`;
}

// ---------- Dados estruturados ----------

export function businessSchema(content) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: siteInfo.name,
    slogan: siteInfo.slogan,
    description: `Paisagismo, jardinagem, limpeza de lotes e quintais e loja de mudas, flores e produtos para jardim em ${LOCATION}.`,
    url: `${SITE_URL}/`,
    image: absoluteUrl(DEFAULT_IMAGE),
    logo: absoluteUrl('/favicon.svg'),
    telephone: `+${siteInfo.whatsappNumber}`,
    foundingDate: String(siteInfo.foundedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteInfo.address.street,
      addressLocality: siteInfo.city,
      addressRegion: siteInfo.state,
      postalCode: siteInfo.address.zip,
      addressCountry: 'BR',
    },
    hasMap: mapsUrl,
    areaServed: { '@type': 'City', name: siteInfo.city },
    sameAs: [siteInfo.instagramUrl, siteInfo.threadsUrl].filter(Boolean),
    makesOffer: content.services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/servico/${s.slug}` },
    })),
  };
}

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});

const faqSchema = (faq) =>
  faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

// ---------- SEO por rota ----------

export function getSeo(route, content) {
  const base = { type: 'website', image: DEFAULT_IMAGE, noindex: false };

  switch (route.name) {
    case 'home':
      return {
        ...base,
        path: '/',
        title: `${siteInfo.name} · Paisagismo e Jardinagem em ${LOCATION}`,
        description: `Paisagismo, plantio, manutenção de jardins, limpeza de lotes e quintais e loja de mudas e flores em ${LOCATION}. Peça seu orçamento pelo WhatsApp.`,
        jsonLd: [
          businessSchema(content),
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: siteInfo.name,
            url: `${SITE_URL}/`,
            inLanguage: 'pt-BR',
            publisher: { '@id': BUSINESS_ID },
          },
          faqSchema(content.faq),
        ].filter(Boolean),
      };

    case 'servico': {
      const service = content.services.find((s) => s.slug === route.slug);
      const path = `/servico/${service.slug}`;
      return {
        ...base,
        path,
        title: `${service.title} em ${LOCATION} · ${siteInfo.name}`,
        description: clip(`${service.summary} ${service.tagline}`),
        image: service.image || DEFAULT_IMAGE,
        imageAlt: service.imageAlt,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            serviceType: service.shortTitle,
            description: service.summary,
            url: absoluteUrl(path),
            image: service.image ? absoluteUrl(service.image) : undefined,
            provider: { '@id': BUSINESS_ID, '@type': 'LocalBusiness', name: siteInfo.name },
            areaServed: { '@type': 'City', name: siteInfo.city },
          },
          breadcrumb([
            ['Início', '/'],
            ['Serviços', '/#servicos'],
            [service.shortTitle, path],
          ]),
          faqSchema(service.faq),
        ].filter(Boolean),
      };
    }

    case 'catalogo': {
      const category = content.catalogCategories.find((c) => c.id === route.category);
      const items = category ? content.catalogItems.filter((i) => i.category === category.id) : content.catalogItems;
      const path = category ? `/catalogo/${category.id}` : '/catalogo';
      const label = category ? category.label : 'Plantas, mudas e flores';
      const names = items.slice(0, 5).map((i) => i.name.toLowerCase()).join(', ');
      return {
        ...base,
        path,
        title: `${label} em ${LOCATION} · Catálogo ${siteInfo.name}`,
        description: clip(
          `Catálogo da loja ${siteInfo.name} em ${LOCATION}: ${names} e mais. Monte sua lista e consulte disponibilidade pelo WhatsApp.`
        ),
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${label} · Catálogo ${siteInfo.name}`,
            url: absoluteUrl(path),
            isPartOf: { '@type': 'WebSite', url: `${SITE_URL}/` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: items.length,
              itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name })),
            },
          },
          breadcrumb([
            ['Início', '/'],
            ['Catálogo', '/catalogo'],
            ...(category ? [[category.label, path]] : []),
          ]),
        ],
      };
    }

    case 'artigo': {
      const post = content.posts.find((p) => p.id === route.id);
      const path = `/artigo/${post.id}`;
      const image = post.heroImage?.image || DEFAULT_IMAGE;
      return {
        ...base,
        type: 'article',
        path,
        title: `${post.title} · ${siteInfo.name}`,
        description: clip(post.subtitle),
        image,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.subtitle,
            image: absoluteUrl(image),
            datePublished: toIsoDate(post.date),
            inLanguage: 'pt-BR',
            mainEntityOfPage: absoluteUrl(path),
            author: { '@type': 'Organization', name: siteInfo.name, url: `${SITE_URL}/` },
            publisher: { '@id': BUSINESS_ID, '@type': 'Organization', name: siteInfo.name },
          },
          breadcrumb([
            ['Início', '/'],
            ['Dicas', '/#diario'],
            [post.title, path],
          ]),
        ],
      };
    }

    case 'contato':
      return {
        ...base,
        path: '/contato',
        title: `Contato e orçamento · ${siteInfo.name} · ${LOCATION}`,
        description: `Fale com a ${siteInfo.name} pelo WhatsApp ${siteInfo.whatsappDisplay} ou visite a loja na ${siteInfo.address.street}, ${siteInfo.address.district}, ${LOCATION}.`,
        jsonLd: [breadcrumb([['Início', '/'], ['Contato', '/contato']])],
      };

    default:
      return {
        ...base,
        path: null,
        noindex: true,
        title: `Página não encontrada · ${siteInfo.name}`,
        description: 'A página que você procurou não existe ou mudou de endereço.',
        jsonLd: [],
      };
  }
}

// ---------- Saída: HTML (pré-renderização) ----------

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const jsonForScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

function metaList(seo) {
  const url = seo.path ? absoluteUrl(seo.path) : null;
  const image = absoluteUrl(seo.image);
  return [
    ['name', 'description', seo.description],
    ['name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    ['property', 'og:type', seo.type],
    ['property', 'og:site_name', siteInfo.name],
    ['property', 'og:locale', 'pt_BR'],
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['property', 'og:url', url],
    ['property', 'og:image', image],
    ['property', 'og:image:alt', seo.imageAlt || seo.title],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', seo.title],
    ['name', 'twitter:description', seo.description],
    ['name', 'twitter:image', image],
  ].filter(([, , value]) => value);
}

export function renderSeoTags(seo) {
  const tags = [`<title>${escapeHtml(seo.title)}</title>`];
  metaList(seo).forEach(([attr, key, value]) => {
    tags.push(`<meta ${attr}="${key}" content="${escapeHtml(value)}" data-seo />`);
  });
  if (seo.path) tags.push(`<link rel="canonical" href="${escapeHtml(absoluteUrl(seo.path))}" data-seo />`);
  seo.jsonLd.forEach((data) => {
    tags.push(`<script type="application/ld+json" data-seo>${jsonForScript(data)}</script>`);
  });
  return tags.join('\n    ');
}

// ---------- Saída: navegador (troca de página sem recarregar) ----------

export function applySeo(seo) {
  document.title = seo.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());

  const frag = document.createDocumentFragment();
  metaList(seo).forEach(([attr, key, value]) => {
    const meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    meta.setAttribute('content', value);
    meta.setAttribute('data-seo', '');
    frag.appendChild(meta);
  });
  if (seo.path) {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = absoluteUrl(seo.path);
    link.setAttribute('data-seo', '');
    frag.appendChild(link);
  }
  seo.jsonLd.forEach((data) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    script.setAttribute('data-seo', '');
    frag.appendChild(script);
  });
  document.head.appendChild(frag);
}
