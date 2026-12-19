import { useState, useEffect } from 'react';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import Contato from './pages/Contato';
import ArticleDetail from './pages/ArticleDetail';
import ServicoDetail from './pages/ServicoDetail';
import Catalogo from './pages/Catalogo';
import { useScrollReveal } from './utils/useScrollReveal';

// Rotas de página começam com "#/". Qualquer outro hash (#servicos, #faq...) é uma âncora da Home.
const isPageRoute = (hash) => hash.startsWith('#/');

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#');

  // Ativa as animações de entrada; reobserva os elementos a cada troca de página
  const routeKey = isPageRoute(currentPath) ? currentPath : 'home';
  useScrollReveal(routeKey);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Rolagem: páginas abrem no topo; âncoras da Home rolam até a seção
  useEffect(() => {
    if (isPageRoute(currentPath)) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const id = currentPath.replace('#', '');
    if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Espera a Home renderizar (ao voltar de outra página) antes de rolar
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
    return () => clearTimeout(timer);
  }, [currentPath]);

  const renderCurrentPage = () => {
    if (currentPath.startsWith('#/servico/')) {
      const slug = currentPath.replace('#/servico/', '');
      return <ServicoDetail key={slug} slug={slug} />;
    }
    if (currentPath.startsWith('#/artigo/')) {
      const articleId = currentPath.replace('#/artigo/', '');
      return <ArticleDetail articleId={articleId} />;
    }
    if (currentPath === '#/catalogo' || currentPath.startsWith('#/catalogo/')) {
      const category = currentPath.replace('#/catalogo', '').replace('/', '');
      return <Catalogo key={category || 'todos'} initialCategory={category} />;
    }
    if (currentPath === '#/contato') {
      return <Contato />;
    }
    return <Home />;
  };

  return (
    <MainLayout currentPath={currentPath}>
      {renderCurrentPage()}
    </MainLayout>
  );
}
