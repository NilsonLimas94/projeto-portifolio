/**
 * Value Object: OrdemExibicao
 * Representa a posição ordinal de um projeto na vitrine (ex: 1 -> "01").
 */
export class OrdemExibicao {
  /**
   * @param {number} numero
   */
  constructor(numero) {
    if (!Number.isInteger(numero) || numero < 1 || numero > 99) {
      throw new Error(`OrdemExibicao inválida: esperado inteiro entre 1 e 99, recebido "${numero}".`);
    }

    this._numero = numero;
    Object.freeze(this);
  }

  get numero() {
    return this._numero;
  }

  /**
   * Retorna o código formatado com dois dígitos (Linguagem Ubíqua: "01", "02"...).
   */
  formatar() {
    return String(this._numero).padStart(2, '0');
  }

  equals(outra) {
    return outra instanceof OrdemExibicao && this._numero === outra._numero;
  }

  toString() {
    return this.formatar();
  }
}
