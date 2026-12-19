import { servicesData } from '../data/servicesData';
import { catalogCategories, catalogItems, lightOptions } from '../data/catalogData';
import { testimonials } from '../data/testimonialsData';
import { faqData } from '../data/faqData';
import { postsData } from '../data/postsData';

/**
 * Conteúdo local do site (arquivos em src/data).
 * É a base de tudo: quando um CMS (Sanity ou Supabase) estiver ligado, o conteúdo remoto
 * é mesclado POR CIMA deste, sem apagar o que já existe aqui. Veja src/content/merge.js.
 */
export const localContent = {
  services: servicesData,
  catalogCategories,
  catalogItems,
  lightOptions,
  testimonials,
  faq: faqData,
  posts: postsData,
};
