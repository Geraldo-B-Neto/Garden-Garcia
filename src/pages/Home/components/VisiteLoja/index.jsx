import SectionContainer from '../../../../components/SectionContainer';
import { siteInfo, mapsUrl, mapsEmbedUrl, whatsappLink } from '../../../../data/siteInfo';
import lojaImage from '../../../../assets/garden/loja-flores.jpg';
import styles from './styles.module.css';

export default function VisiteLoja() {
  const stats = [
    { value: `${siteInfo.foundedYear}`, label: `Cuidando de jardins em ${siteInfo.city} desde ${siteInfo.foundedYear}` },
    { value: siteInfo.instagramFollowers, label: 'Seguidores acompanhando o nosso trabalho no Instagram' },
    { value: '4 serviços', label: 'Paisagismo, plantio, manutenção e limpeza, além da loja de plantas' },
  ];

  return (
    <section id="loja" className={styles.section}>
      <SectionContainer>
        <div className={`${styles.headerRow} reveal`}>
          <span>VISITE A LOJA</span>
          <span className={styles.headerMeta}>{siteInfo.city.toUpperCase()} · {siteInfo.state}</span>
        </div>

        <div className={styles.grid}>
          {/* Coluna de texto */}
          <div className={`${styles.infoCol} reveal`}>
            <h2 className={styles.title}>
              Passe na loja e leve<br />
              o verde para casa.
            </h2>
            <p className={styles.lead}>
              Mudas, flores, vasos, terra e adubos, com orientação de quem trabalha com jardins todos os dias.
            </p>

            <dl className={styles.details}>
              <div className={styles.detail}>
                <dt>Endereço</dt>
                <dd>
                  {siteInfo.address.street}<br />
                  {siteInfo.address.district}, {siteInfo.city}/{siteInfo.state}
                </dd>
              </div>
              <div className={styles.detail}>
                <dt>Horário</dt>
                <dd>Consulte pelo WhatsApp antes de vir</dd>
              </div>
              <div className={styles.detail}>
                <dt>WhatsApp</dt>
                <dd>{siteInfo.whatsappDisplay}</dd>
              </div>
            </dl>

            <div className={styles.actions}>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.btnDark}>
                Como chegar ↗
              </a>
              <a href={whatsappLink('Olá! Queria saber o horário da loja e o que tem disponível.')} target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>
                Falar no WhatsApp
              </a>
              <a href="#/catalogo" className={styles.textLink}>
                Ver catálogo →
              </a>
            </div>
          </div>

          {/* Coluna visual: foto + mapa */}
          <div className={`${styles.visualCol} revealScale delay1`}>
            <img src={lojaImage} alt="Loja com flores e plantas em vasos" className={styles.photo} loading="lazy" />
            <div className={styles.mapWrap}>
              <iframe
                title={`Mapa da loja ${siteInfo.name}`}
                src={mapsEmbedUrl}
                className={styles.map}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Números */}
        <div className={styles.stats}>
          {stats.map((s, i) => (
            <div key={s.label} className={`${styles.stat} reveal delay${i + 1}`}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
