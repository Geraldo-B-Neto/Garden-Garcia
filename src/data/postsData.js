import cactoVaso from '../assets/garden/cacto-vaso.jpg';
import plantasPrateleira from '../assets/garden/plantas-prateleira.jpg';
import folhagensVasos from '../assets/garden/folhagens-vasos.jpg';
import hortaFolhas from '../assets/garden/horta-folhas.jpg';
import hortaCanteiros from '../assets/garden/horta-canteiros.jpg';
import mudasBandeja from '../assets/garden/mudas-bandeja.jpg';
import jardineiroGramado from '../assets/garden/jardineiro-gramado.jpg';
import poda from '../assets/garden/poda.jpg';
import maosTerra from '../assets/garden/maos-terra.jpg';
import { siteInfo } from './siteInfo';

/**
 * Dicas & Curiosidades da Garden Garcia.
 * Temas baseados nos posts e destaques do Instagram (@_gardengarcia).
 * tagVariant mantém as cores já existentes: processo, codigo, design, novidades.
 */
export const postsData = [
  {
    id: 'cacto-macarrao-cuidados',
    tag: 'DICAS',
    tagVariant: 'processo',
    title: 'Cacto-macarrão: o cacto que gosta de sombra e fica lindo pendurado',
    date: '30 NOVEMBRO, 2026',
    readTime: '3 MIN',
    author: 'EQUIPE GARDEN GARCIA',
    subtitle: 'Ele é um cacto, mas não vive no deserto. Saiba como cuidar da Rhipsalis para ela crescer cheia e cair em cascata no vaso.',
    externalLink: {
      label: 'Veja o vídeo do cacto-macarrão no Instagram',
      url: siteInfo.instagramUrl,
      sourceType: 'Instagram @_gardengarcia',
    },
    heroImage: {
      badge: 'DICA // CACTO-MACARRÃO',
      title: 'Rhipsalis baccifera',
      image: plantasPrateleira,
      accentColor: '#E4DDCB',
      caption: 'Plantas pendentes ficam ótimas em prateleiras, varandas e vasos suspensos.',
    },
    contentSections: [
      {
        heading: '1. Um cacto da floresta',
        paragraphs: [
          'O cacto-macarrão (Rhipsalis) nasce em cima de árvores, nas florestas tropicais das Américas, inclusive no Brasil. Por isso ele não gosta de sol forte o dia inteiro, como os cactos de deserto.',
          'Os ramos finos e compridos lembram fios de macarrão e caem em cascata, o que faz dele uma ótima escolha para vasos pendurados.',
        ],
        quote: 'Luz clara, sem sol forte direto, e regas só quando o substrato secar: esse é o segredo.',
        mediaLayout: 'diptych',
        mediaItems: [
          {
            badge: 'LUZ',
            title: 'Meia-sombra',
            accentColor: '#B8CEB7',
            caption: 'Varanda clara ou perto de janela, longe do sol forte da tarde.',
          },
          {
            badge: 'ÁGUA',
            title: 'Rega moderada',
            accentColor: '#F3C7B5',
            caption: 'Regue quando a parte de cima do substrato estiver seca. Encharcar apodrece as raízes.',
          },
        ],
      },
      {
        heading: '2. Vaso e substrato',
        paragraphs: [
          'Use um vaso com furo e um substrato leve e bem drenado: uma mistura de terra vegetal, casca de pinus e um pouco de areia funciona bem.',
          'Uma adubação leve na primavera e no verão ajuda a planta a encher o vaso.',
        ],
        mediaLayout: 'offset-right',
        mediaItems: [
          {
            badge: 'VASO',
            title: 'Drenagem em primeiro lugar',
            image: cactoVaso,
            accentColor: '#256B42',
            caption: 'Vaso com furo e substrato leve evitam água parada nas raízes.',
          },
        ],
      },
      {
        heading: '3. Resumo dos cuidados',
        paragraphs: [
          'Se os ramos ficarem amarelados, a planta pode estar recebendo sol demais. Se estiverem moles e escuros na base, é excesso de água.',
        ],
        mediaLayout: 'technical-box',
        mediaItems: [
          {
            badge: 'FICHA DE CUIDADOS',
            title: 'Cacto-macarrão',
            caption: 'Luz: meia-sombra · Rega: quando secar · Substrato: leve e drenado · Adubo: primavera e verão.',
          },
        ],
      },
    ],
  },
  {
    id: 'planta-jarro-carnivora',
    tag: 'CURIOSIDADES',
    tagVariant: 'codigo',
    title: 'Planta-jarro: como a carnívora Nepenthes captura insetos',
    date: '18 NOVEMBRO, 2026',
    readTime: '4 MIN',
    author: 'EQUIPE GARDEN GARCIA',
    subtitle: 'As folhas viram pequenos jarros com néctar e líquido digestivo. Conheça a planta que se alimenta de insetos e veja como mantê-la em casa.',
    externalLink: {
      label: 'Veja a planta-jarro no nosso Instagram',
      url: siteInfo.instagramUrl,
      sourceType: 'Instagram @_gardengarcia',
    },
    heroImage: {
      badge: 'CURIOSIDADE // PLANTA CARNÍVORA',
      title: 'Nepenthes',
      image: folhagensVasos,
      accentColor: '#BCD3BC',
      caption: 'Plantas tropicais de interior gostam de luz clara e ar úmido.',
    },
    contentSections: [
      {
        heading: '1. Uma armadilha feita de folha',
        paragraphs: [
          'Na Nepenthes, a ponta de cada folha forma um jarro. A borda é escorregadia e produz néctar, que atrai insetos.',
          'O inseto escorrega para dentro e cai num líquido que a própria planta produz. Ali ele é digerido, e a planta aproveita os nutrientes que faltam no solo onde ela vive na natureza.',
        ],
        quote: 'Ela não precisa ser alimentada: em casa, a planta captura sozinha mosquitos e outros insetos.',
        mediaLayout: 'triptych',
        mediaItems: [
          {
            badge: 'PASSO 01',
            title: 'Atrai',
            accentColor: '#256B42',
            caption: 'Cor e néctar na borda do jarro.',
          },
          {
            badge: 'PASSO 02',
            title: 'Captura',
            accentColor: '#C8E86B',
            caption: 'A borda escorregadia derruba o inseto.',
          },
          {
            badge: 'PASSO 03',
            title: 'Digere',
            accentColor: '#F6F4EE',
            caption: 'O líquido do jarro absorve os nutrientes.',
          },
        ],
      },
      {
        heading: '2. Como cuidar em casa',
        paragraphs: [
          'Deixe em luz clara e indireta e mantenha o ar úmido. Regue com água de chuva, filtrada ou destilada, porque o cloro e o excesso de sais da água da torneira podem prejudicar a planta.',
          'Não use adubo comum no substrato e não coloque carne ou comida dentro dos jarros.',
        ],
        mediaLayout: 'technical-box',
        mediaItems: [
          {
            badge: 'FICHA DE CUIDADOS',
            title: 'Planta-jarro (Nepenthes)',
            caption: 'Luz: clara e indireta · Água: chuva ou filtrada · Umidade: alta · Adubo: não usar no substrato.',
          },
        ],
      },
    ],
  },
  {
    id: 'couve-no-quintal',
    tag: 'HORTA',
    tagVariant: 'design',
    title: 'Couve no quintal: como plantar e colher o ano todo',
    date: '12 NOVEMBRO, 2026',
    readTime: '4 MIN',
    author: 'EQUIPE GARDEN GARCIA',
    subtitle: 'Fácil de cuidar e generosa na colheita, a couve-manteiga é uma das melhores hortaliças para começar uma horta em casa.',
    externalLink: {
      label: 'Veja o vídeo da couve no Instagram',
      url: siteInfo.instagramUrl,
      sourceType: 'Instagram @_gardengarcia',
    },
    heroImage: {
      badge: 'HORTA // COUVE-MANTEIGA',
      title: 'Da muda à colheita',
      image: hortaFolhas,
      accentColor: '#F5CEBD',
      caption: 'Uma horta pequena já garante folhas frescas para a semana toda.',
    },
    contentSections: [
      {
        heading: '1. Onde e como plantar',
        paragraphs: [
          'A couve gosta de sol: escolha um lugar que receba pelo menos 4 a 6 horas de sol direto por dia. O solo deve ser fofo, rico em matéria orgânica e bem drenado.',
          'Plante as mudas com espaço entre elas, cerca de 50 a 80 cm, porque a planta cresce bastante.',
        ],
        quote: 'Colha sempre as folhas de baixo e deixe o broto do meio: assim a couve continua produzindo por muitos meses.',
        mediaLayout: 'diptych',
        mediaItems: [
          {
            badge: 'MUDAS',
            title: 'Começo forte',
            image: mudasBandeja,
            accentColor: '#FAF8F2',
            caption: 'Mudas saudáveis pegam mais rápido no canteiro.',
          },
          {
            badge: 'CANTEIRO',
            title: 'Solo rico',
            image: hortaCanteiros,
            accentColor: '#F5CEBD',
            caption: 'Composto orgânico e boa drenagem fazem diferença.',
          },
        ],
      },
      {
        heading: '2. Rega, adubo e pragas',
        paragraphs: [
          'Regue com frequência para o solo ficar úmido, sem encharcar. Uma cobertura de composto orgânico a cada mês mantém as folhas grandes e verdes.',
          'Fique de olho em lagartas e pulgões na parte de baixo das folhas. Retirar à mão no começo costuma resolver.',
        ],
        mediaLayout: 'technical-box',
        mediaItems: [
          {
            badge: 'FICHA DE CUIDADOS',
            title: 'Couve-manteiga',
            caption: 'Sol: 4 a 6 h por dia · Espaço: 50 a 80 cm · Rega: frequente · Colheita: folhas de baixo.',
          },
        ],
      },
    ],
  },
  {
    id: 'vagas-jardineiro-patrocinio',
    tag: 'NOVIDADES',
    tagVariant: 'novidades',
    title: 'Vagas abertas: estamos contratando jardineiros em Patrocínio/MG',
    date: 'DEZEMBRO, 2026',
    readTime: '2 MIN',
    author: 'GARDEN GARCIA',
    subtitle: 'Com a alta procura por novos projetos, reabrimos as vagas para Jardineiro e Auxiliar de Jardinagem.',
    externalLink: {
      label: 'Candidate-se pelo WhatsApp',
      url: `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent('Olá! Tenho interesse na vaga de jardinagem.')}`,
      sourceType: 'WhatsApp (34) 3099-0996',
    },
    heroImage: {
      badge: 'NOVIDADES // TRABALHE CONOSCO',
      title: 'Jardineiro e Auxiliar de Jardinagem',
      image: jardineiroGramado,
      accentColor: '#E6DFCE',
      caption: 'A equipe está crescendo para atender mais jardins em Patrocínio e região.',
    },
    contentSections: [
      {
        heading: '1. As vagas',
        paragraphs: [
          'Estamos com vagas para Jardineiro e para Auxiliar de Jardinagem, com contratação CLT e trabalho de segunda a sexta-feira.',
          'Ter CNH categoria B é um diferencial.',
        ],
        quote: 'Não precisa de currículo: é só chamar no WhatsApp.',
        mediaLayout: 'diptych',
        mediaItems: [
          {
            badge: 'VAGA 01',
            title: 'Jardineiro',
            image: poda,
            accentColor: '#C8E86B',
            caption: 'Plantio, poda, corte de grama e manutenção de jardins.',
          },
          {
            badge: 'VAGA 02',
            title: 'Auxiliar de Jardinagem',
            image: maosTerra,
            accentColor: '#E4DDCB',
            caption: 'Apoio à equipe na limpeza, preparo do solo e plantio.',
          },
        ],
      },
      {
        heading: '2. Como se candidatar',
        paragraphs: [
          `Mande uma mensagem para o WhatsApp ${siteInfo.whatsappDisplay} dizendo qual vaga te interessa.`,
        ],
        mediaLayout: 'technical-box',
        mediaItems: [
          {
            badge: 'RESUMO DA VAGA',
            title: 'Patrocínio/MG',
            caption: 'Contrato CLT · Segunda a sexta · Diferencial: CNH B · Candidatura pelo WhatsApp, sem currículo.',
          },
        ],
      },
    ],
  },
];
