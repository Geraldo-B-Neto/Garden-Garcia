import SectionContainer from '../../components/SectionContainer';
import { useContent } from '../../content/ContentContext';
import styles from './styles.module.css';

export default function NotFound() {
  const { services } = useContent();

  return (
    <section className={styles.page}>
      <SectionContainer>
        <span className={styles.code}>ERRO 404</span>
        <h1 className={styles.title}>Essa página não brotou.</h1>
        <p className={styles.text}>
          O endereço que você procurou não existe ou mudou de lugar. Veja por onde continuar:
        </p>

        <div className={styles.actions}>
          <a href="/" className="cta-oficial">Ir para o início</a>
          <a href="/catalogo" className={styles.link}>Ver catálogo →</a>
        </div>

        <ul className={styles.list}>
          {services.map((service) => (
            <li key={service.slug}>
              <a href={`/servico/${service.slug}`}>{service.shortTitle}</a>
            </li>
          ))}
        </ul>
      </SectionContainer>
    </section>
  );
}
