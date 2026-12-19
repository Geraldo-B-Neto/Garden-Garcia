import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { localContent } from './localContent';
import { withDefaults } from './defaults';
import { mergeContent } from './merge';
import { getContentSource, loadRemoteContent } from './sources';

const ContentContext = createContext(localContent);

/**
 * Fornece o conteúdo do site para todos os componentes.
 * - initialContent: conteúdo usado no primeiro render (o mesmo da pré-renderização, para hidratar sem diferenças).
 * - Com um CMS configurado, busca a versão mais recente no navegador e atualiza a tela.
 */
export function ContentProvider({ initialContent = localContent, children }) {
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    if (!getContentSource()) return undefined;
    let alive = true;
    loadRemoteContent().then((remote) => {
      if (alive && remote) setContent(mergeContent(localContent, remote));
    });
    return () => {
      alive = false;
    };
  }, []);

  // Itens novos do CMS podem vir sem foto ou sem listas: completa com padrões seguros
  const value = useMemo(() => withDefaults(content), [content]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}

export function getServiceBySlug(content, slug) {
  return content.services.find((s) => s.slug === slug);
}
