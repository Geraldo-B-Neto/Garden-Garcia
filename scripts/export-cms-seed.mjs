/**
 * Exporta o conteúdo atual do site (src/data) para importar no CMS, sem perder nada:
 *   cms/seed/sanity.ndjson      ->  npx sanity dataset import cms/seed/sanity.ndjson production
 *   cms/seed/supabase-seed.sql  ->  rode no SQL Editor do Supabase (depois do schema.sql)
 *
 * Rode com: npm run cms:seed
 * As fotos apontam para o site publicado (VITE_SITE_URL); o Sanity baixa e guarda cada uma.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const ssrDir = path.join(root, 'dist-ssr');
const { localContent, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const outDir = path.join(root, 'cms', 'seed');
fs.mkdirSync(outDir, { recursive: true });

const abs = (src) => (!src ? null : /^https?:/.test(src) ? src : `${SITE_URL}${src}`);
const key = (i) => `k${i}`;

// ---------- Sanity (NDJSON) ----------
const image = (src, extra = {}) => (src ? { _type: 'image', _sanityAsset: `image@${abs(src)}`, ...extra } : undefined);
const docs = [];

localContent.services.forEach((s, i) => {
  docs.push({
    _id: `service-${s.slug}`,
    _type: 'service',
    title: s.title,
    slug: { _type: 'slug', current: s.slug },
    kind: s.kind,
    number: s.number,
    shortTitle: s.shortTitle,
    tagline: s.tagline,
    summary: s.summary,
    intro: s.intro,
    image: image(s.image),
    imageAlt: s.imageAlt,
    accent: s.accent,
    included: s.included,
    idealFor: s.idealFor,
    steps: s.steps?.map((st, j) => ({ _key: key(j), ...st })),
    gallery: s.gallery?.map((g, j) => image(g.src, { _key: key(j), alt: g.alt })),
    faq: s.faq?.map((f, j) => ({ _key: key(j), ...f })),
    products: s.products?.map((p, j) => ({
      _key: key(j),
      name: p.name,
      description: p.description,
      catalogCategory: p.catalogCategory,
      image: image(p.image),
    })),
    whatsappMessage: s.whatsappMessage,
    order: i,
    active: true,
  });
});

localContent.catalogCategories.forEach((c, i) => {
  docs.push({ _id: `catalogCategory-${c.id}`, _type: 'catalogCategory', label: c.label, slug: { _type: 'slug', current: c.id }, icon: c.icon, order: i, active: true });
});

localContent.catalogItems.forEach((item, i) => {
  docs.push({
    _id: `catalogItem-${item.id}`,
    _type: 'catalogItem',
    name: item.name,
    slug: { _type: 'slug', current: item.id },
    scientific: item.scientific,
    category: { _type: 'reference', _ref: `catalogCategory-${item.category}` },
    light: item.light || undefined,
    care: item.care || undefined,
    description: item.description,
    image: image(item.image),
    instagram: Boolean(item.instagram),
    order: i,
    active: true,
  });
});

localContent.faq.forEach((f, i) => {
  docs.push({ _id: `faqItem-${i + 1}`, _type: 'faqItem', q: f.q, a: f.a, order: i, active: true });
});

localContent.testimonials.forEach((t, i) => {
  docs.push({ _id: `testimonial-local-${i + 1}`, _type: 'testimonial', ...t, approved: true });
});

fs.writeFileSync(path.join(outDir, 'sanity.ndjson'), docs.map((d) => JSON.stringify(d)).join('\n') + '\n');

// ---------- Supabase (SQL) ----------
const q = (v) => (v === null || v === undefined ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const arr = (list) => (list?.length ? `array[${list.map(q).join(', ')}]::text[]` : 'null');
const json = (v) => (v?.length ? `${q(JSON.stringify(v))}::jsonb` : 'null');
const bool = (v) => (v ? 'true' : 'false');

const sql = ['-- Gerado por `npm run cms:seed`. Não apaga nada: ignora o que já existir.', 'begin;', ''];

localContent.services.forEach((s, i) => {
  sql.push(`insert into public.services (slug, kind, number, title, short_title, tagline, summary, intro, image_url, image_alt, accent, included, ideal_for, steps, gallery, faq, products, whatsapp_message, position)
values (${q(s.slug)}, ${q(s.kind)}, ${q(s.number)}, ${q(s.title)}, ${q(s.shortTitle)}, ${q(s.tagline)}, ${q(s.summary)}, ${arr(s.intro)}, ${q(abs(s.image))}, ${q(s.imageAlt)}, ${q(s.accent)}, ${arr(s.included)}, ${arr(s.idealFor)}, ${json(s.steps)}, ${json(s.gallery?.map((g) => ({ src: abs(g.src), alt: g.alt })))}, ${json(s.faq)}, ${json(s.products?.map((p) => ({ ...p, image: abs(p.image) })))}, ${q(s.whatsappMessage)}, ${i})
on conflict (slug) do nothing;`);
});
sql.push('');
localContent.catalogCategories.forEach((c, i) => {
  sql.push(`insert into public.catalog_categories (id, label, icon, position) values (${q(c.id)}, ${q(c.label)}, ${q(c.icon)}, ${i}) on conflict (id) do nothing;`);
});
sql.push('');
localContent.catalogItems.forEach((it, i) => {
  sql.push(`insert into public.catalog_items (id, name, scientific, category_id, light, care, description, image_url, instagram, position)
values (${q(it.id)}, ${q(it.name)}, ${q(it.scientific)}, ${q(it.category)}, ${q(it.light)}, ${q(it.care)}, ${q(it.description)}, ${q(abs(it.image))}, ${bool(it.instagram)}, ${i})
on conflict (id) do nothing;`);
});
sql.push('');
localContent.faq.forEach((f, i) => {
  sql.push(`insert into public.faq_items (question, answer, position) values (${q(f.q)}, ${q(f.a)}, ${i}) on conflict (question) do nothing;`);
});
localContent.testimonials.forEach((t) => {
  sql.push(`insert into public.testimonials (name, service, city, rating, text, approved) values (${q(t.name)}, ${q(t.service)}, ${q(t.city)}, ${t.rating}, ${q(t.text)}, true);`);
});
sql.push('', 'commit;', '');
fs.writeFileSync(path.join(outDir, 'supabase-seed.sql'), sql.join('\n'));

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`[cms:seed] ${docs.length} documentos do Sanity e o SQL do Supabase gerados em cms/seed/.`);
