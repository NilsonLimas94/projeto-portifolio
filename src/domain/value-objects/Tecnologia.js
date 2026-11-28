/**
 * Value Object: Tecnologia
 * Representa uma tecnologia exibida em selos/badges da vitrine e do card de identidade.
 */
const VARIANTES_PERMITIDAS = Object.freeze(['html', 'css', 'js', 'neutral']);

export class Tecnologia {
  /**
   * @param {{ sigla: string, nomeCompleto?: string, variante?: 'html'|'css'|'js'|'neutral' }} params
   */
  constructor({ sigla, nomeCompleto = sigla, variante = 'neutral' }) {
    if (typeof sigla !== 'string' || sigla.trim().length === 0) {
      throw new Error('Tecnologia inválida: sigla obrigatória.');
    }

    if (!VARIANTES_PERMITIDAS.includes(variante)) {
      throw new Error(`Tecnologia inválida: variante "${variante}" não suportada.`);
    }

    this._sigla = sigla.trim();
    this._nomeCompleto = nomeCompleto.trim();
    this._variante = variante;
    Object.freeze(this);
  }

  get sigla() {
    return this._sigla;
  }

  get nomeCompleto() {
    return this._nomeCompleto;
  }

  get variante() {
    return this._variante;
  }

  equals(outra) {
    return outra instanceof Tecnologia && this._sigla === outra._sigla;
  }

  toString() {
    return this._sigla;
  }
}

/**
 * Catálogo imutável das tecnologias centrais do domínio (evita strings mágicas espalhadas).
 */
export const TECNOLOGIAS_CORE = Object.freeze({
  HTML: new Tecnologia({ sigla: 'HTML', nomeCompleto: 'HTML5 Semântico', variante: 'html' }),
  CSS: new Tecnologia({ sigla: 'CSS', nomeCompleto: 'CSS3 Moderno', variante: 'css' }),
  JS: new Tecnologia({ sigla: 'JS', nomeCompleto: 'JavaScript ES6+', variante: 'js' }),
});
