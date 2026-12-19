// Pergunta frequente da Home. A pergunta é a chave: igual a uma existente, substitui a resposta.
export default {
  name: 'faqItem',
  title: 'Pergunta frequente',
  type: 'document',
  fields: [
    { name: 'q', title: 'Pergunta', type: 'string', validation: (r) => r.required() },
    { name: 'a', title: 'Resposta', type: 'text', validation: (r) => r.required() },
    { name: 'order', title: 'Ordem', type: 'number' },
    { name: 'active', title: 'Publicada no site', type: 'boolean', initialValue: true },
  ],
};
