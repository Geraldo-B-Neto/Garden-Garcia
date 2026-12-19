// Planta ou produto do catálogo. Sem preço: a consulta é pelo WhatsApp.
export default {
  name: 'catalogItem',
  title: 'Item do catálogo',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nome', type: 'string', validation: (r) => r.required() },
    { name: 'slug', title: 'Id', type: 'slug', options: { source: 'name' }, validation: (r) => r.required() },
    { name: 'scientific', title: 'Nome científico / subtítulo', type: 'string' },
    { name: 'category', title: 'Categoria', type: 'reference', to: [{ type: 'catalogCategory' }], validation: (r) => r.required() },
    {
      name: 'light', title: 'Luz', type: 'string',
      options: { list: [{ title: 'Sol pleno', value: 'sol' }, { title: 'Meia-sombra', value: 'meia-sombra' }, { title: 'Dentro de casa', value: 'interior' }] },
    },
    { name: 'care', title: 'Cuidado', type: 'string', options: { list: ['Fácil', 'Moderado'] } },
    { name: 'description', title: 'Descrição', type: 'text', rows: 3 },
    { name: 'image', title: 'Foto', type: 'image', options: { hotspot: true } },
    { name: 'instagram', title: 'Aparece no Instagram', type: 'boolean', initialValue: false },
    { name: 'order', title: 'Ordem', type: 'number' },
    { name: 'active', title: 'Publicado no site', type: 'boolean', initialValue: true },
  ],
  preview: { select: { title: 'name', subtitle: 'scientific', media: 'image' } },
};
