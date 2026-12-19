import casaJardimModerno from '../assets/garden/casa-jardim-moderno.jpg';
import projetoDesenho from '../assets/garden/projeto-desenho.jpg';
import jardimResidencial from '../assets/garden/jardim-residencial.jpg';
import caminhoRoseiras from '../assets/garden/caminho-roseiras.jpg';
import casaGramadoCalcada from '../assets/garden/casa-gramado-calcada.jpg';
import mudasBandeja from '../assets/garden/mudas-bandeja.jpg';
import maosTerra from '../assets/garden/maos-terra.jpg';
import brotosFileira from '../assets/garden/brotos-fileira.jpg';
import poda from '../assets/garden/poda.jpg';
import jardineiroGramado from '../assets/garden/jardineiro-gramado.jpg';
import gramado from '../assets/garden/gramado.jpg';
import jardimSombra from '../assets/garden/jardim-sombra.jpg';
import casaJardimFrente from '../assets/garden/casa-jardim-frente.jpg';
import paTerra from '../assets/garden/pa-terra.jpg';
import lojaFlores from '../assets/garden/loja-flores.jpg';
import buqueFlores from '../assets/garden/buque-flores.jpg';
import espadaSaoJorge from '../assets/garden/espada-sao-jorge.jpg';
import vasoTopiaria from '../assets/garden/vaso-topiaria.jpg';
import cactoVaso from '../assets/garden/cacto-vaso.jpg';
import hortaFolhas from '../assets/garden/horta-folhas.jpg';

/**
 * Serviços e produtos da Garden Garcia.
 * Base: bio do Instagram ("Paisagismo e Jardinagem", "Limpezas: lotes e quintais", "Mudas/Produtos"),
 * página do Facebook (manutenção de jardins, plantio, limpeza de lotes, paisagismo)
 * e cadastro da empresa (comércio varejista de plantas e flores).
 *
 * Cada item vira um card na Home (/#servicos) e uma página própria em /servico/<slug>.
 * Com um CMS ligado (Sanity ou Supabase), o conteúdo de lá é mesclado por cima deste (src/content/merge.js).
 * As fotos são de banco de imagens: troque pelas fotos reais dos destaques PROJETOS e RESULTADOS.
 */
