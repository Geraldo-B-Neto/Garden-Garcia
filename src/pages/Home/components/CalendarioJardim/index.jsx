import { useEffect, useState } from 'react';
import { useNow } from '../../../../utils/buildDate';
import SectionContainer from '../../../../components/SectionContainer';
import { seasonsData, getCurrentSeasonId } from '../../../../data/seasonsData';
import { useContent, getServiceBySlug } from '../../../../content/ContentContext';
import { playLeafRustleSound } from '../../../../utils/soundEffects';
import styles from './styles.module.css';

const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

export default function CalendarioJardim() {
  const content = useContent();
  const now = useNow();
  const currentSeasonId = getCurrentSeasonId(now);
  const currentMonth = now.getMonth() + 1;
  const [activeId, setActiveId] = useState(currentSeasonId);

  // Se a estação real for diferente da do build, abre na estação certa
  useEffect(() => {
    setActiveId(currentSeasonId);
  }, [currentSeasonId]);

  const active = seasonsData.find((s) => s.id === activeId);
  const relatedService = getServiceBySlug(content, active.serviceSlug);

  const selectSeason = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    playLeafRustleSound();
  };

  const seasonOfMonth = (month) => seasonsData.find((s) => s.months.includes(month));

  return (
    <section id="calendario" className={styles.section}>
      <SectionContainer>
        <div className={`${styles.headerRow} reveal`}>
          <span>CALENDÁRIO DO JARDIM</span>
          <span className={styles.headerMeta}>CERRADO · PATROCÍNIO/MG</span>
        </div>

        <div className={`${styles.intro} reveal`}>
          <h2 className={styles.title}>
            O que o seu jardim precisa<br />
            em cada época do ano.
          </h2>
          <p className={styles.lead}>
            Aqui as chuvas vão de outubro a março e a seca, de abril a setembro. Cada período pede cuidados diferentes.
          </p>
        </div>

        {/* Faixa dos 12 meses */}
        <div className={`${styles.monthStrip} reveal delay1`} aria-label="Meses do ano por período">
          {MONTHS.map((label, i) => {
            const month = i + 1;
            const season = seasonOfMonth(month);
            const isActive = season.id === activeId;
            const isNow = month === currentMonth;
            return (
              <button
                key={label}
                type="button"
                className={`${styles.month} ${isActive ? styles.monthActive : ''}`}
                style={{ '--season-color': season.color }}
                onClick={() => selectSeason(season.id)}
                aria-label={`${label}: ${season.title}`}
              >
                <span className={styles.monthLabel}>{label}</span>
                {isNow && <span className={styles.nowTag}>HOJE</span>}
              </button>
            );
          })}
        </div>

        {/* Abas dos períodos */}
        <div className={`${styles.tabs} reveal delay1`} role="tablist" aria-label="Períodos do ano">
          {seasonsData.map((season) => (
            <button
              key={season.id}
              id={`tab-${season.id}`}
              type="button"
              role="tab"
              aria-selected={season.id === activeId}
              aria-controls={`panel-${season.id}`}
              className={`${styles.tab} ${season.id === activeId ? styles.tabActive : ''}`}
              onClick={() => selectSeason(season.id)}
            >
              <span className={styles.tabIcon} aria-hidden="true">{season.icon}</span>
              <span className={styles.tabText}>
                <span className={styles.tabTitle}>{season.title}</span>
                <span className={styles.tabLabel}>{season.label}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Painel do período ativo */}
        <div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className={styles.panel}
          style={{ '--season-color': active.color }}
        >
          <div className={styles.panelSide}>
            <span className={styles.panelIcon} aria-hidden="true">{active.icon}</span>
            <span className={styles.panelLabel}>{active.label}</span>
            {active.id === currentSeasonId && <span className={styles.panelNow}>ÉPOCA ATUAL</span>}
          </div>

          <div className={styles.panelMain}>
            <h3 className={styles.panelTitle}>{active.title}</h3>
            <p className={styles.panelSummary}>{active.summary}</p>

            <ul className={styles.taskList}>
              {active.tasks.map((task) => (
                <li key={task} className={styles.task}>
                  <span className={styles.taskCheck} aria-hidden="true">✓</span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>

            {relatedService && (
              <a href={`/servico/${relatedService.slug}`} className={styles.panelLink}>
                CONHEÇA O SERVIÇO DE {relatedService.shortTitle.toUpperCase()} <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
