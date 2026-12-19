// Categoria do catálogo (/catalogo/<id>). O id deve ser curto e sem acento (ex.: cactos).
export default {
  name: 'catalogCategory',
  title: 'Categoria do catálogo',
  type: 'document',
  fields: [
    { name: 'label', title: 'Nome', type: 'string', validation: (r) => r.required() },
    { name: 'slug', title: 'Id / endereço', type: 'slug', options: { source: 'label' }, validation: (r) => r.required() },
    { name: 'icon', title: 'Emoji', type: 'string' },
    { name: 'order', title: 'Ordem', type: 'number' },
    { name: 'active', title: 'Publicada no site', type: 'boolean', initialValue: true },
  ],
};
