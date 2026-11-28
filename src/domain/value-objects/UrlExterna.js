/**
 * Value Object: UrlExterna
 * Garante que links de projetos e redes sociais obedeçam às invariantes de segurança
 * (apenas protocolos permitidos: https: ou mailto:).
 */
export class UrlExterna {
  /**
   * @param {string} valor
   */
  constructor(valor) {
    if (typeof valor !== 'string' || valor.trim().length === 0) {
      throw new Error('UrlExterna inválida: o endereço não pode ser vazio.');
    }

    const normalizada = valor.trim();
    const ehMailto = normalizada.startsWith('mailto:');

    if (ehMailto) {
      const email = normalizada.slice('mailto:'.length);
      if (!email.includes('@') || !email.includes('.')) {
        throw new Error(`UrlExterna inválida: e-mail malformado em "${valor}".`);
      }
    } else {
      let parsed;
      try {
        parsed = new URL(normalizada);
      } catch {
        throw new Error(`UrlExterna inválida: URL malformada "${valor}".`);
      }

      if (parsed.protocol !== 'https:') {
        throw new Error(`UrlExterna inválida: apenas HTTPS é permitido, recebido "${parsed.protocol}".`);
      }
    }

    this._valor = normalizada;
    this._ehMailto = ehMailto;
    Object.freeze(this);
  }

  get valor() {
    return this._valor;
  }

  get ehEmail() {
    return this._ehMailto;
  }

  /**
   * Metadados seguros para abertura em nova aba (previne reverse tabnabbing).
   */
  obterAtributosDeNavegacao() {
    if (this._ehMailto) {
      return Object.freeze({ href: this._valor, target: '_self', rel: '' });
    }

    return Object.freeze({
      href: this._valor,
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  }

  equals(outra) {
    return outra instanceof UrlExterna && this._valor === outra._valor;
  }

  toString() {
    return this._valor;
  }
}
