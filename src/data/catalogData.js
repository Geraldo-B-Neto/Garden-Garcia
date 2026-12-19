import espadaSaoJorge from '../assets/garden/espada-sao-jorge.jpg';
import jiboia from '../assets/garden/jiboia.jpg';
import folhagensVasos from '../assets/garden/folhagens-vasos.jpg';
import cactosVariados from '../assets/garden/cactos-variados.jpg';
import cactoVaso from '../assets/garden/cacto-vaso.jpg';
import suculentaVaso from '../assets/garden/suculenta-vaso.jpg';
import suculentaZebra from '../assets/garden/suculenta-zebra.jpg';
import buqueFlores from '../assets/garden/buque-flores.jpg';
import lojaFlores from '../assets/garden/loja-flores.jpg';
import girassois from '../assets/garden/girassois.jpg';
import mudasBandeja from '../assets/garden/mudas-bandeja.jpg';
import vasoTopiaria from '../assets/garden/vaso-topiaria.jpg';
import mudaFolhagem from '../assets/garden/muda-folhagem.jpg';
import hortaFolhas from '../assets/garden/horta-folhas.jpg';
import hortaCanteiros from '../assets/garden/horta-canteiros.jpg';
import paTerra from '../assets/garden/pa-terra.jpg';
import maosTerra from '../assets/garden/maos-terra.jpg';
import espadaVasoRosa from '../assets/garden/espada-vaso-rosa.jpg';

/**
 * Catálogo da loja (/catalogo e /catalogo/<categoria>).
 *
 * CONFIRME COM A LOJA antes de publicar: os itens foram montados a partir das categorias da loja
 * e das plantas que aparecem no Instagram (marcadas com instagram: true). Não há preços de propósito:
 * a disponibilidade e o valor são consultados pelo WhatsApp.
 *
 * Campos:
 * - light: 'sol' | 'meia-sombra' | 'interior' | null (null para produtos que não são plantas)
 * - care: 'Fácil' | 'Moderado' | null
 * - image: foto do item, ou null para mostrar um cartão ilustrado até a foto real chegar
 */
export const catalogCategories = [
  { id: 'interior', label: 'Plantas de interior', icon: '🪴' },
  { id: 'cactos', label: 'Cactos e suculentas', icon: '🌵' },
  { id: 'flores', label: 'Flores e buquês', icon: '💐' },
  { id: 'mudas', label: 'Mudas ornamentais', icon: '🌱' },
  { id: 'horta', label: 'Horta e temperos', icon: '🥬' },
  { id: 'insumos', label: 'Vasos, terra e adubos', icon: '🪣' },
];

export const lightOptions = [
  { id: 'sol', label: 'Sol pleno', icon: '☀️' },
  { id: 'meia-sombra', label: 'Meia-sombra', icon: '⛅' },
  { id: 'interior', label: 'Dentro de casa', icon: '🏠' },
];

