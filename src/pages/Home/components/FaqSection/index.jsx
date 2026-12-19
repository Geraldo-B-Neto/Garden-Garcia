import SectionContainer from '../../../../components/SectionContainer';
import Accordion from '../../../../components/Accordion';
import { faqData } from '../../../../data/faqData';
import { whatsappLink } from '../../../../data/siteInfo';
import styles from './styles.module.css';

// Dados estruturados para o Google exibir as perguntas nos resultados de busca
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function FaqSection() {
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
            <Accordion items={faqData} />
          </div>
        </div>
      </SectionContainer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
