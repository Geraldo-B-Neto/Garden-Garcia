import { isSanityConfigured, fetchSanityContent } from './sanity';
import { isSupabaseConfigured, fetchSupabaseContent } from './supabase';

/**
 * Escolhe a fonte de conteúdo remota.
 *   VITE_CONTENT_SOURCE=sanity | supabase | local
 * Sem a variável, usa a primeira que estiver configurada. Sem nenhuma, fica só o conteúdo local.
 */
export function getContentSource() {
  const wanted = import.meta.env.VITE_CONTENT_SOURCE;
  if (wanted === 'local') return null;
  if (wanted === 'sanity') return isSanityConfigured ? 'sanity' : null;
  if (wanted === 'supabase') return isSupabaseConfigured ? 'supabase' : null;
  if (isSanityConfigured) return 'sanity';
  if (isSupabaseConfigured) return 'supabase';
  return null;
}

/**
 * Busca o conteúdo remoto. Em caso de erro ou demora, devolve null e o site segue com o conteúdo local.
 */
export async function loadRemoteContent({ timeoutMs = 8000 } = {}) {
  const source = getContentSource();
  if (!source) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return source === 'sanity'
      ? await fetchSanityContent(controller.signal)
      : await fetchSupabaseContent(controller.signal);
  } catch (error) {
    console.warn(`[conteúdo] Não foi possível carregar do ${source}; usando conteúdo local.`, error);
    return null;
  } finally {
    clearTimeout(timer);
  }
}