export const servicesData = [
  {
    slug: 'paisagismo',
    kind: 'servico',
    number: '01',
    title: 'Paisagismo',
    shortTitle: 'Paisagismo',
    tagline: 'Um jardim pensado para o seu espaço, o seu clima e o seu jeito de viver.',
    summary: 'Projeto de jardins residenciais e comerciais: escolha das espécies, desenho dos canteiros, caminhos e gramado.',
    intro: [
      'Todo jardim bonito começa com um bom projeto. Visitamos o local, observamos o sol, a sombra, o tipo de solo e como você usa o espaço. A partir disso, desenhamos um jardim que fica bonito no primeiro dia e continua bonito com o passar dos anos.',
      'Damos preferência a plantas adaptadas ao clima do Cerrado mineiro, que aguentam o sol forte e a estação seca com menos trabalho e menos água.',
    ],
    image: casaJardimModerno,
    imageAlt: 'Casa moderna com gramado amplo, árvore e jardim iluminado ao entardecer',
    accent: '#E4DDCB',
    included: [
      'Visita técnica ao local',
      'Estudo de luz, sombra e solo',
      'Escolha das espécies para o clima da região',
      'Desenho de canteiros, caminhos e gramado',
      'Lista de plantas e materiais',
      'Execução do projeto pela nossa equipe',
    ],
    idealFor: [
      'Casas novas ou reformadas',
      'Fachadas e entradas',
      'Quintais e áreas de lazer',
      'Comércios que querem uma entrada mais bonita',
    ],
    steps: [
      { title: 'Conversa e visita', text: 'Você conta o que imagina e nós conhecemos o espaço.' },
      { title: 'Proposta', text: 'Apresentamos a ideia do jardim, as plantas e o orçamento.' },
      { title: 'Implantação', text: 'Preparamos o solo e plantamos tudo, do gramado às flores.' },
      { title: 'Acompanhamento', text: 'Orientamos os cuidados e oferecemos manutenção periódica.' },
    ],
    gallery: [
      { src: projetoDesenho, alt: 'Paisagista desenhando o projeto de um jardim no papel' },
      { src: jardimResidencial, alt: 'Jardim residencial florido em frente a uma casa' },
      { src: caminhoRoseiras, alt: 'Caminho entre cercas vivas e roseiras' },
    ],
    faq: [
      {
        q: 'Preciso ter um terreno grande para fazer paisagismo?',
        a: 'Não. Fazemos projetos para canteiros pequenos, corredores laterais, varandas e quintais de todos os tamanhos.',
      },
      {
        q: 'Vocês só fazem o projeto ou também executam?',
        a: 'Fazemos as duas coisas: desenhamos o jardim e a nossa equipe faz a implantação completa.',
      },
    ],
    whatsappMessage: 'Olá! Gostaria de um orçamento de paisagismo.',
  },
  {
    slug: 'plantio',
    kind: 'servico',
    number: '02',
    title: 'Plantio e Implantação de Jardins',
    shortTitle: 'Plantio',
    tagline: 'Gramado, mudas e canteiros plantados do jeito certo, para pegar e crescer bonito.',
    summary: 'Preparo do solo, plantio de grama em placas, mudas, árvores, cercas vivas e hortas.',
    intro: [
      'Uma planta bem plantada sofre menos e cresce mais rápido. Antes de plantar, corrigimos e adubamos o solo, conferimos a drenagem e escolhemos o espaçamento certo para cada espécie.',
      'Plantamos gramados, canteiros floridos, cercas vivas, árvores e também hortas no quintal.',
    ],
    image: casaGramadoCalcada,
    imageAlt: 'Casa com gramado novo e verde ao longo da calçada',
    accent: '#B8CEB7',
    included: [
      'Limpeza e preparo do terreno',
      'Correção e adubação do solo',
      'Plantio de grama em placas',
      'Plantio de mudas, arbustos e árvores',
      'Montagem de canteiros e hortas',
      'Orientação de rega nas primeiras semanas',
    ],
    idealFor: [
      'Gramado novo em casa ou lote',
      'Canteiros na frente de casa',
      'Cercas vivas para privacidade',
      'Horta e temperos no quintal',
    ],
    steps: [
      { title: 'Avaliação', text: 'Vemos o terreno e o que você quer plantar.' },
      { title: 'Preparo do solo', text: 'Limpeza, correção e adubação antes do plantio.' },
      { title: 'Plantio', text: 'Grama, mudas e árvores no lugar e espaçamento certos.' },
      { title: 'Pegamento', text: 'Orientamos a rega até as plantas firmarem.' },
    ],
    gallery: [
      { src: mudasBandeja, alt: 'Bandeja de mudas jovens prontas para o plantio' },
      { src: maosTerra, alt: 'Mãos ajeitando a terra ao redor de mudas' },
      { src: brotosFileira, alt: 'Fileira de brotos verdes crescendo na terra' },
    ],
    faq: [
      {
        q: 'Qual a melhor época para plantar grama?',
        a: 'Em Patrocínio, o período das chuvas (de outubro a março) é o mais indicado. Na seca também é possível, desde que haja irrigação regular.',
      },
      {
        q: 'Quanto tempo a grama leva para pegar?',
        a: 'Com rega constante, a grama em placas costuma enraizar em poucas semanas. Nesse período, evite pisar muito no gramado.',
      },
    ],
    whatsappMessage: 'Olá! Gostaria de um orçamento de plantio.',
  },
  {
    slug: 'manutencao',
    kind: 'servico',
    number: '03',
    title: 'Manutenção de Jardins',
    shortTitle: 'Manutenção',
    tagline: 'Cuidado contínuo para o jardim continuar bonito o ano inteiro.',
    summary: 'Corte de grama, poda, adubação, controle de pragas e reposição de plantas em visitas periódicas.',
    intro: [
      'Jardim é algo vivo: cresce, floresce e precisa de cuidado. Com visitas periódicas, a nossa equipe mantém o gramado aparado, as plantas podadas e o solo nutrido.',
      'Também ficamos de olho em pragas e doenças e repomos plantas quando necessário, antes que o problema apareça.',
    ],
    image: poda,
    imageAlt: 'Jardineiro com luvas fazendo a poda de um arbusto',
    accent: '#C8E86B',
    included: [
      'Corte e bordadura do gramado',
      'Poda de arbustos, cercas vivas e flores',
      'Adubação periódica',
      'Controle de pragas e formigas',
      'Retirada de folhas e restos de poda',
      'Reposição de plantas quando necessário',
    ],
    idealFor: [
      'Casas com jardim já formado',
      'Condomínios e áreas comuns',
      'Comércios e empresas',
      'Quem não tem tempo de cuidar do jardim',
    ],
    steps: [
      { title: 'Avaliação', text: 'Conhecemos o jardim e o que ele precisa.' },
      { title: 'Frequência', text: 'Combinamos visitas semanais, quinzenais ou mensais.' },
      { title: 'Visitas', text: 'A equipe faz corte, poda, adubação e limpeza.' },
      { title: 'Ajustes', text: 'Adaptamos os cuidados a cada estação do ano.' },
    ],
    gallery: [
      { src: jardineiroGramado, alt: 'Jardineiro aparando a grama de um jardim residencial' },
      { src: gramado, alt: 'Gramado verde e bem aparado' },
      { src: jardimSombra, alt: 'Jardim sombreado com árvores e forração verde' },
    ],
    faq: [
      {
        q: 'De quanto em quanto tempo vocês fazem a manutenção?',
        a: 'Depende do tamanho do jardim e da época do ano. No período das chuvas a grama cresce mais rápido e pede visitas mais frequentes.',
      },
      {
        q: 'Vocês levam o material da poda?',
        a: 'Fazemos a limpeza do jardim após a visita. Combine com a gente como prefere o descarte do material.',
      },
    ],
    whatsappMessage: 'Olá! Gostaria de um orçamento de manutenção de jardim.',
  },
  {
    slug: 'limpeza-de-lotes-e-quintais',
    kind: 'servico',
    number: '04',
    title: 'Limpeza de Lotes e Quintais',
    shortTitle: 'Limpeza de lotes',
    tagline: 'Do mato alto ao terreno limpo, seguro e pronto para usar.',
    summary: 'Roçada, capina e limpeza de lotes vagos e quintais, com preparo opcional para gramado ou jardim.',
    intro: [
      'Lote com mato alto junta lixo, atrai bichos como escorpiões e cobras e, na seca, vira risco de queimada. Fazemos a roçada e a capina para deixar o terreno limpo e seguro.',
      'Se quiser aproveitar o espaço, já deixamos o terreno preparado para receber gramado, horta ou jardim.',
    ],
    image: casaJardimFrente,
    imageAlt: 'Casa com quintal limpo, gramado aparado e arbustos',
    accent: '#F3C7B5',
    included: [
      'Roçada de mato alto',
      'Capina de canteiros, calçadas e quintais',
      'Limpeza de folhas e galhos',
      'Recolhimento do material',
      'Preparo do terreno para gramado (opcional)',
    ],
    idealFor: [
      'Lotes vagos',
      'Quintais com mato',
      'Terrenos antes de construir',
      'Imóveis para alugar ou vender',
    ],
    steps: [
      { title: 'Fotos ou visita', text: 'Mande fotos do terreno pelo WhatsApp ou agendamos uma visita.' },
      { title: 'Orçamento', text: 'Passamos o valor conforme o tamanho e o estado do lote.' },
      { title: 'Limpeza', text: 'Roçada, capina e recolhimento do material.' },
      { title: 'Próximos passos', text: 'Se quiser, preparamos o terreno para gramado ou jardim.' },
    ],
    gallery: [
      { src: gramado, alt: 'Gramado aparado depois da limpeza do terreno' },
      { src: paTerra, alt: 'Pá de jardinagem com terra preparada' },
      { src: jardineiroGramado, alt: 'Jardineiro trabalhando no gramado' },
    ],
    faq: [
      {
        q: 'Posso pedir o orçamento só com fotos?',
        a: 'Sim. Mande fotos do lote e a localização pelo WhatsApp. Se precisar, combinamos uma visita.',
      },
      {
        q: 'Vocês fazem limpeza periódica de lote?',
        a: 'Sim. Lotes vagos voltam a encher de mato, principalmente nas chuvas. Podemos combinar limpezas regulares.',
      },
    ],
    whatsappMessage: 'Olá! Gostaria de um orçamento de limpeza de lote/quintal.',
  },
  {
    slug: 'loja-mudas-e-produtos',
    kind: 'produto',
    number: 'LOJA',
    title: 'Loja: Mudas, Flores e Produtos',
    shortTitle: 'Mudas e produtos',
    tagline: 'Plantas, flores e tudo o que o seu jardim precisa, na nossa loja em Patrocínio.',
    summary: 'Mudas ornamentais, plantas de interior, flores e buquês, hortaliças, vasos, terra e adubos.',
    intro: [
      'Além dos serviços, a Garden Garcia tem loja física em Patrocínio, com plantas e produtos para quem gosta de cuidar do próprio jardim.',
      'Não sabe qual planta escolher? Conte onde ela vai ficar (sol, meia-sombra ou dentro de casa) e indicamos as melhores opções.',
    ],
    image: lojaFlores,
    imageAlt: 'Loja com vasos de flores coloridas e plantas expostas',
    accent: '#E6DFCE',
    // Categorias exibidas na página da loja. O estoque varia: confirme a disponibilidade pelo WhatsApp.
    products: [
      {
        name: 'Mudas ornamentais',
        catalogCategory: 'mudas',
        description: 'Arbustos, forrações, flores de canteiro e plantas para cerca viva.',
        image: mudasBandeja,
      },
      {
        name: 'Plantas de interior',
        catalogCategory: 'interior',
        description: 'Folhagens para casa e apartamento, como espada-de-são-jorge, e plantas curiosas como a planta-jarro.',
        image: espadaSaoJorge,
      },
      {
        name: 'Flores e buquês',
        catalogCategory: 'flores',
        description: 'Rosas, flores naturais e buquês para presentear.',
        image: buqueFlores,
      },
      {
        name: 'Cactos e suculentas',
        catalogCategory: 'cactos',
        description: 'Opções de pouca rega, incluindo o cacto-macarrão, que gosta de meia-sombra.',
        image: cactoVaso,
      },
      {
        name: 'Hortaliças e temperos',
        catalogCategory: 'horta',
        description: 'Mudas de couve, temperos e hortaliças para começar a sua horta.',
        image: hortaFolhas,
      },
      {
        name: 'Vasos, terra e adubos',
        catalogCategory: 'insumos',
        description: 'Vasos, substratos, terra vegetal e adubos para plantar e replantar.',
        image: vasoTopiaria,
      },
    ],
    included: [
      'Mudas ornamentais e de horta',
      'Plantas de interior',
      'Flores naturais e buquês',
      'Vasos e cachepôs',
      'Terra, substratos e adubos',
      'Orientação de cuidados na compra',
    ],
    idealFor: [
      'Quem quer começar um jardim ou horta',
      'Decorar a casa com plantas',
      'Presentear com flores',
      'Repor plantas do jardim',
    ],
    steps: [
      { title: 'Escolha', text: 'Visite a loja ou chame no WhatsApp para ver o que temos.' },
      { title: 'Orientação', text: 'Indicamos a planta certa para o lugar onde ela vai ficar.' },
      { title: 'Compra', text: 'Separamos as mudas, flores e produtos para você.' },
      { title: 'Cuidados', text: 'Você leva as dicas para a planta crescer bonita.' },
    ],
    gallery: [
      { src: buqueFlores, alt: 'Buquê de flores naturais em tons claros' },
      { src: espadaSaoJorge, alt: 'Espada-de-são-jorge em vaso branco' },
      { src: paTerra, alt: 'Terra adubada e pá de jardinagem' },
    ],
    faq: [
      {
        q: 'Vocês têm todas as plantas sempre em estoque?',
        a: 'O estoque muda conforme a época. Antes de vir, chame no WhatsApp para confirmar se a planta que você procura está disponível.',
      },
      {
        q: 'Vocês fazem entrega?',
        a: 'Pergunte pelo WhatsApp: combinamos a melhor forma de você receber as plantas e os produtos.',
      },
    ],
    whatsappMessage: 'Olá! Gostaria de saber sobre as mudas e produtos da loja.',
  },
];

export function getServiceBySlug(slug) {
  return servicesData.find((s) => s.slug === slug);
}
