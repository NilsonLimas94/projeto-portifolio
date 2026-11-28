import { Tecnologia } from '../value-objects/Tecnologia.js';
import { CanalContato } from './CanalContato.js';

/**
 * Aggregate Root: PerfilAutor
 * Centraliza a identidade profissional, posicionamento, bio e canais oficiais do autor do portfólio.
 */
export class PerfilAutor {
  /**
   * @param {{
   *   monograma: string,
   *   nomeCompleto: string,
   *   cargoFormacao: string,
   *   cidadeEstadoPais: string,
   *   fusoHorario: string,
   *   statusDisponibilidade: string,
   *   fotoPerfil: string,
   *   tituloHeroPrefixo: string,
   *   tituloHeroDestaque: string,
   *   tituloHeroSufixo: string,
   *   subtituloHero: string,
   *   biografiaSobre: string,
   *   badgesCore: Tecnologia[],
   *   canaisContato: CanalContato[]
   * }} props
   */
  constructor({
    monograma,
    nomeCompleto,
    cargoFormacao,
    cidadeEstadoPais,
    fusoHorario,
    statusDisponibilidade,
    fotoPerfil,
    tituloHeroPrefixo,
    tituloHeroDestaque,
    tituloHeroSufixo,
    subtituloHero,
    biografiaSobre,
    badgesCore,
    canaisContato,
  }) {
    if (!monograma || monograma.trim().length > 4) {
      throw new Error('PerfilAutor inválido: monograma deve ter entre 1 e 4 caracteres.');
    }
    if (!nomeCompleto || nomeCompleto.trim().length < 3) {
      throw new Error('PerfilAutor inválido: nomeCompleto obrigatório.');
    }
    if (!Array.isArray(badgesCore) || !badgesCore.every((b) => b instanceof Tecnologia)) {
      throw new Error('PerfilAutor inválido: badgesCore devem ser instâncias de Tecnologia.');
    }
    if (!Array.isArray(canaisContato) || !canaisContato.every((c) => c instanceof CanalContato)) {
      throw new Error('PerfilAutor inválido: canaisContato devem ser instâncias de CanalContato.');
    }

    this._monograma = monograma.trim().toUpperCase();
    this._nomeCompleto = nomeCompleto.trim();
    this._cargoFormacao = cargoFormacao.trim();
    this._cidadeEstadoPais = cidadeEstadoPais.trim();
    this._fusoHorario = fusoHorario.trim();
    this._statusDisponibilidade = statusDisponibilidade.trim();
    this._fotoPerfil = fotoPerfil.trim();
    this._tituloHeroPrefixo = tituloHeroPrefixo.trim();
    this._tituloHeroDestaque = tituloHeroDestaque.trim();
    this._tituloHeroSufixo = tituloHeroSufixo.trim();
    this._subtituloHero = subtituloHero.trim();
    this._biografiaSobre = biografiaSobre.trim();
    this._badgesCore = Object.freeze([...badgesCore]);
    this._canaisContato = Object.freeze([...canaisContato]);

    Object.freeze(this);
  }

  get monograma() { return this._monograma; }
  get nomeCompleto() { return this._nomeCompleto; }
  get cargoFormacao() { return this._cargoFormacao; }
  get cidadeEstadoPais() { return this._cidadeEstadoPais; }
  get fusoHorario() { return this._fusoHorario; }
  get statusDisponibilidade() { return this._statusDisponibilidade; }
  get fotoPerfil() { return this._fotoPerfil; }
  get tituloHeroPrefixo() { return this._tituloHeroPrefixo; }
  get tituloHeroDestaque() { return this._tituloHeroDestaque; }
  get tituloHeroSufixo() { return this._tituloHeroSufixo; }
  get subtituloHero() { return this._subtituloHero; }
  get biografiaSobre() { return this._biografiaSobre; }
  get badgesCore() { return this._badgesCore; }
  get canaisContato() { return this._canaisContato; }

  /**
   * Formatação ubíqua para o card lateral de identidade.
   */
  obterLocalizacaoCompleta() {
    return `${this._cidadeEstadoPais} • ${this._fusoHorario}`;
  }

  /**
   * Busca um canal de contato específico pelo identificador (ex: 'github').
   * @param {string} idCanal
   */
  obterCanalPorId(idCanal) {
    const canal = this._canaisContato.find((c) => c.id === idCanal);
    if (!canal) {
      throw new Error(`Canal de contato "${idCanal}" não encontrado no perfil de ${this._nomeCompleto}.`);
    }
    return canal;
  }
}
