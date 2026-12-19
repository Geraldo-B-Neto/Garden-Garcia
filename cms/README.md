# Conteúdo, CMS e avaliações do Google

O site funciona sozinho com os arquivos de `src/data`. Ligar um CMS **não apaga nada**: o conteúdo
remoto é mesclado por cima do local (`src/content/merge.js`).

| Situação no CMS | Resultado no site |
| --- | --- |
| Item com o mesmo `slug`/`id` de um local | Campos preenchidos substituem; campos vazios mantêm o local (inclusive a foto) |
| Item novo | Entra no site, com página própria e no sitemap no próximo build |
| `active = false` | Sai do site |

O conteúdo entra no HTML no **build** (bom para o Google) e o navegador busca a versão mais nova
ao abrir a página. Para atualizar o HTML ao editar, ligue um webhook do CMS para um
**Deploy Hook** da Vercel (Settings → Git → Deploy Hooks).

## Levar o conteúdo atual para o CMS

```bash
npm run cms:seed   # gera cms/seed/sanity.ndjson e cms/seed/supabase-seed.sql
```

As fotos apontam para o site publicado (`VITE_SITE_URL`), então rode depois do deploy.

## Sanity

1. Crie o projeto (`npm create sanity@latest`) e copie `cms/sanity/schemaTypes` para o Studio.
2. Deixe o dataset público (Settings → API → dataset `production` → Public) e adicione o domínio
   do site em CORS origins.
3. Importe: `npx sanity dataset import cms/seed/sanity.ndjson production`.
4. Na Vercel: `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`.

## Supabase

1. No SQL Editor, rode `cms/supabase/schema.sql` e depois `cms/seed/supabase-seed.sql`.
2. Edite pelo Table Editor. Avaliações só aparecem com `approved = true`.
3. Na Vercel: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (chave anon).

## Avaliações do Google

1. Ache o Place ID do perfil da Garden Garcia no
   [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
2. No Google Cloud, ative a **Places API (New)** e crie uma chave restrita a essa API.
3. Na Vercel: `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` (servidor) e `VITE_GOOGLE_PLACE_ID` (público).

A função `api/google-reviews.js` devolve a nota, o total e até 5 avaliações (limite do Google), com
cache de 12 h. Sem as variáveis, a seção mostra só o convite para avaliar, com o botão
"Avaliar no Google".
