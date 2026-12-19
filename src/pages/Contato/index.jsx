import { useState } from 'react';
import SectionContainer from '../../components/SectionContainer';
import Button from '../../components/Button';
import { siteInfo, whatsappLink, mapsUrl } from '../../data/siteInfo';
import { useContent } from '../../content/ContentContext';
import styles from './styles.module.css';

export default function Contato() {
  const { services: servicesData } = useContent();
  const [submitted, setSubmitted] = useState(false);

  // Monta a mensagem e abre a conversa no WhatsApp já preenchida
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      `Olá, Garden Garcia! Meu nome é ${data.get('name')}.`,
      `Serviço: ${data.get('service')}`,
      `Bairro/cidade: ${data.get('location')}`,
      '',
      `${data.get('message')}`,
    ].join('\n');

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className={styles.section}>
      <SectionContainer>
        <div className={styles.grid}>
          {/* Lado Esquerdo: Info de Contato */}
          <div>
            <h1 className={styles.title}>Vamos plantar um jardim juntos?</h1>
            <p className={styles.subtitle}>
              Conte o que você precisa: um projeto de paisagismo, manutenção do jardim, limpeza de lote ou quintal, ou mudas e produtos. A mensagem segue direto para o nosso WhatsApp.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>WhatsApp</span>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.infoValue}>
                  {siteInfo.whatsappDisplay}
                </a>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Instagram</span>
                <a href={siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className={styles.infoValue}>
                  {siteInfo.instagramHandle}
                </a>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Loja</span>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.infoValue}>
                  {siteInfo.address.street} - {siteInfo.address.district}, {siteInfo.city}/{siteInfo.state}
                </a>
              </div>
            </div>
          </div>

          {/* Lado Direito: Formulário */}
          <div>
            {submitted ? (
              <div style={{
                background: 'var(--color-etapa-crescimento)',
                padding: '2.5rem',
                borderRadius: 'var(--radius-2xl)',
                border: '1px solid rgba(20, 32, 26, 0.1)',
                textAlign: 'center',
              }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Quase lá!</h3>
                <p style={{ color: 'var(--color-tinta-muted)', marginBottom: '1.5rem' }}>
                  Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar e logo retornamos para combinar a visita.
                </p>
                <Button variant="dark" onClick={() => setSubmitted(false)}>
                  Enviar outra mensagem
                </Button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="name">Seu nome</label>
                  <input className={styles.input} id="name" name="name" type="text" required placeholder="Ex: Ana Silva" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="location">Bairro / cidade</label>
                  <input className={styles.input} id="location" name="location" type="text" required placeholder="Ex: Centro, Patrocínio" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="service">Serviço desejado</label>
                  <select className={styles.input} id="service" name="service" defaultValue={servicesData[0].title}>
                    {servicesData.map((service) => (
                      <option key={service.slug} value={service.title}>{service.title}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="message">Conte sobre o seu espaço</label>
                  <textarea
                    className={styles.textarea}
                    id="message"
                    name="message"
                    required
                    placeholder="Tamanho aproximado da área, o que você imagina para o jardim, se tem sol o dia todo..."
                  ></textarea>
                </div>

                <Button variant="primary" size="lg" type="submit">
                  Enviar pelo WhatsApp
                </Button>
              </form>
            )}
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
