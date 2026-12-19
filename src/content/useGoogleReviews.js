import { useEffect, useState } from 'react';

/**
 * Avaliações do Google, servidas pela função /api/google-reviews (pasta api/, na Vercel).
 * Liga com VITE_GOOGLE_PLACE_ID (público) no painel da Vercel; a chave da API fica só no servidor.
 * As avaliações são buscadas no navegador (não entram no HTML do build), como pede a política do Google.
 */
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID;

export const isGoogleReviewsEnabled = Boolean(PLACE_ID);

// Link que abre direto a janela "Escrever avaliação" do Google
export const googleWriteReviewUrl = PLACE_ID
  ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(PLACE_ID)}`
  : null;

export function useGoogleReviews() {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!PLACE_ID) return undefined;
    let alive = true;
    fetch('/api/google-reviews')
      .then((response) => (response.ok ? response.json() : null))
      .then((json) => {
        if (alive && json?.configured) setData(json);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return data;
}
