/**
 * Calendário do jardim para o clima de Patrocínio/MG (Cerrado, Alto Paranaíba):
 * estação chuvosa de outubro a março e estação seca de abril a setembro.
 * months: números dos meses (1 = janeiro) que pertencem a cada período.
 */
export const seasonsData = [
  {
    id: 'inicio-chuvas',
    label: 'Out · Nov · Dez',
    title: 'Início das chuvas',
    icon: '🌱',
    months: [10, 11, 12],
    color: '#C8E86B',
    summary: 'A melhor época do ano para plantar. O solo umedece e as mudas pegam com facilidade.',
    tasks: [
      'Plantio de mudas, árvores e grama em placas',
      'Adubação para acompanhar o crescimento',
      'Atenção às formigas cortadeiras, muito ativas nessa época',
      'Montagem de hortas e canteiros novos',
    ],
    serviceSlug: 'plantio',
  },
  {
    id: 'chuvas',
    label: 'Jan · Fev · Mar',
    title: 'Chuvas fortes',
    icon: '🌧️',
    months: [1, 2, 3],
    color: '#B8CEB7',
    summary: 'Tudo cresce rápido, inclusive o mato. É hora de manter o jardim e os lotes sob controle.',
    tasks: [
      'Corte de grama mais frequente',
      'Roçada e capina de lotes e quintais',
      'Conferir a drenagem para não acumular água',
      'Observar fungos em folhas e gramados',
    ],
    serviceSlug: 'manutencao',
  },
  {
    id: 'outono',
    label: 'Abr · Mai · Jun',
    title: 'Fim das chuvas',
    icon: '🍂',
    months: [4, 5, 6],
    color: '#F3C7B5',
    summary: 'As chuvas diminuem. É o momento de preparar o jardim para atravessar a seca.',
    tasks: [
      'Podas de limpeza e de formação',
      'Adubação antes do período seco',
      'Cobertura do solo com casca de pinus ou palha para segurar a umidade',
      'Planejar a irrigação dos canteiros',
    ],
    serviceSlug: 'paisagismo',
  },
  {
    id: 'seca',
    label: 'Jul · Ago · Set',
    title: 'Seca',
    icon: '☀️',
    months: [7, 8, 9],
    color: '#E6DFCE',
    summary: 'Pouca chuva e ar seco. O foco é regar bem e manter os terrenos limpos.',
    tasks: [
      'Rega regular, de manhã cedo ou no fim da tarde',
      'Limpeza de lotes com mato seco para reduzir o risco de queimadas',
      'Evitar plantios grandes sem irrigação',
      'Preparar o solo para o plantio das chuvas',
    ],
    serviceSlug: 'limpeza-de-lotes-e-quintais',
  },
];

export function getCurrentSeasonId(date = new Date()) {
  const month = date.getMonth() + 1;
  return seasonsData.find((s) => s.months.includes(month))?.id ?? seasonsData[0].id;
}
