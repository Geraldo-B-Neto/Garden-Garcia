import { useEffect } from 'react';
import SectionContainer from '../../components/SectionContainer';
import { postsData } from '../../data/postsData';
import styles from './styles.module.css';

export default function ArticleDetail({ articleId }) {
  // Localiza o artigo pelo ID ou utiliza o primeiro por padrão
  const articleIndex = postsData.findIndex((p) => p.id === articleId);
  const article = articleIndex !== -1 ? postsData[articleIndex] : postsData[0];

  const prevArticle = articleIndex > 0 ? postsData[articleIndex - 1] : postsData[postsData.length - 1];
  const nextArticle = articleIndex < postsData.length - 1 ? postsData[articleIndex + 1] : postsData[0];

  // Rola ao topo suavemente ao entrar
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [articleId]);

  const handleBackToDiary = () => {
    window.location.hash = '#diario';
  };

  const handleNavigateToArticle = (id) => {
    window.location.hash = `#/artigo/${id}`;
  };

  const getTagClass = (variant) => {
    switch (variant) {
      case 'processo': return styles.tagProcesso;
      case 'codigo': return styles.tagCodigo;
      case 'design': return styles.tagDesign;
      case 'novidades': default: return styles.tagNovidades;
    }
  };

  return (
    <article className={styles.articlePage}>
      {/* Motion Line de Adentrar no Topo da Página */}
      <div className={styles.entranceMotionLineTrack}>
        <div className={styles.entranceMotionLine} />
      </div>

      <SectionContainer>
        {/* Barra de Navegação Superior / Breadcrumb */}
        <nav className={styles.topNav} aria-label="Navegação do Artigo">
          <button
            type="button"
            onClick={handleBackToDiary}
            className={styles.backButton}
          >
            ← VOLTAR ÀS DICAS
          </button>

          <div className={styles.navMetaRight}>
            <span className={`${styles.tag} ${getTagClass(article.tagVariant)}`}>
              {article.tag}
            </span>
            <span className={styles.readTimeText}>{article.readTime} DE LEITURA</span>
          </div>
        </nav>

        {/* Cabeçalho do Artigo */}
        <header className={styles.header}>
          <div className={styles.metaRow}>
            <span className={styles.metaDate}>{article.date}</span>
            <span className={styles.metaSeparator}>//</span>
            <span className={styles.metaAuthor}>{article.author}</span>
          </div>

          <h1 className={styles.articleTitle}>
            {article.title}
          </h1>

          <p className={styles.articleSubtitle}>
            {article.subtitle}
          </p>
        </header>

        {/* Imagem Hero Panorâmica (Disposição Ampla) */}
        {article.heroImage && (
          <figure className={styles.heroFigure}>
            <div
              className={styles.heroMediaBox}
              style={{ backgroundColor: article.heroImage.accentColor }}
            >
              {article.heroImage.image && (
                <img src={article.heroImage.image} alt="" className={styles.coverImage} />
              )}
              <div className={`${styles.mediaOverlayBadge} ${styles.aboveImage}`}>
                {article.heroImage.badge}
              </div>
              <span className={`${styles.mediaTitleLabel} ${styles.aboveImage} ${article.heroImage.image ? styles.imageChip : ''}`}>
                {article.heroImage.title}
              </span>
            </div>
            <figcaption className={styles.figureCaption}>
              {article.heroImage.caption}
            </figcaption>
          </figure>
        )}

        {/* Corpo Editorial Focado em Texto com Imagens em Múltiplas Disposições */}
        <div className={styles.articleBody}>
          {article.contentSections.map((section, sIndex) => (
            <section key={sIndex} className={styles.contentSection}>
              <h2 className={styles.sectionHeading}>
                {section.heading}
              </h2>

              <div className={styles.paragraphsCol}>
                {section.paragraphs.map((p, pIndex) => (
                  <p
                    key={pIndex}
                    className={`${styles.paragraph} ${sIndex === 0 && pIndex === 0 ? styles.dropCapParagraph : ''}`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Citação em Destaque (Pull Quote) */}
              {section.quote && (
                <blockquote className={styles.pullQuote}>
                  <p className={styles.quoteText}>“{section.quote}”</p>
                  <cite className={styles.quoteCite}>// DICA DO JARDINEIRO</cite>
                </blockquote>
              )}

              {/* Disposição 1: Diptych (2 Colunas Lado a Lado) */}
              {section.mediaLayout === 'diptych' && section.mediaItems && (
                <div className={styles.diptychGrid}>
                  {section.mediaItems.map((item, iIndex) => (
                    <figure key={iIndex} className={styles.subFigure}>
                      <div
                        className={styles.diptychMediaBox}
                        style={{ backgroundColor: item.accentColor, position: 'relative', overflow: 'hidden' }}
                      >
                        {item.image && <img src={item.image} alt="" className={styles.coverImage} />}
                        <span className={`${styles.subMediaBadge} ${styles.aboveImage} ${item.image ? styles.imageChip : ''}`}>{item.badge}</span>
                        <div className={`${styles.subIllustration} ${styles.aboveImage}`}>
                          <span className={`${styles.subItemTitle} ${item.image ? styles.imageChip : ''}`}>{item.title}</span>
                        </div>
                      </div>
                      <figcaption className={styles.subCaption}>{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {/* Disposição 2: Offset Right (Imagem Retrato Lateral Flutuante com Texto) */}
              {section.mediaLayout === 'offset-right' && section.mediaItems && (
                <div className={styles.offsetRightContainer}>
                  {section.mediaItems.map((item, iIndex) => (
                    <figure key={iIndex} className={styles.offsetFigure}>
                      <div
                        className={styles.offsetMediaBox}
                        style={{ backgroundColor: item.accentColor, position: 'relative', overflow: 'hidden' }}
                      >
                        {item.image && <img src={item.image} alt="" className={styles.coverImage} />}
                        <span className={`${styles.offsetBadge} ${styles.aboveImage} ${item.image ? styles.imageChip : ''}`}>{item.badge}</span>
                        <div className={`${styles.offsetInnerContent} ${styles.aboveImage}`}>
                          <span className={`${styles.offsetTitle} ${item.image ? styles.imageChip : ''}`}>{item.title}</span>
                        </div>
                      </div>
                      <figcaption className={styles.subCaption}>{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {/* Disposição 3: Triptych (3 Passos Sequenciais em Coluna Tripla) */}
              {section.mediaLayout === 'triptych' && section.mediaItems && (
                <div className={styles.triptychGrid}>
                  {section.mediaItems.map((item, iIndex) => (
                    <figure key={iIndex} className={styles.triptychFigure}>
                      <div
                        className={styles.triptychMediaBox}
                        style={{ backgroundColor: item.accentColor }}
                      >
                        <span className={styles.triptychBadge}>{item.badge}</span>
                        <span className={styles.triptychTitle}>{item.title}</span>
                      </div>
                      <figcaption className={styles.subCaption}>{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {/* Disposição 4: Ficha de Cuidados (resumo em cartão escuro) */}
              {section.mediaLayout === 'technical-box' && section.mediaItems && (
                <div className={styles.technicalBoxContainer}>
                  {section.mediaItems.map((item, iIndex) => (
                    <div key={iIndex} className={styles.terminalBox}>
                      <div className={styles.terminalHeader}>
                        <span className={styles.terminalTitle}>{item.badge}</span>
                        <span className={styles.terminalStatus}>GARDEN GARCIA</span>
                      </div>
                      <div className={styles.terminalBody}>
                        <div className={styles.terminalCodeLine}>
                          <span className={styles.prompt}>🌿</span>
                          <span className={styles.command}>{item.title}</span>
                        </div>
                        <div className={styles.terminalOutput}>
                          {item.caption}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* ==================================================================
            FINAL DA NAVEGAÇÃO: LINK OFICIAL AO MEIO DE COMUNICAÇÃO / DOCUMENTO
            ================================================================== */}
        <footer className={styles.articleFooter}>
          <div className={styles.footerDivider} />

          {/* Cartão de Acesso ao Meio de Comunicação Associado */}
          {article.externalLink && (
            <div className={styles.externalMediaCard}>
              <div className={styles.externalMediaMeta}>
                <span className={styles.externalMediaBadge}>CONTINUE ACOMPANHANDO</span>
                <span className={styles.externalMediaSource}>// {article.externalLink.sourceType}</span>
              </div>

              <div className={styles.externalMediaActionRow}>
                <div className={styles.externalMediaInfo}>
                  <h3 className={styles.externalMediaTitle}>
                    {article.externalLink.label}
                  </h3>
                  <p className={styles.externalMediaDesc}>
                    Veja vídeos, antes e depois e mais dicas de jardinagem no nosso perfil.
                  </p>
                </div>

                <a
                  href={article.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalMediaButton}
                  aria-label={`Acessar link externo: ${article.externalLink.label}`}
                >
                  <span>ABRIR</span>
                  <span className={styles.extIcon}>↗</span>
                </a>
              </div>
            </div>
          )}

          {/* Navegação Entre Artigos (Anterior / Próximo) */}
          <div className={styles.paginationRow}>
            <button
              type="button"
              onClick={() => handleNavigateToArticle(prevArticle.id)}
              className={styles.paginationButton}
            >
              <span className={styles.paginationLabel}>← DICA ANTERIOR</span>
              <span className={styles.paginationTitle}>{prevArticle.title}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigateToArticle(nextArticle.id)}
              className={`${styles.paginationButton} ${styles.paginationNext}`}
            >
              <span className={styles.paginationLabel}>PRÓXIMA DICA →</span>
              <span className={styles.paginationTitle}>{nextArticle.title}</span>
            </button>
          </div>

          <div className={styles.bottomActions}>
            <button
              type="button"
              onClick={handleBackToDiary}
              className={styles.returnButton}
            >
              VOLTAR ÀS DICAS
            </button>
          </div>
        </footer>
      </SectionContainer>
    </article>
  );
}
