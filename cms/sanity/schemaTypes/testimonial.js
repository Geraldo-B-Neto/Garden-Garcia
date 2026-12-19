// Avaliação cadastrada manualmente (ex.: recebida pelo WhatsApp). Só entra no site com "Aprovada".
// As avaliações do Google NÃO precisam ser cadastradas aqui: chegam sozinhas por /api/google-reviews.
export default {
  name: 'testimonial',
  title: 'Avaliação',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nome do cliente (ou iniciais)', type: 'string', validation: (r) => r.required() },
    { name: 'service', title: 'Serviço', type: 'string' },
    { name: 'city', title: 'Cidade / bairro', type: 'string' },
    { name: 'rating', title: 'Nota (1 a 5)', type: 'number', validation: (r) => r.required().min(1).max(5) },
    { name: 'text', title: 'Texto da avaliação', type: 'text', validation: (r) => r.required() },
    { name: 'approved', title: 'Aprovada (cliente autorizou publicar)', type: 'boolean', initialValue: false },
  ],
};
