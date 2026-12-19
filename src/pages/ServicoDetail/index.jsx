import { useEffect } from 'react';
import SectionContainer from '../../components/SectionContainer';
import Accordion from '../../components/Accordion';
import CtaSection from '../../components/CtaSection';
import { servicesData, getServiceBySlug } from '../../data/servicesData';
import { siteInfo, whatsappLink, mapsUrl } from '../../data/siteInfo';
import styles from './styles.module.css';

export default function ServicoDetail({ slug }) {
  const service = getServiceBySlug(slug) ?? servicesData[0];
  const index = servicesData.indexOf(service);
  const prev = servicesData[(index - 1 + servicesData.length) % servicesData.length];
  const next = servicesData[(index + 1) % servicesData.length];
  const others = servicesData.filter((s) => s.slug !== service.slug);
  const isProduct = service.kind === 'produto';

  // Título da aba do navegador por página
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${service.title} · ${siteInfo.name} · ${siteInfo.city}/${siteInfo.state}`;
    return () => {
      document.title = previousTitle;
    };
  }, [service]);

  return (
    <article className={styles.page}>
      <SectionContainer>
        {/* Navegação superior */}
        <nav className={styles.topNav} aria-label="Navegação do serviço">
          <a href="#servicos" className={styles.backLink}>← TODOS OS SERVIÇOS</a>
          <span className={styles.crumb}>
            {isProduct ? 'LOJA' : `SERVIÇO ${service.number} / 0${servicesData.filter((s) => s.kind === 'servico').length}`}
          </span>
        </nav>

        {/* Cabeçalho */}
        <header className={`${styles.header} reveal`}>
          <span className={styles.eyebrow} style={{ backgroundColor: service.accent }}>
            {isProduct ? 'PRODUTOS' : 'SERVIÇO'}
          </span>
          <h1 className={styles.title}>{service.title}</h1>
          <p className={styles.tagline}>{service.tagline}</p>

          <div className={styles.headerActions}>
            <a
              href={whatsappLink(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-oficial"
            >
              {isProduct ? 'Consultar disponibilidade' : 'Pedir orçamento'}
            </a>
            {isProduct ? (
              <>
                <a href="#/catalogo" className={styles.btnOutline}>
                  Ver catálogo →
                </a>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>
                  Como chegar na loja ↗
                </a>
              </>
            ) : (
              <button
                type="button"
                className={styles.btnOutline}
                onClick={() => document.getElementById('incluso')?.scrollIntoView({ behavior: 'smooth' })}
              >
                O que está incluso ↓
              </button>
            )}
          </div>
        </header>

        {/* Foto principal */}
        <figure className={`${styles.hero} revealScale`}>
          <img src={service.image} alt={service.imageAlt} className={styles.heroImage} />
        </figure>

        {/* Introdução */}
        <section className={styles.introGrid}>
          <h2 className={`${styles.sectionLabel} reveal`}>SOBRE {isProduct ? 'A LOJA' : 'O SERVIÇO'}</h2>
          <div className={`${styles.introText} reveal delay1`}>
            {service.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* Produtos (somente na loja) */}
        {isProduct && service.products && (
          <section className={styles.block}>
            <div className={`${styles.blockHeader} reveal`}>
              <h2 className={styles.blockTitle}>O que você encontra na loja</h2>
              <p className={styles.blockNote}>O estoque varia conforme a época. Confirme a disponibilidade pelo WhatsApp.</p>
            </div>
            <div className={styles.productGrid}>
              {service.products.map((product, i) => (
                <div key={product.name} className={`reveal delay${(i % 3) + 1}`}>
                  <div className={styles.productCard}>
                    <img src={product.image} alt="" className={styles.productImage} loading="lazy" />
                    <div className={styles.productBody}>
                      <h3 className={styles.productName}>{product.name}</h3>
                      <p className={styles.productText}>{product.description}</p>
                      <div className={styles.productLinks}>
                        {product.catalogCategory && (
                          <a href={`#/catalogo/${product.catalogCategory}`} className={styles.productLink}>
                            VER NO CATÁLOGO →
                          </a>
                        )}
                        <a
                          href={whatsappLink(`Olá! Vocês têm ${product.name.toLowerCase()} disponíveis?`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.productLinkMuted}
                        >
                          CONSULTAR ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Incluso + Ideal para */}
        <section id="incluso" className={styles.twoCols}>
          <div className={`${styles.listCard} reveal`}>
            <h2 className={styles.listTitle}>{isProduct ? 'Na loja você encontra' : 'O que está incluso'}</h2>
            <ul className={styles.checkList}>
              {service.included.map((item) => (
                <li key={item}>
                  <span className={styles.check} aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.listCard} ${styles.listCardTinted} reveal delay1`} style={{ backgroundColor: service.accent }}>
            <h2 className={styles.listTitle}>Ideal para</h2>
            <ul className={styles.checkList}>
              {service.idealFor.map((item) => (
                <li key={item}>
                  <span className={styles.leaf} aria-hidden="true">🌿</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Como funciona */}
        <section className={styles.block}>
          <div className={`${styles.blockHeader} reveal`}>
            <h2 className={styles.blockTitle}>{isProduct ? 'Como comprar' : 'Como funciona'}</h2>
          </div>
          <ol className={styles.steps}>
            {service.steps.map((step, i) => (
              <li key={step.title} className={`${styles.step} reveal delay${i + 1}`}>
                <span className={styles.stepNumber}>0{i + 1}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Galeria */}
        <section className={styles.gallery} aria-label="Fotos">
          {service.gallery.map((photo, i) => (
            <figure key={photo.alt} className={`${styles.galleryItem} ${i === 0 ? styles.galleryWide : ''} revealScale delay${i + 1}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </section>

        {/* Perguntas */}
        <section className={styles.faqGrid}>
          <h2 className={`${styles.blockTitle} reveal`}>Perguntas sobre {service.shortTitle.toLowerCase()}</h2>
          <div className="reveal delay1">
            <Accordion items={service.faq} />
          </div>
        </section>

        {/* Outros serviços */}
        <section className={styles.block}>
          <div className={`${styles.blockHeader} reveal`}>
            <h2 className={styles.blockTitle}>Outros serviços e produtos</h2>
          </div>
          <div className={styles.othersGrid}>
            {others.map((other) => (
              <a key={other.slug} href={`#/servico/${other.slug}`} className={styles.otherCard}>
                <img src={other.image} alt="" className={styles.otherImage} loading="lazy" />
                <span className={styles.otherLabel}>{other.kind === 'produto' ? 'LOJA' : `SERVIÇO ${other.number}`}</span>
                <span className={styles.otherTitle}>{other.shortTitle} →</span>
              </a>
            ))}
          </div>
        </section>

        {/* Anterior / Próximo */}
        <nav className={styles.pagination} aria-label="Navegar entre serviços">
          <a href={`#/servico/${prev.slug}`} className={styles.pageLink}>
            <span className={styles.pageLabel}>← ANTERIOR</span>
            <span className={styles.pageTitle}>{prev.shortTitle}</span>
          </a>
          <a href={`#/servico/${next.slug}`} className={`${styles.pageLink} ${styles.pageNext}`}>
            <span className={styles.pageLabel}>PRÓXIMO →</span>
            <span className={styles.pageTitle}>{next.shortTitle}</span>
          </a>
        </nav>
      </SectionContainer>

      {/* CTA oficial (mesma seção do fim da Home) */}
      <CtaSection
        whatsappMessage={service.whatsappMessage}
        buttonLabel={isProduct ? 'CONSULTAR NO WHATSAPP' : 'PEDIR ORÇAMENTO'}
      />
    </article>
  );
}
