import SectionContainer from '../../../../components/SectionContainer';
import { testimonials, exampleTestimonials } from '../../../../data/testimonialsData';
import { siteInfo, whatsappLink } from '../../../../data/siteInfo';
import styles from './styles.module.css';

// Exemplos só aparecem em desenvolvimento (npm run dev) e nunca no site publicado.
const showExamples = import.meta.env.DEV && testimonials.length === 0;
const items = testimonials.length > 0 ? testimonials : showExamples ? exampleTestimonials : [];

function Stars({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? styles.starOn : styles.starOff} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

export default function Depoimentos() {
  const reviewMessage = 'Olá! Sou cliente da Garden Garcia e quero deixar minha avaliação: ';

  return (
    <section id="avaliacoes" className={styles.section}>
      <SectionContainer>
        <div className={`${styles.headerRow} reveal`}>
          <span>QUEM É CLIENTE, AVALIA</span>
          {items.length > 0 && <span className={styles.headerMeta}>{items.length} AVALIAÇÕES</span>}
        </div>

        <h2 className={`${styles.title} reveal`}>
          O jardim fala por si.<br />
          Os clientes também.
        </h2>

        {items.length > 0 && (
          <div className={styles.grid}>
            {items.map((item, index) => (
              <div key={index} className={`reveal delay${(index % 3) + 1}`}>
                <figure className={styles.card}>
                  {showExamples && <span className={styles.exampleTag}>EXEMPLO</span>}
                  <Stars rating={item.rating} />
                  <blockquote className={styles.quote}>“{item.text}”</blockquote>
                  <figcaption className={styles.author}>
                    <span className={styles.avatar} aria-hidden="true">
                      {item.name.trim().charAt(0).toUpperCase()}
                    </span>
                    <span className={styles.authorText}>
                      <span className={styles.authorName}>{item.name}</span>
                      <span className={styles.authorMeta}>{item.service} · {item.city}</span>
                    </span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        )}

        {/* Convite para avaliar: sempre visível */}
        <div className={`${styles.invite} reveal`}>
          <div>
            <h3 className={styles.inviteTitle}>
              {items.length > 0 ? 'Já é cliente? Conte como foi.' : 'Já é cliente? Seja o primeiro a avaliar.'}
            </h3>
            <p className={styles.inviteText}>
              Sua opinião ajuda outras pessoas de {siteInfo.city} a escolherem quem vai cuidar do jardim delas.
            </p>
          </div>
          <div className={styles.inviteActions}>
            <a href={whatsappLink(reviewMessage)} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
              Avaliar pelo WhatsApp
            </a>
            <a href={siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
              Marcar no Instagram ↗
            </a>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
