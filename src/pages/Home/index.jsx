import Hero from './components/Hero';
import ServicosProdutos from './components/ServicosProdutos';
import ExperienceSection from './components/ExperienceSection';
import MetodologiaDoBroto from './components/MetodologiaDoBroto';
import Depoimentos from './components/Depoimentos';
import VisiteLoja from './components/VisiteLoja';
import CalendarioJardim from './components/CalendarioJardim';
import DiarioDeBordo from './components/DiarioDeBordo';
import FaqSection from './components/FaqSection';
import CtaSection from '../../components/CtaSection';
import styles from './styles.module.css';

/*
 * Ordem pensada como uma conversa com o visitante:
 * o que fazemos → quem somos → como fazemos → quem recomenda →
 * onde comprar → conteúdo útil → dúvidas → pedido de orçamento.
 */
export default function Home() {
  return (
    <div className={styles.home}>
      {/* 01. Hero: foto real, proposta e chamadas (orçamento / catálogo) */}
      <Hero />

      {/* 02. O que fazemos: serviços e loja (cada card leva a uma página própria) */}
      <ServicosProdutos />

      {/* 03. Quem somos */}
      <ExperienceSection />

      {/* 04. Como trabalhamos: da semente à florada (com o broto interativo) */}
      <MetodologiaDoBroto />

      {/* 05. Prova social: avaliações de clientes */}
      <Depoimentos />

      {/* 06. Visite a loja: endereço, mapa e catálogo */}
      <VisiteLoja />

      {/* 07. Calendário do jardim no clima do Cerrado */}
      <CalendarioJardim />

      {/* 08. Dicas & Curiosidades */}
      <DiarioDeBordo />

      {/* 09. Perguntas frequentes */}
      <FaqSection />

      {/* 10. Chamada final para o WhatsApp */}
      <CtaSection />
    </div>
  );
}
