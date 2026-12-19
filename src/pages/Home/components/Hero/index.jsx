import { useState, useEffect } from 'react';
import SectionContainer from '../../../../components/SectionContainer';
import { useBrasiliaClock } from '../../../../utils/timeZone';
import { useScrollPosition } from '../../../../utils/useParallax';
import { siteInfo, whatsappLink } from '../../../../data/siteInfo';
import heroImage from '../../../../assets/garden/hero-jardim.jpg';
import styles from './styles.module.css';

export default function Hero() {
  const { time } = useBrasiliaClock();
  const scrollY = useScrollPosition();
  const [isEntered, setIsEntered] = useState(false);

  // Parallax suave da foto dentro da moldura
  const photoParallax = Math.min(scrollY * 0.12, 90);

  // Entrada em cascata ao abrir a página
  useEffect(() => {
    const enterTimer = setTimeout(() => setIsEntered(true), 100);
    return () => clearTimeout(enterTimer);
  }, []);

  return (
    <section id="hero" className={`${styles.heroSection} ${isEntered ? styles.entered : ''}`}>
      <SectionContainer className={styles.heroInner}>
        {/* 1. Manifesto, serviços e chamadas */}
        <div className={styles.heroTopArea}>
          <h1 className={styles.manifestoBlock}>
            <span className={styles.manifestoPara}>
              Plantar um jardim é<br className={styles.desktopBreak} /> acreditar no futuro.
            </span>
            <span className={`${styles.manifestoPara} ${styles.manifestoAccent}`}>
              Começando pelo seu quintal.
            </span>
          </h1>

          <div className={styles.asideBlock}>
            <p className={styles.servicesBlock}>
              PAISAGISMO · JARDINAGEM · LIMPEZA DE LOTES E QUINTAIS · LOJA DE MUDAS E FLORES EM {siteInfo.city.toUpperCase()}/{siteInfo.state}
            </p>
            <div className={styles.ctaRow}>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="cta-oficial">
                Pedir orçamento
              </a>
              <a href="#/catalogo" className={styles.btnOutline}>
                Ver catálogo →
              </a>
            </div>
          </div>
        </div>

        {/* 2. Foto real em destaque */}
        <div className={styles.photoStage}>
          <img
            src={heroImage}
            alt="Jardim residencial florido com gramado, canteiros coloridos e árvores em frente a uma casa"
            className={styles.photo}
            style={{ transform: `translate3d(0, ${photoParallax}px, 0) scale(1.12)` }}
            fetchPriority="high"
          />
          <div className={styles.photoShade} aria-hidden="true" />

          {/* Informações sobre a foto */}
          <div className={styles.bottomInfoRow}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.infoChip}>
              <span className={styles.infoKey}>WHATSAPP</span>
              <span>{siteInfo.whatsappDisplay}</span>
            </a>

            <div className={`${styles.infoChip} ${styles.infoChipRight}`}>
              <span className={styles.infoKey}>{siteInfo.city.toUpperCase()} · {siteInfo.state}</span>
              <span>{time}</span>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
