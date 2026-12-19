import SectionContainer from '../SectionContainer';
import { siteInfo, whatsappLink, mapsUrl } from '../../data/siteInfo';
import { useCurrentYear } from '../../utils/buildDate';
import { useContent } from '../../content/ContentContext';
import styles from './styles.module.css';

export default function Footer() {
  const { services } = useContent();
  // Ano do build no HTML estático; o navegador atualiza se o ano mudou
  const currentYear = useCurrentYear();

  return (
    <footer className={styles.footer}>
      <SectionContainer>
        <div className={`${styles.grid} reveal`}>
          {/* Coluna 1: Marca & Filosofia */}
          <div className={styles.brandCol}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                <rect width="32" height="32" rx="8" fill="#256B42"/>
                <path d="M13 25 C8.5 24 6 20.5 5.5 13 C9.5 14.5 12 18.5 13 25 Z"
                      stroke="#F6F4EE" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M16 25 C16 20 16 16 16 12" stroke="#C8E86B" strokeWidth="1.6" strokeLinecap="round"/>
                <path d="M16 15 C16 15 19.5 14 20.5 11 C20.5 8.5 17.5 9.5 16 12 Z" fill="#C8E86B"/>
                <path d="M16 17 C16 17 13 17 12 14.5 C12 12.5 14.5 13.5 16 15 Z" fill="#F6F4EE"/>
                <path d="M19 25 C23.5 24 26 20.5 26.5 13 C22.5 14.5 20 18.5 19 25 Z"
                      stroke="#F6F4EE" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, fontSize: '1.25rem' }}>
                garden<span style={{ color: 'var(--color-semente)' }}>garcia</span>
              </span>
            </div>
            <p className={styles.brandDesc}>
              Paisagismo, jardinagem, limpeza de lotes e quintais, mudas e produtos em {siteInfo.city}/{siteInfo.state} e região.
            </p>
            <div className={styles.terminalBadge}>
              <span>🌿</span>
              <span>{siteInfo.slogan}</span>
            </div>
          </div>

          {/* Coluna 2: Serviços (páginas dedicadas) */}
          <div>
            <div className={styles.columnTitle}>Serviços &amp; Produtos</div>
            <ul className={styles.linkList}>
              {services.map((service) => (
                <li key={service.slug}>
                  <a href={`/servico/${service.slug}`} className={styles.link}>{service.shortTitle}</a>
                </li>
              ))}
              <li><a href="/catalogo" className={styles.link}>Catálogo da loja</a></li>
              <li><a href="/#faq" className={styles.link}>Perguntas frequentes</a></li>
            </ul>
          </div>

          {/* Coluna 3: Redes Sociais */}
          <div>
            <div className={styles.columnTitle}>Redes Sociais</div>
            <ul className={styles.linkList}>
              <li>
                <a href={siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href={siteInfo.threadsUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Threads ↗
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4: WhatsApp */}
          <div>
            <div className={styles.columnTitle}>Fale com a gente</div>
            <div className={styles.emailBox}>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-papel-muted)' }}>
                Peça seu orçamento ou tire dúvidas sobre o seu jardim.
              </p>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.emailLink}>
                WhatsApp {siteInfo.whatsappDisplay}
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-papel-muted)', marginTop: '0.75rem', lineHeight: 1.5 }}
              >
                Loja: {siteInfo.address.street}<br />
                {siteInfo.address.district}, {siteInfo.city}/{siteInfo.state} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé Inferior */}
        <div className={`${styles.bottomBar} reveal delay1`}>
          <div>
            © {currentYear} GARDEN GARCIA. TODOS OS DIREITOS RESERVADOS.
          </div>
          <div className={styles.bottomRight}>
            <span>{siteInfo.city.toUpperCase()} // {siteInfo.state}</span>
            <span>PAISAGISMO &amp; JARDINAGEM</span>
          </div>
        </div>
      </SectionContainer>
    </footer>
  );
}
