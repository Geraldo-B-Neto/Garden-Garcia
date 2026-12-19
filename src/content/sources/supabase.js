/**
 * Fonte de conteúdo: Supabase (somente leitura, pela API REST, sem dependências).
 *
 * Variáveis de ambiente (arquivo .env ou painel da Vercel):
 *   VITE_SUPABASE_URL=https://xxxx.supabase.co
 *   VITE_SUPABASE_ANON_KEY=eyJ...   (chave pública "anon"; nunca use a service_role aqui)
 *
 * Tabelas e políticas de leitura prontas em cms/supabase/schema.sql.
 */

const baseUrl = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(baseUrl && anonKey);

async function table(name, query, signal) {
  const response = await fetch(`${baseUrl}/rest/v1/${name}?${query}`, {
    signal,
    headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
  });
  if (!response.ok) throw new Error(`Supabase (${name}) respondeu ${response.status}`);
  return response.json();
}

// Converte as colunas snake_case do banco para o formato usado pelo site
const mapService = (r) => ({
  slug: r.slug,
  kind: r.kind,
  number: r.number,
  title: r.title,
  shortTitle: r.short_title,
  tagline: r.tagline,
  summary: r.summary,
  intro: r.intro,
  image: r.image_url,
  imageAlt: r.image_alt,
  accent: r.accent,
  included: r.included,
  idealFor: r.ideal_for,
  steps: r.steps,
  gallery: r.gallery,
  faq: r.faq,
  products: r.products,
  whatsappMessage: r.whatsapp_message,
  active: r.active,
});

const mapCatalogItem = (r) => ({
  id: r.id,
  name: r.name,
  scientific: r.scientific,
  category: r.category_id,
  light: r.light,
  care: r.care,
  description: r.description,
  image: r.image_url,
  instagram: r.instagram,
  active: r.active,
});

export async function fetchSupabaseContent(signal) {
  const [services, categories, items, testimonials, faq] = await Promise.all([
    table('services', 'select=*&order=position.asc', signal),
    table('catalog_categories', 'select=*&order=position.asc', signal),
    table('catalog_items', 'select=*&order=position.asc', signal),
    table('testimonials', 'select=*&approved=eq.true&order=created_at.desc', signal),
    table('faq_items', 'select=*&order=position.asc', signal),
  ]);

  return {
    services: services.map(mapService),
    catalogCategories: categories.map((r) => ({ id: r.id, label: r.label, icon: r.icon, active: r.active })),
    catalogItems: items.map(mapCatalogItem),
    testimonials: testimonials.map((r) => ({
      id: String(r.id),
      name: r.name,
      service: r.service,
      city: r.city,
      rating: r.rating,
      text: r.text,
    })),
    faq: faq.map((r) => ({ q: r.question, a: r.answer, active: r.active })),
  };
}
