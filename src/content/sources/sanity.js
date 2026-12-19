/**
 * Fonte de conteúdo: Sanity (somente leitura, pela API pública/CDN, sem dependências).
 *
 * Variáveis de ambiente (arquivo .env ou painel da Vercel):
 *   VITE_SANITY_PROJECT_ID=xxxxxxxx
 *   VITE_SANITY_DATASET=production
 *
 * O dataset precisa estar como "public" no Sanity (ou use um token de leitura no build).
 * Schemas prontos em cms/sanity/schemaTypes.
 */

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const apiVersion = '2024-01-01';

export const isSanityConfigured = Boolean(projectId);

// Os nomes dos campos já saem no formato usado pelo site (mesmo formato de src/data)
const QUERY = `{
  "services": *[_type == "service"] | order(order asc) {
    "slug": slug.current, kind, number, title, shortTitle, tagline, summary, intro,
    "image": image.asset->url, imageAlt, accent, included, idealFor,
    steps[]{ title, text },
    "gallery": gallery[]{ "src": asset->url, alt },
    faq[]{ q, a },
    products[]{ name, description, catalogCategory, "image": image.asset->url },
    whatsappMessage, active
  },
  "catalogCategories": *[_type == "catalogCategory"] | order(order asc) {
    "id": slug.current, label, icon, active
  },
  "catalogItems": *[_type == "catalogItem"] | order(order asc) {
    "id": slug.current, name, scientific, "category": category->slug.current,
    light, care, description, "image": image.asset->url, instagram, active
  },
  "testimonials": *[_type == "testimonial" && approved == true] | order(_createdAt desc) {
    "id": _id, name, service, city, rating, text
  },
  "faq": *[_type == "faqItem"] | order(order asc) { q, a, active }
}`;

export async function fetchSanityContent(signal) {
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Sanity respondeu ${response.status}`);
  const { result } = await response.json();
  return result;
}
