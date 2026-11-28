/**
 * Serviço de Infraestrutura: RelogioBrasiliaService
 *
 * Isola a dependência do relógio do sistema e da API Intl do navegador/Node,
 * mantendo o fuso horário de Brasília (BRT / America/Sao_Paulo) desacoplado do Domínio.
 */
export class RelogioBrasiliaService {
  constructor() {
    this._formatador = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }

  /**
   * @param {Date} [referencia]
   * @returns {string} Ex: "19:20"
   */
  obterHoraAtualBRT(referencia = new Date()) {
    return this._formatador.format(referencia);
  }
}
