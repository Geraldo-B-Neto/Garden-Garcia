import { useState } from 'react';
import SectionContainer from '../SectionContainer';
import Button from '../Button';
import { isMuted, toggleAudioMute, playSproutPopSound } from '../../utils/soundEffects';
import { whatsappLink } from '../../data/siteInfo';
import styles from './styles.module.css';

const NAV_ITEMS = [
  { href: '/', label: 'Início' },
  { href: '/#servicos', label: 'Serviços & Produtos' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/#metodologia', label: 'Como Trabalhamos' },
  { href: '/#avaliacoes', label: 'Avaliações' },
  { href: '/#loja', label: 'Visite a Loja' },
  { href: '/#calendario', label: 'Calendário do Jardim' },
  { href: '/#diario', label: 'Dicas & Curiosidades' },
  { href: '/#faq', label: 'Perguntas Frequentes' },
  { href: '/contato', label: 'Contato' },
];

export default function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [muted, setMuted] = useState(isMuted());

  const toggleNav = () => setIsNavOpen(!isNavOpen);
  const closeNav = () => setIsNavOpen(false);

  const handleToggleSound = () => {
    const nextMuted = toggleAudioMute();
    setMuted(nextMuted);
    if (!nextMuted) {
      playSproutPopSound();
    }
  };

  return (
    <header className={styles.headerWrapper}>
      <SectionContainer>
        <div className={styles.topBar}>
          {/* Logotipo: broto entre folhas + gardengarcia */}
          <a href="/" className={styles.logoLink} aria-label="Garden Garcia - Página Inicial">
            <svg viewBox="0 0 212 42" fill="none" className={styles.logoSvg}>
              {/* Folha Esquerda */}
              <path d="M17 36 C8 34 3 27 2 12 C10 15 15 23 17 36 Z"
                    stroke="#14201A" strokeWidth="2.2" strokeLinejoin="round"/>

              {/* Broto Central 🌱 */}
              <path d="M21 36 C21 28 21 22 21 14" stroke="#256B42" strokeWidth="2.4" strokeLinecap="round"/>
              <path d="M21 20 C21 20 27.5 19 29 13.5 C29 9 23.5 11 21 15 Z" fill="#256B42"/>
              <path d="M21 23 C21 23 15.5 23 14 18.5 C14 15 18 16.5 21 19 Z" fill="#256B42"/>

              {/* Folha Direita */}
              <path d="M25 36 C34 34 39 27 40 12 C32 15 27 23 25 36 Z"
                    stroke="#14201A" strokeWidth="2.2" strokeLinejoin="round"/>

              {/* Texto: gardengarcia em Space Grotesk */}
              <text x="50" y="27" fill="#14201A" fontFamily="'Space Grotesk', sans-serif" fontSize="22" fontWeight="500" letterSpacing="-0.03em">
                garden<tspan fill="#256B42">garcia</tspan>
              </text>
            </svg>
          </a>

          {/* Controles da Direita: Equalizador de Áudio & Menu Hambúrguer */}
          <div className={styles.rightControls}>
            <button
              type="button"
              className={styles.soundButton}
              onClick={handleToggleSound}
              title={muted ? "Ativar efeitos sonoros" : "Desativar efeitos sonoros"}
              aria-label={muted ? "Ativar efeitos sonoros" : "Desativar efeitos sonoros"}
            >
              <span className={styles.soundBars} aria-hidden="true">
                <span className={`${styles.eqBar} ${styles.eqBar1} ${muted ? styles.eqBarMuted : ''}`} />
                <span className={`${styles.eqBar} ${styles.eqBar2} ${muted ? styles.eqBarMuted : ''}`} />
                <span className={`${styles.eqBar} ${styles.eqBar3} ${muted ? styles.eqBarMuted : ''}`} />
              </span>
              <span className={styles.soundText}>{muted ? 'ÁUDIO OFF' : 'ÁUDIO ON'}</span>
            </button>

            <button
              type="button"
              className={styles.menuButton}
              onClick={toggleNav}
              aria-label="Abrir Menu de Navegação"
              aria-expanded={isNavOpen}
            >
              <span className={styles.bar}></span>
              <span className={styles.bar}></span>
            </button>
          </div>
        </div>
      </SectionContainer>

      {/* Drawer Overlay */}
      <div
        className={`${styles.navOverlay} ${isNavOpen ? styles.open : ''}`}
        onClick={closeNav}
        aria-hidden={!isNavOpen}
      />

      {/* Drawer Lateral */}
      <nav className={`${styles.navDrawer} ${isNavOpen ? styles.open : ''}`}>
        <div className={styles.drawerHeader}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-semente)' }}>
            MENU · GARDEN GARCIA
          </span>
          <button className={styles.drawerClose} onClick={closeNav} aria-label="Fechar Menu">
            ✕
          </button>
        </div>

        <ul className={styles.navList}>
          {NAV_ITEMS.map((item, i) => (
            <li key={item.href}>
              <a href={item.href} className={styles.navItem} onClick={closeNav}>
                <span>{String(i + 1).padStart(2, '0')}. {item.label}</span>
                <span>→</span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.drawerFooter}>
          <p style={{ marginBottom: '1.25rem', color: 'var(--color-papel)', lineHeight: '1.5' }}>
            Pronto para transformar seu quintal em um jardim bonito e bem cuidado?
          </p>
          <Button
            variant="primary"
            as="a"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeNav}
          >
            Pedir Orçamento
          </Button>
        </div>
      </nav>
    </header>
  );
}
