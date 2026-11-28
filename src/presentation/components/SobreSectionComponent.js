import { escapeHtml } from '../utils/dom.js';

/**
 * Componente de Apresentação: SobreSectionComponent
 * Renderiza a seção #sobre com a biografia oficial e fatos reais do portfólio.
 *
 * @param {HTMLElement} container
 * @param {{
 *   autor: import('../../domain/entities/PerfilAutor.js').PerfilAutor,
 *   totalProjetos: number,
 *   horaAtualBRT: string
 * }} props
 */
export function renderSobreSection(container, { autor, totalProjetos, horaAtualBRT }) {
  const totalFormatado = String(totalProjetos).padStart(2, '0');

  container.innerHTML = `
    <div class="section__header">
      <span class="section__eyebrow">Sobre</span>
      <h2 id="titulo-sobre" class="section__title">Fundamentos reais antes de qualquer atalho.</h2>
    </div>

    <div class="about-grid">
      <div class="about-card about-card--story">
        <p class="about-story__text">${escapeHtml(autor.biografiaSobre)}</p>

        <dl class="about-facts" aria-label="Resumo objetivo do portfólio">
          <div class="about-fact">
            <dt class="about-fact__label">Projetos publicados</dt>
            <dd class="about-fact__value" data-count-to="${escapeHtml(String(totalProjetos))}">${escapeHtml(totalFormatado)}</dd>
          </div>
          <div class="about-fact">
            <dt class="about-fact__label">Stack base</dt>
            <dd class="about-fact__value">HTML • CSS • JS</dd>
          </div>
          <div class="about-fact">
            <dt class="about-fact__label">Formação</dt>
            <dd class="about-fact__value">ADS</dd>
          </div>
        </dl>
      </div>

      <aside class="about-card about-card--specs" aria-label="Informações profissionais">
        <h3 class="about-specs__title">Perfil rápido</h3>
        <dl class="about-specs__list">
          <div class="about-specs__row">
            <dt>Nome</dt>
            <dd>${escapeHtml(autor.nomeCompleto)}</dd>
          </div>
          <div class="about-specs__row">
            <dt>Atuação</dt>
            <dd>${escapeHtml(autor.cargoFormacao)}</dd>
          </div>
          <div class="about-specs__row">
            <dt>Base</dt>
            <dd>${escapeHtml(autor.cidadeEstadoPais)}</dd>
          </div>
          <div class="about-specs__row">
            <dt>Fuso horário</dt>
            <dd>${escapeHtml(autor.fusoHorario)} <span class="about-specs__time" data-live-brt>(${escapeHtml(horaAtualBRT)})</span></dd>
          </div>
          <div class="about-specs__row">
            <dt>Status</dt>
            <dd class="about-specs__status">
              <span class="status-pill__dot" aria-hidden="true"></span>
              <span>Disponível para oportunidades</span>
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  `;
}
