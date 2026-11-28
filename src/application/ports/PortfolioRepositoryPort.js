/**
 * Porta de Saída (Clean Architecture / DIP): PortfolioRepositoryPort
 *
 * Define o contrato que qualquer adaptador de dados (estático, JSON, API REST ou CMS)
 * precisa implementar para alimentar os Casos de Uso da camada de Aplicação.
 */
export class PortfolioRepositoryPort {
  /**
   * @returns {import('../../domain/entities/PerfilAutor.js').PerfilAutor}
   */
  obterPerfilAutor() {
    throw new Error('PortfolioRepositoryPort.obterPerfilAutor() precisa ser implementado.');
  }

  /**
   * @returns {import('../../domain/entities/ProjetoVitrine.js').ProjetoVitrine[]}
   */
  listarProjetosVitrine() {
    throw new Error('PortfolioRepositoryPort.listarProjetosVitrine() precisa ser implementado.');
  }

  /**
   * @returns {import('../../domain/entities/HabilidadeTecnica.js').HabilidadeTecnica[]}
   */
  listarHabilidadesTecnicas() {
    throw new Error('PortfolioRepositoryPort.listarHabilidadesTecnicas() precisa ser implementado.');
  }
}
