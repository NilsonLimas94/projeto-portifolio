import { escapeHtml } from '../utils/dom.js';

/**
 * Componente de Apresentação: HeroComponent
 * Renderiza a proposta de valor à esquerda e o Widget de Identidade à direita,
 * deixando o slot dedicado para o Projeto Destaque (01) que entra no Bloco 5.
 *
 * @param {HTMLElement} container
 * @param {{
 *   autor: import('../../domain/entities/PerfilAutor.js').PerfilAutor,
 *   horaAtualBRT: string
 * }} props
 */
export function renderHero(container, { autor, horaAtualBRT }) {
  const badgesHtml = autor.badgesCore
    .map(
      (tech) => `
        <span class="tech-badge tech-badge--${escapeHtml(tech.variante)}" title="${escapeHtml(tech.nomeCompleto)}">
          ${escapeHtml(tech.sigla)}
        </span>
      `
    )
    .join('');

  container.innerHTML = `
    <div class="hero-copy">
      <div class="status-pill" role="status">
        <span class="status-pill__dot" aria-hidden="true"></span>
        <span>${escapeHtml(autor.statusDisponibilidade)}</span>
      </div>

      <h1 id="hero-titulo" class="hero-copy__title">
        ${escapeHtml(autor.tituloHeroPrefixo)}
        <span class="hero-copy__accent">${escapeHtml(autor.tituloHeroDestaque)}</span>
        ${escapeHtml(autor.tituloHeroSufixo)}
      </h1>

      <p class="hero-copy__subtitle">
        ${escapeHtml(autor.subtituloHero)}
      </p>

      <div class="hero-copy__actions">
        <a class="btn btn--primary" href="#vitrine-projetos">Explorar Projetos</a>
        <a class="btn btn--secondary" href="#contato">Entrar em Contato</a>
      </div>
    </div>

    <div class="hero-side">
      <aside class="identity-card" aria-label="Identidade do desenvolvedor">
        <div class="identity-card__avatar-wrap">
          <img
            class="identity-card__avatar"
            src="${escapeHtml(autor.fotoPerfil)}"
            alt="Foto de perfil de ${escapeHtml(autor.nomeCompleto)}"
            width="80"
            height="80"
          />
        </div>

        <div class="identity-card__body">
          <h2 class="identity-card__name">${escapeHtml(autor.nomeCompleto)}</h2>
          <p class="identity-card__role">${escapeHtml(autor.cargoFormacao)}</p>
          <p
            class="identity-card__location"
            data-live-brt-title
            title="Horário local em Brasília: ${escapeHtml(horaAtualBRT)} BRT"
          >
            ${escapeHtml(autor.obterLocalizacaoCompleta())}
          </p>
          <div class="identity-card__badges" aria-label="Tecnologias principais">
            ${badgesHtml}
          </div>
        </div>
      </aside>

      <!-- Slot reservado para o Bloco 5 (Card de Destaque: 01 — Aplicativo de Clima) -->
      <div class="featured-slot" data-slot="projeto-destaque"></div>
    </div>
  `;
}
