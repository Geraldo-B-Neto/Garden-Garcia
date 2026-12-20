/**
 * Avaliações de clientes.
 *
 * `testimonials`: só avaliações REAIS, com autorização do cliente (prints do WhatsApp,
 * comentários do Instagram...). As do Google chegam sozinhas por /api/google-reviews.
 *
 * `exampleTestimonials`: MOCKUPS para apresentar o layout. Aparecem no site com a etiqueta
 * "EXEMPLO" e uma nota explicando que são ilustrativos, SOMENTE enquanto não houver nenhuma
 * avaliação real. Assim que chegar uma do Google, do CMS ou desta lista, os exemplos somem.
 * Para escondê-los antes disso, mude `showExampleTestimonials` para false.
 *
 * Formato:
 * { name: 'Maria S.', service: 'Paisagismo', city: 'Patrocínio/MG', rating: 5, text: '...' }
 */
export const testimonials = [];

export const showExampleTestimonials = true;

export const exampleTestimonials = [
  {
    name: 'Cliente de exemplo',
    service: 'Paisagismo',
    city: 'Patrocínio/MG',
    rating: 5,
    text: 'O quintal era só terra e mato. Fizeram o projeto, plantaram a grama e os canteiros, e hoje é o lugar preferido da família. Explicaram direitinho como regar no começo.',
  },
  {
    name: 'Cliente de exemplo',
    service: 'Manutenção',
    city: 'Patrocínio/MG',
    rating: 5,
    text: 'Vêm todo mês cortar a grama, podar e adubar. São pontuais e deixam tudo limpo. O jardim nunca esteve tão bonito, mesmo na seca.',
  },
  {
    name: 'Cliente de exemplo',
    service: 'Limpeza de lote',
    city: 'Patrocínio/MG',
    rating: 5,
    text: 'Precisava limpar um lote fechado havia anos. Fizeram a roçada e tiraram o entulho em um dia, com preço combinado antes pelo WhatsApp.',
  },
  {
    name: 'Cliente de exemplo',
    service: 'Loja',
    city: 'Patrocínio/MG',
    rating: 5,
    text: 'Comprei uma jiboia e um cacto-macarrão para o apartamento. Me ajudaram a escolher plantas que gostam de pouca luz, e as duas estão crescendo muito.',
  },
  {
    name: 'Cliente de exemplo',
    service: 'Plantio',
    city: 'Patrocínio/MG',
    rating: 4,
    text: 'Plantaram uma cerca viva na frente de casa. Pegou rapidinho e já dá privacidade. Só demorou um pouco para encaixar na agenda, por causa da época de chuva.',
  },
  {
    name: 'Cliente de exemplo',
    service: 'Loja',
    city: 'Patrocínio/MG',
    rating: 5,
    text: 'Encomendei um buquê pelo WhatsApp para o aniversário da minha mãe. Ficou lindo, com flores bem fresquinhas, e ficou pronto no horário combinado.',
  },
];