export const catalogItems = [
  // Plantas de interior
  {
    id: 'espada-de-sao-jorge',
    name: 'Espada-de-são-jorge',
    scientific: 'Dracaena trifasciata',
    category: 'interior',
    light: 'interior',
    care: 'Fácil',
    description: 'Resistente e de pouca rega. Vai bem em salas, quartos e varandas.',
    image: espadaSaoJorge,
  },
  {
    id: 'jiboia',
    name: 'Jiboia',
    scientific: 'Epipremnum aureum',
    category: 'interior',
    light: 'interior',
    care: 'Fácil',
    description: 'Folhagem pendente que cresce rápido em vasos suspensos e prateleiras.',
    image: jiboia,
  },
  {
    id: 'planta-jarro',
    name: 'Planta-jarro',
    scientific: 'Nepenthes',
    category: 'interior',
    light: 'meia-sombra',
    care: 'Moderado',
    description: 'Planta carnívora com folhas em forma de jarro. Gosta de luz clara e umidade.',
    image: null,
    instagram: true,
  },
  {
    id: 'folhagens',
    name: 'Folhagens variadas',
    scientific: 'Várias espécies',
    category: 'interior',
    light: 'meia-sombra',
    care: 'Fácil',
    description: 'Seleção de folhagens para compor cantinhos verdes dentro de casa.',
    image: folhagensVasos,
  },

  // Cactos e suculentas
  {
    id: 'cacto-macarrao',
    name: 'Cacto-macarrão',
    scientific: 'Rhipsalis baccifera',
    category: 'cactos',
    light: 'meia-sombra',
    care: 'Fácil',
    description: 'Cacto pendente de floresta. Fica lindo em vasos suspensos, longe do sol forte.',
    image: null,
    instagram: true,
  },
  {
    id: 'cactos-colunares',
    name: 'Cactos colunares',
    scientific: 'Várias espécies',
    category: 'cactos',
    light: 'sol',
    care: 'Fácil',
    description: 'Cactos de crescimento vertical para jardins secos e vasos ao sol.',
    image: cactosVariados,
  },
  {
    id: 'mini-cacto',
    name: 'Mini cacto em vaso',
    scientific: 'Várias espécies',
    category: 'cactos',
    light: 'sol',
    care: 'Fácil',
    description: 'Pequeno, decorativo e de pouquíssima rega. Ótimo para presentear.',
    image: cactoVaso,
  },
  {
    id: 'suculentas',
    name: 'Suculentas de vaso',
    scientific: 'Várias espécies',
    category: 'cactos',
    light: 'meia-sombra',
    care: 'Fácil',
    description: 'Suculentas compactas para mesas, janelas e arranjos.',
    image: suculentaVaso,
  },
  {
    id: 'suculenta-zebra',
    name: 'Suculenta-zebra',
    scientific: 'Haworthiopsis attenuata',
    category: 'cactos',
    light: 'meia-sombra',
    care: 'Fácil',
    description: 'Folhas listradas de branco. Aguenta pouca água e luz indireta.',
    image: suculentaZebra,
  },

  // Flores e buquês
  {
    id: 'buques',
    name: 'Buquês de flores',
    scientific: 'Montados na loja',
    category: 'flores',
    light: null,
    care: null,
    description: 'Buquês de flores naturais para presentear. Encomende pelo WhatsApp.',
    image: buqueFlores,
    instagram: true,
  },
  {
    id: 'rosas',
    name: 'Rosas e flores de corte',
    scientific: 'Conforme a época',
    category: 'flores',
    light: null,
    care: null,
    description: 'Rosas e outras flores naturais avulsas ou em arranjos.',
    image: lojaFlores,
    instagram: true,
  },
  {
    id: 'girassois',
    name: 'Girassóis',
    scientific: 'Helianthus annuus',
    category: 'flores',
    light: 'sol',
    care: 'Fácil',
    description: 'Flores alegres de sol pleno. Disponibilidade conforme a época.',
    image: girassois,
  },

  // Mudas ornamentais
  {
    id: 'mudas-canteiro',
    name: 'Mudas para canteiro',
    scientific: 'Forrações e flores',
    category: 'mudas',
    light: 'sol',
    care: 'Fácil',
    description: 'Mudas de forrações e flores para montar ou renovar canteiros.',
    image: mudasBandeja,
  },
  {
    id: 'cerca-viva',
    name: 'Buxinho e cerca viva',
    scientific: 'Buxus e outras',
    category: 'mudas',
    light: 'sol',
    care: 'Moderado',
    description: 'Arbustos para cercas vivas, bordaduras e topiarias.',
    image: vasoTopiaria,
  },
  {
    id: 'mudas-folhagem',
    name: 'Mudas de folhagem',
    scientific: 'Várias espécies',
    category: 'mudas',
    light: 'meia-sombra',
    care: 'Fácil',
    description: 'Mudas jovens de folhagens para jardins de sombra e vasos.',
    image: mudaFolhagem,
  },

  // Horta e temperos
  {
    id: 'couve-manteiga',
    name: 'Couve-manteiga',
    scientific: 'Brassica oleracea',
    category: 'horta',
    light: 'sol',
    care: 'Fácil',
    description: 'Mudas para a horta de casa. Colha as folhas de baixo e ela produz por meses.',
    image: hortaFolhas,
    instagram: true,
  },
  {
    id: 'temperos',
    name: 'Mudas de temperos',
    scientific: 'Cebolinha, salsinha e outros',
    category: 'horta',
    light: 'sol',
    care: 'Fácil',
    description: 'Temperos frescos para plantar em canteiros ou vasos.',
    image: hortaCanteiros,
  },

  // Vasos, terra e adubos
  {
    id: 'terra-substrato',
    name: 'Terra vegetal e substratos',
    scientific: 'Para plantio e replantio',
    category: 'insumos',
    light: null,
    care: null,
    description: 'Terra adubada e substratos para vasos, canteiros e cactos.',
    image: paTerra,
  },
  {
    id: 'adubos',
    name: 'Adubos',
    scientific: 'Orgânicos e minerais',
    category: 'insumos',
    light: null,
    care: null,
    description: 'Adubos para manter o jardim e a horta nutridos.',
    image: maosTerra,
  },
  {
    id: 'vasos',
    name: 'Vasos e cachepôs',
    scientific: 'Vários tamanhos',
    category: 'insumos',
    light: null,
    care: null,
    description: 'Vasos e cachepôs para plantas de interior e de jardim.',
    image: espadaVasoRosa,
  },
];
