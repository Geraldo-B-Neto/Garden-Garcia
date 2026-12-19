/**
 * Função serverless da Vercel: GET /api/google-reviews
 *
 * Busca nota, total e avaliações da Garden Garcia no Google (Places API "New").
 * A chave fica só no servidor; o navegador nunca a vê.
 *
 * Variáveis de ambiente na Vercel (Settings → Environment Variables):
 *   GOOGLE_PLACES_API_KEY   chave com a "Places API (New)" ativada (restrinja por API)
 *   GOOGLE_PLACE_ID         ID do perfil da empresa no Google (ex.: ChIJ...)
 *
 * O Google devolve até 5 avaliações (as "mais relevantes"). A resposta fica em cache na CDN
 * por 12 h, para não gastar cota a cada visita.
 */
export default async function handler(req, res) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID || process.env.VITE_GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    res.status(200).json({ configured: false, reviews: [] });
    return;
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=pt-BR`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
      }
    );

    if (!response.ok) {
      const detail = await response.text();
      console.error('[google-reviews] Places API', response.status, detail);
      res.status(502).json({ configured: true, error: 'places_api_error', reviews: [] });
      return;
    }

    const place = await response.json();
    const reviews = (place.reviews || []).map((review) => ({
      id: review.name,
      author: review.authorAttribution?.displayName || 'Cliente do Google',
      authorUrl: review.authorAttribution?.uri || null,
      authorPhoto: review.authorAttribution?.photoUri || null,
      rating: review.rating,
      text: review.text?.text || review.originalText?.text || '',
      relativeTime: review.relativePublishTimeDescription || '',
      publishTime: review.publishTime || null,
    }));

    res.setHeader('Cache-Control', 'public, s-maxage=43200, stale-while-revalidate=86400');
    res.status(200).json({
      configured: true,
      rating: place.rating ?? null,
      total: place.userRatingCount ?? 0,
      mapsUrl: place.googleMapsUri || null,
      reviews,
    });
  } catch (error) {
    console.error('[google-reviews]', error);
    res.status(500).json({ configured: true, error: 'unexpected', reviews: [] });
  }
}
