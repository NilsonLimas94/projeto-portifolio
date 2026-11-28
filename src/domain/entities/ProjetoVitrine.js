import { OrdemExibicao } from '../value-objects/OrdemExibicao.js';
import { Tecnologia } from '../value-objects/Tecnologia.js';
import { UrlExterna } from '../value-objects/UrlExterna.js';

/**
 * Entidade Rica: ProjetoVitrine
 * Modela um projeto publicado no portfólio com suas regras de domínio e formatação ubíqua.
 */
export class ProjetoVitrine {
  /**
   * @param {{
   *   id: string,
   *   ordem: OrdemExibicao,
   *   titulo: string,
   *   descricaoCurta: string,
   *   caminhoImagem: string,
   *   textoAlternativo: string,
   *   urlAoVivo: UrlExterna,
   *   tecnologias: Tecnologia[],
   *   destaque?: boolean
   * }} props
   */
  constructor({
    id,
    ordem,
    titulo,
    descricaoCurta,
    caminhoImagem,
    textoAlternativo,
    urlAoVivo,
    tecnologias,
    destaque = false,
  }) {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new Error('ProjetoVitrine inválido: id obrigatório.');
    }
    if (!(ordem instanceof OrdemExibicao)) {
      throw new Error('ProjetoVitrine inválido: ordem deve ser uma instância de OrdemExibicao.');
    }
    if (typeof titulo !== 'string' || titulo.trim().length < 2) {
      throw new Error('ProjetoVitrine inválido: título muito curto ou ausente.');
    }
    if (typeof descricaoCurta !== 'string' || descricaoCurta.trim().length < 10) {
      throw new Error('ProjetoVitrine inválido: descrição curta deve ter ao menos 10 caracteres.');
    }
    if (typeof caminhoImagem !== 'string' || caminhoImagem.trim().length === 0) {
      throw new Error('ProjetoVitrine inválido: caminhoImagem obrigatório.');
    }
    if (!(urlAoVivo instanceof UrlExterna)) {
      throw new Error('ProjetoVitrine inválido: urlAoVivo deve ser uma instância de UrlExterna.');
    }
    if (!Array.isArray(tecnologias) || tecnologias.length === 0 || !tecnologias.every((t) => t instanceof Tecnologia)) {
      throw new Error('ProjetoVitrine inválido: deve conter ao menos uma Tecnologia válida.');
    }

    this._id = id.trim();
    this._ordem = ordem;
    this._titulo = titulo.trim();
    this._descricaoCurta = descricaoCurta.trim();
    this._caminhoImagem = caminhoImagem.trim();
    this._textoAlternativo = (textoAlternativo || `Prévia da interface do projeto ${this._titulo}`).trim();
    this._urlAoVivo = urlAoVivo;
    this._tecnologias = Object.freeze([...tecnologias]);
    this._destaque = Boolean(destaque);

    Object.freeze(this);
  }

  get id() { return this._id; }
  get ordem() { return this._ordem; }
  get titulo() { return this._titulo; }
  get descricaoCurta() { return this._descricaoCurta; }
  get caminhoImagem() { return this._caminhoImagem; }
  get textoAlternativo() { return this._textoAlternativo; }
  get urlAoVivo() { return this._urlAoVivo; }
  get tecnologias() { return this._tecnologias; }
  get ehDestaque() { return this._destaque; }

  /**
   * Linguagem Ubíqua: "01 — Aplicativo de Clima"
   */
  obterTituloNumerado() {
    return `${this._ordem.formatar()} — ${this._titulo}`;
  }

  /**
   * Linguagem Ubíqua: "[ HTML • CSS • JS ]"
   */
  obterSeloStackFormatado() {
    const siglas = this._tecnologias.map((t) => t.sigla).join(' • ');
    return `[ ${siglas} ]`;
  }

  /**
   * Comparação para ordenação natural da vitrine (01 -> 09).
   */
  compararOrdem(outroProjeto) {
    return this._ordem.numero - outroProjeto.ordem.numero;
  }
}
