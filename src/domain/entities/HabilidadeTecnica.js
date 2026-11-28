/**
 * Entidade: HabilidadeTecnica
 * Modela uma competência exibida na seção Stack (#stack), com categoria e detalhamento.
 */
export class HabilidadeTecnica {
  /**
   * @param {{
   *   id: string,
   *   nome: string,
   *   categoria: string,
   *   detalhes: string,
   *   destaqueVisual?: 'html' | 'css' | 'js' | 'git' | 'vercel'
   * }} props
   */
  constructor({ id, nome, categoria, detalhes, destaqueVisual = 'js' }) {
    if (!id || !nome || !categoria || !detalhes) {
      throw new Error('HabilidadeTecnica inválida: todos os campos descritivos são obrigatórios.');
    }

    this._id = id.trim();
    this._nome = nome.trim();
    this._categoria = categoria.trim();
    this._detalhes = detalhes.trim();
    this._destaqueVisual = destaqueVisual;

    Object.freeze(this);
  }

  get id() { return this._id; }
  get nome() { return this._nome; }
  get categoria() { return this._categoria; }
  get detalhes() { return this._detalhes; }
  get destaqueVisual() { return this._destaqueVisual; }
}
