import { useRef } from 'react';
import SectionContainer from '../../../../components/SectionContainer';
import { useElementParallax } from '../../../../utils/useParallax';
import BrotoInterativo from '../BrotoInterativo';
import styles from './styles.module.css';

export default function MetodologiaDoBroto() {
  const sectionRef = useRef(null);

  // Múltiplos Parallaxes com diferentes velocidades e direções no fundo das etapas
  const secondaryParallax = useElementParallax(sectionRef, -0.16); // Contra-movimento
  const ringsParallax = useElementParallax(sectionRef, 0.32);
  const seedsParallax = useElementParallax(sectionRef, 0.12);

  const stages = [
    {
      id: '01',
      title: 'SEMENTE',
      cardClass: styles.card01,
      delayClass: 'delay1',
      description: 'Visita técnica e orçamento. Conhecemos o terreno, a luz do sol e o seu estilo antes de plantar qualquer coisa.',
      icon: <span className={styles.seedDot} />,
    },
    {
      id: '02',
      title: 'BROTO',
      cardClass: styles.card02,
      delayClass: 'delay2',
      description: 'Projeto paisagístico. Escolhemos as espécies certas para o clima e desenhamos canteiros, caminhos e gramado.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <path d="M12 22 L12 8" stroke="#14201A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 11 C12 11 18 10 19 5 C19 3 15 3.5 12 7 Z" fill="#14201A" />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'CRESCIMENTO',
      cardClass: styles.card03,
      delayClass: 'delay3',
      description: 'Implantação. Limpeza do lote, preparo e adubação do solo, plantio das mudas e da grama.',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
          <path d="M12 22 L12 5" stroke="#14201A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 9 C12 9 19 8 19 3 C19 1.5 15 2 12 5 Z" fill="#14201A" />
          <path d="M12 13 C12 13 6 13 4 9 C4 7 8 7.5 12 10.5 Z" fill="#14201A" />
        </svg>
      ),
    },
    {
      id: '04',
      title: 'FLORADA',
      cardClass: styles.card04,
      delayClass: 'delay4',
      description: 'Manutenção. Poda, corte de grama, adubação e visitas periódicas para o jardim seguir bonito.',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
          <path d="M12 22 L12 4" stroke="#14201A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 7 C12 7 20 6 20 1 C20 0 16 0.5 12 3.5 Z" fill="#14201A" />
          <path d="M12 12 C12 12 5 12 3 7 C3 5.5 7 6 12 9.5 Z" fill="#14201A" />
          <circle cx="20" cy="1" r="1.8" fill="#14201A" />
          <circle cx="3" cy="7" r="1.8" fill="#14201A" />
        </svg>
      ),
    },
  ];

  return (
    <section id="metodologia" className={styles.section} ref={sectionRef}>
      {/* 1. Anéis Concêntricos de Crescimento no Fundo (Parallax Rápido) */}
      <div
        className={styles.growthRings}
        style={{ transform: `translate3d(0, ${ringsParallax}px, 0)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="190" stroke="#C8E86B" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="200" cy="200" r="140" stroke="#C8E86B" strokeWidth="1" />
          <circle cx="200" cy="200" r="90" stroke="#C8E86B" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="40" stroke="#C8E86B" strokeWidth="1" />
        </svg>
      </div>

      {/* 2. Ramo Secundário à Esquerda (Contra-movimento Parallax) */}
      <div
        className={styles.leafSecondary}
        style={{ transform: `translate3d(0, ${secondaryParallax}px, 0)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 200 300" fill="none">
          <path d="M20 280 Q 90 150 160 20" stroke="#256B42" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M80 160 C80 160 140 140 150 60 C90 70 80 120 80 160 Z" stroke="#C8E86B" strokeWidth="1.8" fill="none" />
        </svg>
      </div>

      {/* 3. Partículas e Sementes Flutuantes no Background */}
      <div
        className={styles.floatingSeeds}
        style={{ transform: `translate3d(0, ${seedsParallax}px, 0)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1200 600" width="100%" height="100%" fill="none" style={{ position: 'absolute', inset: 0 }}>
          <circle cx="150" cy="180" r="3" fill="#C8E86B" opacity="0.6" />
          <circle cx="480" cy="90" r="4" fill="#C8E86B" opacity="0.35" />
          <circle cx="820" cy="220" r="2.5" fill="#C8E86B" opacity="0.5" />
          <circle cx="1050" cy="140" r="5" fill="#256B42" opacity="0.8" />
          <circle cx="920" cy="480" r="3" fill="#C8E86B" opacity="0.4" />
          <circle cx="280" cy="420" r="2" fill="#C8E86B" opacity="0.5" />
        </svg>
      </div>

      {/* 4. Linhas de Código / Coordenadas Técnicas */}
      <div
        className={styles.techCoords}
        style={{ transform: `translate3d(0, ${secondaryParallax * 0.8}px, 0)` }}
        aria-hidden="true"
      >
        <span>GARDEN GARCIA // CICLO DO JARDIM</span>
        <span>ETAPAS [01 SEMENTE → 04 FLORADA]</span>
        <span>PATROCÍNIO · MG · LAT -18.94 · LONG -46.99</span>
      </div>

      <SectionContainer>
        {/* Cabeçalho: texto à esquerda, broto interativo à direita */}
        <div className={styles.headerGrid}>
          <div className={`${styles.headerRow} reveal`}>
            <span className={styles.eyebrow}>
              COMO TRABALHAMOS. CADA JARDIM PASSA PELAS MESMAS<br />
              QUATRO ESTAÇÕES.
            </span>

            <h2 className={styles.title}>
              DA SEMENTE À
              <span className={styles.highlight}>FLORADA.</span>
            </h2>

            <p className={styles.headerHint}>
              Cuidado constante faz o jardim crescer. Experimente: regue o broto até ele florir.
            </p>
          </div>

          <div className={styles.brotoSlot}>
            <BrotoInterativo className={styles.broto} />
          </div>
        </div>

        {/* As 4 Estações com Entrada Escalonada */}
        <div className={styles.stagesGrid}>
          {stages.map((st) => (
            <article key={st.id} className={`${styles.stageCard} ${st.cardClass} reveal ${st.delayClass}`}>
              <div className={styles.cardTop}>
                <span className={styles.stageNumber}>{st.id}</span>
                <div className={styles.stageIconBox}>{st.icon}</div>
              </div>
              <div className={styles.cardBottom}>
                <h3 className={styles.stageTitle}>{st.title}</h3>
                <p className={styles.stageDescription}>{st.description}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
