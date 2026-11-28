import { PortfolioRepositoryPort } from '../ports/PortfolioRepositoryPort.js';

/**
 * Caso de Uso: CarregarPortfolioUseCase
 *
 * Orquestra a montagem completa do estado inicial do portfólio na Linguagem Ubíqua:
 * ordena a vitrine (01 -> 09), garante exatamente um projeto em destaque e devolve
 * uma estrutura imutável pronta para a camada de Apresentação.
 */
export class CarregarPortfolioUseCase {
  /**
   * @param {PortfolioRepositoryPort} portfolioRepository
   */
  constructor(portfolioRepository) {
    if (!(portfolioRepository instanceof PortfolioRepositoryPort)) {
      throw new Error(
        'CarregarPortfolioUseCase exige um repositório que implemente PortfolioRepositoryPort.'
      );
    }

    this._repository = portfolioRepository;
  }

  executar() {
    const autor = this._repository.obterPerfilAutor();
    const projetosBrutos = this._repository.listarProjetosVitrine();
    const stack = this._repository.listarHabilidadesTecnicas();

    if (!Array.isArray(projetosBrutos) || projetosBrutos.length === 0) {
      throw new Error('A vitrine precisa conter ao menos um projeto publicado.');
    }

    const todosOrdenados = [...projetosBrutos].sort((a, b) => a.compararOrdem(b));
    const destaques = todosOrdenados.filter((projeto) => projeto.ehDestaque);

    if (destaques.length !== 1) {
      throw new Error(
        `Regra da vitrine violada: esperado exatamente 1 projeto em destaque, encontrados ${destaques.length}.`
      );
    }

    const destaque = destaques[0];
    const secundarios = todosOrdenados.filter((projeto) => projeto.id !== destaque.id);

    return Object.freeze({
      autor,
      vitrine: Object.freeze({
        destaque,
        secundarios: Object.freeze(secundarios),
        todos: Object.freeze(todosOrdenados),
        total: todosOrdenados.length,
      }),
      stack: Object.freeze([...stack]),
    });
  }
}
