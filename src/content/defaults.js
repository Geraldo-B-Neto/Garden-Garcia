import fallbackServiceImage from '../assets/garden/jardim-residencial.jpg';

/**
 * Completa itens que vieram do CMS com campos faltando, para nenhuma página quebrar.
 * Ex.: um serviço novo cadastrado sem foto usa uma foto padrão; listas ausentes viram [].
 */
const LIST_FIELDS = ['intro', 'included', 'idealFor', 'steps', 'gallery', 'faq'];

function serviceDefaults(service, index) {
  const filled = {
    kind: 'servico',
    number: String(index + 1).padStart(2, '0'),
    shortTitle: service.title,
    tagline: '',
    whatsappMessage: `Olá! Gostaria de saber mais sobre ${service.title}.`,
    ...service,
  };
  LIST_FIELDS.forEach((field) => {
    if (!Array.isArray(filled[field])) filled[field] = [];
  });
  if (!filled.image) {
    filled.image = fallbackServiceImage;
    filled.imageAlt = filled.imageAlt || `Jardim cuidado pela Garden Garcia (${filled.title})`;
  }
  return filled;
}

export function withDefaults(content) {
  const categoryIds = new Set(content.catalogCategories.map((c) => c.id));
  return {
    ...content,
    services: content.services.filter((s) => s.slug && s.title).map(serviceDefaults),
    // Item de catálogo precisa de nome e de uma categoria que exista
    catalogItems: content.catalogItems
      .filter((i) => i.name && categoryIds.has(i.category))
      .map((i) => ({ light: null, care: null, description: '', image: null, ...i })),
    testimonials: content.testimonials.filter((t) => t.name && t.text && t.rating),
    faq: content.faq.filter((f) => f.q && f.a),
  };
}
