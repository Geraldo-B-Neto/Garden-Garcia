import { useState } from 'react';
import SectionContainer from '../../../../components/SectionContainer';
import { useContent } from '../../../../content/ContentContext';
import { navigate } from '../../../../router';
import { siteInfo } from '../../../../data/siteInfo';
import { playMotionLineSound } from '../../../../utils/soundEffects';
import styles from './styles.module.css';

export default function DiarioDeBordo() {
  const { posts: postsData } = useContent();
  const [navigatingId, setNavigatingId] = useState(null);

  const getTagClass = (variant) => {
    switch (variant) {
      case 'processo': return styles.tagProcesso;
      case 'codigo': return styles.tagCodigo;
      case 'design': return styles.tagDesign;
      case 'novidades': default: return styles.tagNovidades;
    }
  };

  // Link real para o Google; no clique comum toca a animação antes de abrir o artigo
  const handleArticleClick = (event, postId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    setNavigatingId(postId);
    playMotionLineSound();
    setTimeout(() => navigate(`/artigo/${postId}`), 280);
  };

  const delayClasses = ['delay1', 'delay2', 'delay3', 'delay4'];

  return (
    <section id="diario" className={styles.section}>
      <SectionContainer>
        {/* Cabeçalho com Revelação Suave */}
        <div className={`${styles.headerRow} reveal`}>
          <span className={styles.sectionTitle}>DICAS &amp; CURIOSIDADES</span>
          <a href={siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className={styles.viewAllLink}>
            MAIS NO INSTAGRAM <span>↗</span>
          </a>
        </div>

        {/* Lista Vertical com Revelação em Cascata e Motion Line */}
        <div className={styles.postsList}>
          {postsData.map((post, index) => (
            <a
              key={post.id}
              href={`/artigo/${post.id}`}
              className={`${styles.postItem} ${navigatingId === post.id ? styles.postNavigating : ''} reveal ${delayClasses[index] || ''}`}
              onClick={(e) => handleArticleClick(e, post.id)}
            >
              <div className={styles.postMetaTop}>
                <span className={`${styles.tag} ${getTagClass(post.tagVariant)}`}>
                  {post.tag}
                </span>
                <span className={styles.readTimeBadge}>
                  {post.readTime}
                </span>
              </div>

              <div className={styles.postTitleRow}>
                <h3 className={styles.postTitle}>
                  {post.title}
                </h3>
                <span className={styles.arrowIcon}>↗</span>
              </div>

              <div className={styles.postFooterMeta}>
                <span className={styles.postDate}>{post.date}</span>
                <span className={styles.postAuthor}>// {post.author}</span>
              </div>

              {/* Motion Line de Adentrar no Artigo */}
              <div className={styles.motionLineTrack}>
                <div className={`${styles.motionLine} ${navigatingId === post.id ? styles.motionLineActive : ''}`} />
              </div>
            </a>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
