import SectionContainer from '../../../../components/SectionContainer';
import { exampleTestimonials, showExampleTestimonials } from '../../../../data/testimonialsData';
import { siteInfo, whatsappLink, mapsUrl } from '../../../../data/siteInfo';
import { useContent } from '../../../../content/ContentContext';
import { useGoogleReviews, googleWriteReviewUrl } from '../../../../content/useGoogleReviews';
import styles from './styles.module.css';

function Stars({ rating }) {
  const rounded = Math.round(rating);
  return (
    <span className={styles.stars} role="img" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rounded ? styles.starOn : styles.starOff} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

/**
 * Avaliações: junta as do Google (buscadas em tempo real) com as cadastradas no site/CMS.
 * Nada é inventado: sem avaliações reais, a seção mostra só o convite para avaliar.
 */
export default function Depoimentos() {
  const { testimonials } = useContent();
  const google = useGoogleReviews();

  const googleItems = (google?.reviews || [])
    .filter((r) => r.text)
    .map((r) => ({
      key: r.id,
      source: 'google',
      name: r.author,
      nameUrl: r.authorUrl,
      photo: r.authorPhoto,
      rating: r.rating,
      text: r.text,
      meta: r.relativeTime,
    }));

  const localItems = testimonials.map((t, i) => ({
    key: t.id || `local-${i}`,
    source: 'site',
    name: t.name,
    rating: t.rating,
    text: t.text,
    meta: [t.service, t.city].filter(Boolean).join(' · '),
  }));

  // Mockups (com etiqueta EXEMPLO) só enquanto não existir nenhuma avaliação real
  const realItems = [...googleItems, ...localItems];
  const showExamples = (showExampleTestimonials || import.meta.env.DEV) && realItems.length === 0;
  const items = showExamples
    ? exampleTestimonials.map((t, i) => ({ key: `ex-${i}`, source: 'example', name: t.name, rating: t.rating, text: t.text, meta: `${t.service} · ${t.city}` }))
    : realItems;

  const hasGoogleSummary = google?.rating && google?.total > 0;
  const googlePageUrl = google?.mapsUrl || mapsUrl;
  const reviewMessage = 'Olá! Sou cliente da Garden Garcia e quero deixar minha avaliação: ';

  return (
    <section id="avaliacoes" className={styles.section}>
      <SectionContainer>
        <div className={`${styles.headerRow} reveal`}>
          <span>QUEM É CLIENTE, AVALIA</span>
          {hasGoogleSummary ? (
            <a href={googlePageUrl} target="_blank" rel="noopener noreferrer" className={styles.googleSummary}>
              <span className={styles.googleRating}>★ {google.rating.toFixed(1).replace('.', ',')}</span>
              <span>{google.total} {google.total === 1 ? 'AVALIAÇÃO' : 'AVALIAÇÕES'} NO GOOGLE ↗</span>
            </a>
          ) : (
            items.length > 0 && (
              <span className={styles.headerMeta}>
                {showExamples ? 'EXEMPLOS DE AVALIAÇÃO' : `${items.length} AVALIAÇÕES`}
              </span>
            )
          )}
        </div>

        <h2 className={`${styles.title} reveal`}>
          O jardim fala por si.<br />
          Os clientes também.
        </h2>

        {items.length > 0 && (
          // Sem .reveal: as avaliações do Google chegam depois do carregamento da página
          <ul className={styles.grid}>
            {items.map((item, index) => (
              <li key={item.key} className={styles.cell} style={{ animationDelay: `${(index % 3) * 90}ms` }}>
                <figure className={styles.card}>
                  {item.source === 'example' && <span className={styles.exampleTag}>EXEMPLO</span>}
                  {item.source === 'google' && <span className={styles.sourceTag}>GOOGLE</span>}
                  <Stars rating={item.rating} />
                  <blockquote className={styles.quote}>“{item.text}”</blockquote>
                  <figcaption className={styles.author}>
                    {item.photo ? (
                      <img
                        src={item.photo}
                        alt=""
                        className={styles.avatarImg}
                        width="40"
                        height="40"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className={styles.avatar} aria-hidden="true">
                        {item.name.trim().charAt(0).toUpperCase()}
                      </span>
                    )}
                    <span className={styles.authorText}>
                      {item.nameUrl ? (
                        <a href={item.nameUrl} target="_blank" rel="noopener noreferrer nofollow" className={styles.authorName}>
                          {item.name}
                        </a>
                      ) : (
                        <span className={styles.authorName}>{item.name}</span>
                      )}
                      {item.meta && <span className={styles.authorMeta}>{item.meta}</span>}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        {showExamples && (
          <p className={styles.googleNote}>
            Avaliações ilustrativas, só para mostrar como a seção vai ficar. As avaliações reais dos clientes
            no Google entram aqui automaticamente.
          </p>
        )}

        {googleItems.length > 0 && (
          <p className={styles.googleNote}>
            Avaliações publicadas no Google.{' '}
            <a href={googlePageUrl} target="_blank" rel="noopener noreferrer">Ver todas no Google ↗</a>
          </p>
        )}

        {/* Convite para avaliar: sempre visível */}
        <div className={`${styles.invite} reveal`}>
          <div>
            <h3 className={styles.inviteTitle}>
              {items.length > 0 && !showExamples ? 'Já é cliente? Conte como foi.' : 'Já é cliente? Seja o primeiro a avaliar.'}
            </h3>
            <p className={styles.inviteText}>
              Sua opinião ajuda outras pessoas de {siteInfo.city} a escolherem quem vai cuidar do jardim delas.
            </p>
          </div>
          <div className={styles.inviteActions}>
            <a
              href={googleWriteReviewUrl || googlePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Avaliar no Google
            </a>
            <a href={whatsappLink(reviewMessage)} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
              Avaliar pelo WhatsApp ↗
            </a>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
