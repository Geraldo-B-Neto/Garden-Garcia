import { useEffect, useRef } from 'react';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import Contato from './pages/Contato';
import ArticleDetail from './pages/ArticleDetail';
import ServicoDetail from './pages/ServicoDetail';
import Catalogo from './pages/Catalogo';
import NotFound from './pages/NotFound';
import { useScrollReveal } from './utils/useScrollReveal';
import { useLocation, interceptLinkClicks, scrollToHash } from './router';
import { matchRoute } from './routes';
import { useContent } from './content/ContentContext';
import { getSeo, applySeo } from './seo/seo';

export default function App() {
  const { path, hash } = useLocation();
  const content = useContent();
  const route = matchRoute(path, content);

  // Ativa as animações de entrada; reobserva os elementos a cada troca de página
  useScrollReveal(path);

  // Links internos navegam sem recarregar a página
  useEffect(() => interceptLinkClicks(), []);

  // Título, descrição, canonical e dados estruturados da página atual
  useEffect(() => {
    applySeo(getSeo(route, content));
  }, [path, content]); // eslint-disable-line react-hooks/exhaustive-deps

  // Rolagem: página nova abre no topo; com âncora (/#servicos) rola até a seção
  // Ao chegar numa página (carregamento ou troca) com âncora, pula direto; na mesma página, rola suave
  const previousPath = useRef(null);
  useEffect(() => {
    const arrived = previousPath.current !== path;
    const pathChanged = previousPath.current !== null && arrived;
    previousPath.current = path;

    if (hash) {
      const timer = setTimeout(() => scrollToHash(hash, arrived ? 'instant' : 'smooth'), 60);
      return () => clearTimeout(timer);
    }
    if (pathChanged) window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [path, hash]);

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <Home />;
      case 'servico':
        return <ServicoDetail key={route.slug} slug={route.slug} />;
      case 'artigo':
        return <ArticleDetail key={route.id} articleId={route.id} />;
      case 'catalogo':
        return <Catalogo key={route.category || 'todos'} initialCategory={route.category} />;
      case 'contato':
        return <Contato />;
      default:
        return <NotFound />;
    }
  };

  return <MainLayout currentPath={path}>{renderPage()}</MainLayout>;
}
