import { UrlExterna } from '../value-objects/UrlExterna.js';

/**
 * Entidade: CanalContato
 * Representa um meio oficial de contato do desenvolvedor (E-mail, LinkedIn, GitHub).
 */
export class CanalContato {
  /**
   * @param {{
   *   id: string,
   *   rotulo: string,
   *   valorExibido: string,
   *   url: UrlExterna,
   *   icone: 'mail' | 'linkedin' | 'github'
   * }} props
   */
  constructor({ id, rotulo, valorExibido, url, icone }) {
    if (!id || !rotulo || !valorExibido) {
      throw new Error('CanalContato inválido: id, rotulo e valorExibido são obrigatórios.');
    }
    if (!(url instanceof UrlExterna)) {
      throw new Error('CanalContato inválido: url deve ser uma instância de UrlExterna.');
    }

    this._id = id.trim();
    this._rotulo = rotulo.trim();
    this._valorExibido = valorExibido.trim();
    this._url = url;
    this._icone = icone;

    Object.freeze(this);
  }

  get id() { return this._id; }
  get rotulo() { return this._rotulo; }
  get valorExibido() { return this._valorExibido; }
  get url() { return this._url; }
  get icone() { return this._icone; }
}
