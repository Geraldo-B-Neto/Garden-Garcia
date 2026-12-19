import SectionContainer from '../../../../components/SectionContainer';
import Accordion from '../../../../components/Accordion';
import { useContent } from '../../../../content/ContentContext';
import { whatsappLink } from '../../../../data/siteInfo';
import styles from './styles.module.css';

export default function FaqSection() {
  // O FAQPage (dados estruturados) é gerado no <head> por src/seo/seo.js
  const { faq } = useContent();

  return (
    <section id="faq" className={styles.section}>
      <SectionContainer>
        <div className={styles.grid}>
          <div className={`${styles.side} reveal`}>
            <span className={styles.eyebrow}>PERGUNTAS FREQUENTES</span>
            <h2 className={styles.title}>Dúvidas sobre o seu jardim?</h2>
            <p className={styles.lead}>
              Reunimos as perguntas que mais recebemos. Não encontrou a sua? Pergunte direto para a gente.
            </p>
            <a
              href={whatsappLink('Olá! Tenho uma dúvida sobre jardinagem:')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.askButton}
            >
              Perguntar no WhatsApp
            </a>
          </div>

          <div className="reveal delay1">
            <Accordion items={faq} />
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
