import { CarregarPortfolioUseCase } from '../application/use-cases/CarregarPortfolioUseCase.js';
import { StaticPortfolioRepository } from '../infrastructure/repositories/StaticPortfolioRepository.js';
import { RelogioBrasiliaService } from '../infrastructure/services/RelogioBrasiliaService.js';
import { obterSlot } from './utils/dom.js';
import { renderHeader } from './components/HeaderComponent.js';
import { renderHero } from './components/HeroComponent.js';
import {
  renderProjetoDestaque,
  renderVitrineSecundaria,
} from './components/VitrineProjetosComponent.js';
import { renderStackSection } from './components/StackSectionComponent.js';
import { renderSobreSection } from './components/SobreSectionComponent.js';
import { renderContatoSection } from './components/ContatoSectionComponent.js';
import { renderFooter } from './components/FooterComponent.js';
import {
  iniciarScrollSpy,
  iniciarEstadoHeaderAoRolar,
  iniciarRelogioAoVivo,
} from './interactions/NavigationController.js';
import { iniciarEfeitosVisuais } from './interactions/MotionEffectsController.js';

/**
 * Composition Root (Clean Architecture)
 *
 * Único ponto da aplicação onde as implementações concretas da Infraestrutura
 * são instanciadas e injetadas nos Casos de Uso e nos Componentes de Apresentação.
 */
function inicializarAplicacao() {
  const repository = new StaticPortfolioRepository();
  const carregarPortfolio = new CarregarPortfolioUseCase(repository);
  const relogioBRT = new RelogioBrasiliaService();

  const dadosPortfolio = carregarPortfolio.executar();
  const horaAtualBRT = relogioBRT.obterHoraAtualBRT();

  // Bloco 4: Header + Hero + Card Lateral de Identidade
  renderHeader(obterSlot('header'), dadosPortfolio.autor);
  renderHero(obterSlot('hero'), {
    autor: dadosPortfolio.autor,
    horaAtualBRT,
  });

  // Bloco 5: Vitrine dos 9 Projetos (Destaque 01 + Grade 02 -> 09)
  renderProjetoDestaque(obterSlot('projeto-destaque'), dadosPortfolio.vitrine.destaque);
  renderVitrineSecundaria(obterSlot('vitrine-secundaria'), dadosPortfolio.vitrine.secundarios);

  // Bloco 6: Seções Stack, Sobre, Contato e Footer
  renderStackSection(obterSlot('stack'), dadosPortfolio.stack);
  renderSobreSection(obterSlot('sobre'), {
    autor: dadosPortfolio.autor,
    totalProjetos: dadosPortfolio.vitrine.total,
    horaAtualBRT,
  });
  renderContatoSection(obterSlot('contato'), dadosPortfolio.autor);
  renderFooter(obterSlot('footer'), dadosPortfolio.autor);

  // Bloco 7: Interações de Navegação e Relógio BRT ao vivo
  iniciarScrollSpy();
  iniciarEstadoHeaderAoRolar();
  iniciarRelogioAoVivo(relogioBRT);

  // Camada de Vida e Micro-interações (inspirada no OriginKit + Transitions.dev)
  iniciarEfeitosVisuais();

  window.__PORTFOLIO_STATE__ = Object.freeze({
    ...dadosPortfolio,
    horaAtualBRT,
  });
}

document.addEventListener('DOMContentLoaded', inicializarAplicacao);
