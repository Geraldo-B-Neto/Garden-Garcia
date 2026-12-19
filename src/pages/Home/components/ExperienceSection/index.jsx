import SectionContainer from '../../../../components/SectionContainer';
import jardineiroImage from '../../../../assets/garden/jardineiro-gramado.jpg';
import styles from './styles.module.css';

export default function ExperienceSection() {
  return (
    <section className={styles.section}>
      <SectionContainer>
        {/* Título Principal com Efeito Text Split (Desliza suavemente de dentro da máscara) */}
        <h2 className={`${styles.heading} splitText reveal`}>
          <span className="splitLine">
            <span className="splitLineInner">Cuidamos de jardins que</span>
          </span>
          <span className="splitLine">
            <span className="splitLineInner">crescem com a sua casa e florescem o ano inteiro</span>
          </span>
        </h2>

        {/* Grid de Conteúdo */}
        <div className={styles.contentGrid}>
          {/* Coluna da Esquerda */}
          <div className={`${styles.leftCol} reveal delay1`}>
            <p className={styles.description}>
              Desde 2021 a Garden Garcia cuida de jardins em Patrocínio. Fazemos paisagismo, plantio, manutenção e limpeza de lotes e quintais, e temos loja física no bairro São Vicente com mudas, flores e produtos para o seu jardim.
            </p>

            <a href="/#metodologia" className={styles.aboutLink}>
              VEJA COMO TRABALHAMOS <span>→</span>
            </a>
          </div>

          {/* Coluna da Direita: Foto com Escala Suave */}
          <div className={`${styles.mediaBox} revealScale delay2`}>
            <img
              src={jardineiroImage}
              alt="Jardineiro aparando a grama de um jardim residencial"
              className={styles.mediaImage}
              loading="lazy"
            />
            <span className={styles.mediaLabel}>EQUIPE EM CAMPO</span>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
