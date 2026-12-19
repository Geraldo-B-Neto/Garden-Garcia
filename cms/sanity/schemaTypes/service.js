// Serviço ou produto (página /servico/<slug>). Campos iguais aos de src/data/servicesData.js.
export default {
  name: 'service',
  title: 'Serviço / Produto',
  type: 'document',
  fields: [
    { name: 'title', title: 'Título', type: 'string', validation: (r) => r.required() },
    { name: 'slug', title: 'Endereço (slug)', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() },
    { name: 'kind', title: 'Tipo', type: 'string', options: { list: [{ title: 'Serviço', value: 'servico' }, { title: 'Produto / Loja', value: 'produto' }] }, initialValue: 'servico' },
    { name: 'number', title: 'Número no card (ex.: 01)', type: 'string' },
    { name: 'shortTitle', title: 'Título curto', type: 'string', validation: (r) => r.required() },
    { name: 'tagline', title: 'Frase de destaque', type: 'string' },
    { name: 'summary', title: 'Resumo (card e Google)', type: 'text', rows: 3, validation: (r) => r.required().max(220) },
    { name: 'intro', title: 'Introdução (parágrafos)', type: 'array', of: [{ type: 'text' }] },
    { name: 'image', title: 'Foto principal', type: 'image', options: { hotspot: true } },
    { name: 'imageAlt', title: 'Descrição da foto (acessibilidade e SEO)', type: 'string' },
    { name: 'accent', title: 'Cor de destaque (hex)', type: 'string' },
    { name: 'included', title: 'O que está incluso', type: 'array', of: [{ type: 'string' }] },
    { name: 'idealFor', title: 'Ideal para', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'steps', title: 'Etapas', type: 'array',
      of: [{ type: 'object', fields: [{ name: 'title', type: 'string', title: 'Título' }, { name: 'text', type: 'text', title: 'Texto' }] }],
    },
    {
      name: 'gallery', title: 'Galeria', type: 'array',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Descrição' }] }],
    },
    {
      name: 'faq', title: 'Perguntas frequentes', type: 'array',
      of: [{ type: 'object', fields: [{ name: 'q', type: 'string', title: 'Pergunta' }, { name: 'a', type: 'text', title: 'Resposta' }] }],
    },
    {
      name: 'products', title: 'Grupos de produtos (só loja)', type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', type: 'string', title: 'Nome' },
          { name: 'description', type: 'text', title: 'Descrição' },
          { name: 'catalogCategory', type: 'string', title: 'Categoria do catálogo (id)' },
          { name: 'image', type: 'image', title: 'Foto' },
        ],
      }],
    },
    { name: 'whatsappMessage', title: 'Mensagem pronta do WhatsApp', type: 'string' },
    { name: 'order', title: 'Ordem', type: 'number' },
    { name: 'active', title: 'Publicado no site', type: 'boolean', initialValue: true },
  ],
  orderings: [{ title: 'Ordem', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'kind', media: 'image' } },
};
