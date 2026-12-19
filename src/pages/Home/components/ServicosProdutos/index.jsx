import SectionContainer from '../../../../components/SectionContainer';
import { useContent } from '../../../../content/ContentContext';
import { playSproutPopSound } from '../../../../utils/soundEffects';
import styles from './styles.module.css';

const delayClasses = ['delay1', 'delay2', 'delay1', 'delay2', 'delay3'];

export default function ServicosProdutos() {
  const { services: servicesData } = useContent();
  return (
    <section id="servicos" className={styles.section}>
      <SectionContainer>
        <div className={`${styles.headerRow} reveal`}>
          <span className={styles.eyebrow}>SERVIÇOS &amp; PRODUTOS</span>
          <span className={styles.count}>{servicesData.length} FRENTES DE TRABALHO</span>
        </div>

        <div className={`${styles.intro} reveal`}>
          <h2 className={styles.title}>
            Do projeto ao vaso:<br />
            tudo para o seu jardim<br />
            em um só lugar.
          </h2>
          <p className={styles.lead}>
            Projetamos, plantamos e cuidamos de jardins. Também limpamos lotes e quintais e temos loja com mudas, flores e produtos. Escolha um serviço para ver os detalhes.
          </p>
        </div>

        <div className={styles.grid}>
          {servicesData.map((service, index) => (
            <div
              key={service.slug}
              className={`${styles.cell} ${index === 0 ? styles.cardWide : ''} reveal ${delayClasses[index] || ''}`}
            >
            <a
              href={`/servico/${service.slug}`}
              className={`${styles.card} ${service.kind === 'produto' ? styles.cardProduct : ''}`}
              onClick={() => playSproutPopSound()}
            >
              <div className={styles.media}>
                <img src={service.image} alt={service.imageAlt} className={styles.image} loading="lazy" />
                <span className={styles.badge}>
                  {service.kind === 'produto' ? 'LOJA' : `SERVIÇO ${service.number}`}
                </span>
              </div>

              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{service.shortTitle}</h3>
                <p className={styles.cardText}>{service.summary}</p>
                <span className={styles.more}>
                  {service.kind === 'produto' ? 'CONHECER A LOJA' : 'VER DETALHES'} <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
            </div>
          ))}
        </div>

        {/* Atalho para o catálogo da loja */}
        <div className={`${styles.catalogBanner} reveal`}>
          <div>
            <span className={styles.catalogEyebrow}>CATÁLOGO DA LOJA</span>
            <p className={styles.catalogTitle}>Mudas, flores, cactos, hortaliças e insumos.</p>
            <p className={styles.catalogText}>Filtre por categoria ou pela luz do seu espaço e monte uma lista para consultar pelo WhatsApp.</p>
          </div>
          <a href="/catalogo" className={styles.catalogBtn}>
            Ver catálogo <span aria-hidden="true">→</span>
          </a>
        </div>
      </SectionContainer>
    </section>
  );
}
