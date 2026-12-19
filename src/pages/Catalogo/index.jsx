import { useEffect, useMemo, useState } from 'react';
import SectionContainer from '../../components/SectionContainer';
import { catalogCategories, catalogItems, lightOptions } from '../../data/catalogData';
import { siteInfo, whatsappLink, mapsUrl } from '../../data/siteInfo';
import { playSproutPopSound } from '../../utils/soundEffects';
import styles from './styles.module.css';

const ALL = 'todos';

// Remove acentos para a busca achar "agua" em "água"
const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Catalogo({ initialCategory }) {
  const validCategory = catalogCategories.some((c) => c.id === initialCategory) ? initialCategory : ALL;
  const [category, setCategory] = useState(validCategory);
  const [light, setLight] = useState(ALL);
  const [query, setQuery] = useState('');
  const [list, setList] = useState([]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Catálogo · ${siteInfo.name} · ${siteInfo.city}/${siteInfo.state}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return catalogItems.filter((item) => {
      if (category !== ALL && item.category !== category) return false;
      if (light !== ALL && item.light !== light) return false;
      if (q && !normalize(`${item.name} ${item.scientific} ${item.description}`).includes(q)) return false;
      return true;
    });
  }, [category, light, query]);

  const countByCategory = (id) => catalogItems.filter((i) => i.category === id).length;
  const categoryOf = (id) => catalogCategories.find((c) => c.id === id);
  const lightOf = (id) => lightOptions.find((l) => l.id === id);

  const inList = (id) => list.includes(id);
  const toggleList = (id) => {
    if (!inList(id)) playSproutPopSound();
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const listMessage = () => {
    const names = list.map((id) => `• ${catalogItems.find((i) => i.id === id).name}`);
    return ['Olá! Vi o catálogo no site e quero saber a disponibilidade e o valor de:', ...names].join('\n');
  };

  const clearFilters = () => {
    setCategory(ALL);
    setLight(ALL);
    setQuery('');
  };

  const hasFilters = category !== ALL || light !== ALL || query !== '';

  return (
    <div className={styles.page}>
      <SectionContainer>
        {/* Navegação superior */}
        <nav className={styles.topNav} aria-label="Navegação do catálogo">
          <a href="#servicos" className={styles.backLink}>← VOLTAR AO SITE</a>
          <a href="#/servico/loja-mudas-e-produtos" className={styles.topLink}>SOBRE A LOJA</a>
        </nav>

        {/* Cabeçalho */}
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>CATÁLOGO DA LOJA</span>
            <h1 className={styles.title}>Mudas, flores e<br />tudo para o seu jardim.</h1>
          </div>
          <div className={styles.headerAside}>
            <p className={styles.lead}>
              Escolha o que te interessa e monte a sua lista. Enviamos disponibilidade e valores pelo WhatsApp.
            </p>
            <p className={styles.notice}>
              O estoque muda conforme a época. Não encontrou o que procura? Pergunte: a gente ajuda a achar.
            </p>
          </div>
        </header>

        {/* Filtros */}
        <div className={styles.filters}>
          <label className={styles.search}>
            <span className={styles.searchIcon} aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar planta ou produto"
              aria-label="Buscar no catálogo"
            />
          </label>

          <div className={styles.chips} role="group" aria-label="Categorias">
            <button
              type="button"
              className={`${styles.chip} ${category === ALL ? styles.chipActive : ''}`}
              aria-pressed={category === ALL}
              onClick={() => setCategory(ALL)}
            >
              Todos <span className={styles.chipCount}>{catalogItems.length}</span>
            </button>
            {catalogCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.chip} ${category === c.id ? styles.chipActive : ''}`}
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
              >
                <span aria-hidden="true">{c.icon}</span> {c.label}
                <span className={styles.chipCount}>{countByCategory(c.id)}</span>
              </button>
            ))}
          </div>

          <div className={styles.lightRow} role="group" aria-label="Filtrar por luz">
            <span className={styles.lightLabel}>LUZ DO LOCAL:</span>
            <button
              type="button"
              className={`${styles.lightBtn} ${light === ALL ? styles.lightActive : ''}`}
              aria-pressed={light === ALL}
              onClick={() => setLight(ALL)}
            >
              Qualquer
            </button>
            {lightOptions.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`${styles.lightBtn} ${light === l.id ? styles.lightActive : ''}`}
                aria-pressed={light === l.id}
                onClick={() => setLight(l.id)}
              >
                <span aria-hidden="true">{l.icon}</span> {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.resultsBar} aria-live="polite">
          <span>{filtered.length} {filtered.length === 1 ? 'ITEM' : 'ITENS'}</span>
          {hasFilters && (
            <button type="button" className={styles.clearBtn} onClick={clearFilters}>
              LIMPAR FILTROS ✕
            </button>
          )}
        </div>

        {/* Grade de produtos */}
        {filtered.length > 0 ? (
          <ul className={styles.grid}>
            {filtered.map((item) => {
              const cat = categoryOf(item.category);
              const lightInfo = lightOf(item.light);
              const selected = inList(item.id);
              return (
                <li key={item.id} className={`${styles.card} ${selected ? styles.cardSelected : ''}`}>
                  <div className={styles.media}>
                    {item.image ? (
                      <img src={item.image} alt={item.name} className={styles.image} loading="lazy" />
                    ) : (
                      <div className={styles.placeholder} aria-hidden="true">
                        <span className={styles.placeholderIcon}>{cat.icon}</span>
                        <span className={styles.placeholderText}>FOTO EM BREVE</span>
                      </div>
                    )}
                    <span className={styles.catTag}>{cat.label}</span>
                    {item.instagram && <span className={styles.igTag}>NO INSTAGRAM</span>}
                  </div>

                  <div className={styles.body}>
                    <h2 className={styles.name}>{item.name}</h2>
                    <p className={styles.scientific}>{item.scientific}</p>
                    <p className={styles.desc}>{item.description}</p>

                    {(lightInfo || item.care) && (
                      <div className={styles.meta}>
                        {lightInfo && <span>{lightInfo.icon} {lightInfo.label}</span>}
                        {item.care && <span>💧 Cuidado {item.care.toLowerCase()}</span>}
                      </div>
                    )}

                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={`${styles.addBtn} ${selected ? styles.addBtnOn : ''}`}
                        aria-pressed={selected}
                        onClick={() => toggleList(item.id)}
                      >
                        {selected ? '✓ Na lista' : '+ Adicionar à lista'}
                      </button>
                      <a
                        href={whatsappLink(`Olá! Vi no catálogo do site e quero saber sobre: ${item.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.askLink}
                      >
                        Consultar ↗
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">🌾</span>
            <p className={styles.emptyTitle}>Nada encontrado com esses filtros.</p>
            <p className={styles.emptyText}>Tente outra busca ou pergunte pelo WhatsApp: talvez a gente tenha.</p>
            <button type="button" className={styles.clearBtnLarge} onClick={clearFilters}>Ver todo o catálogo</button>
          </div>
        )}

        {/* Rodapé do catálogo */}
        <section className={styles.visit}>
          <div>
            <h2 className={styles.visitTitle}>Prefere ver de perto?</h2>
            <p className={styles.visitText}>
              Visite a loja: {siteInfo.address.street} - {siteInfo.address.district}, {siteInfo.city}/{siteInfo.state}.
            </p>
          </div>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.visitBtn}>
            Como chegar ↗
          </a>
        </section>
      </SectionContainer>

      {/* Barra flutuante da lista de interesse */}
      <div className={`${styles.listBar} ${list.length > 0 ? styles.listBarVisible : ''}`} aria-hidden={list.length === 0}>
        <div className={styles.listBarInner}>
          <span className={styles.listCount}>
            <strong>{list.length}</strong> {list.length === 1 ? 'item na sua lista' : 'itens na sua lista'}
          </span>
          <div className={styles.listActions}>
            <button type="button" className={styles.listClear} onClick={() => setList([])} tabIndex={list.length ? 0 : -1}>
              Limpar
            </button>
            <a
              href={whatsappLink(listMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.listSend}
              tabIndex={list.length ? 0 : -1}
            >
              Enviar lista pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
