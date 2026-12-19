/**
 * Dados de contato e identidade da Garden Garcia.
 * Fontes: perfil @_gardengarcia (bio, link do WhatsApp, destaques) e cadastro da empresa
 * (CNPJ 42.735.922/0001-97, aberta em 15/07/2021, atividade principal: comércio de plantas e flores).
 * Altere aqui e todas as seções do site são atualizadas.
 */
export const siteInfo = {
  name: 'Garden Garcia',
  slogan: 'Plantar um jardim é acreditar no futuro',
  city: 'Patrocínio',
  state: 'MG',
  foundedYear: 2021,
  instagramFollowers: '+7 mil',

  // WhatsApp do link da bio do Instagram
  whatsappDisplay: '(34) 3099-0996',
  whatsappNumber: '553430990996',

  // Endereço da loja física segundo o cadastro da empresa (confirmar com o cliente)
  address: {
    street: 'Rua Afonso Pena, 943',
    district: 'São Vicente',
    zip: '38740-174',
  },

  instagramHandle: '@_gardengarcia',
  instagramUrl: 'https://www.instagram.com/_gardengarcia/',
  threadsUrl: 'https://www.threads.com/@_gardengarcia',
};

export const fullAddress = `${siteInfo.address.street} - ${siteInfo.address.district}, ${siteInfo.city} - ${siteInfo.state}, ${siteInfo.address.zip}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

export function whatsappLink(message = 'Olá! Vim pelo site e gostaria de um orçamento.') {
  return `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
