import { escapeHtml } from '../utils/dom.js';

const ESTADOS_FOCO = Object.freeze([
  'Foco atual • Desenvolvedor Front-End',
  'Formação • ADS na Universidade Uníntese',
  'Próximo passo • Evolução para Full Stack',
]);

/**
 * Componente de Apresentação: SobreSectionComponent
 * Card editorial dividido: metade dedicada à fotografia de retrato e
 * metade ao texto com revelação cadenciada por frases e rotação suave de foco.
 *
 * @param {HTMLElement} container
 * @param {{
 *   autor: import('../../domain/entities/PerfilAutor.js').PerfilAutor,
 *   totalProjetos: number
 * }} props
 */
export function renderSobreSection(container, { autor, totalProjetos }) {
  const totalFormatado = String(totalProjetos).padStart(2, '0');

  // Quebra a biografia do domínio em frases para revelação escalonada limpa
  const frases = autor.biografiaSobre
    .split(/(?<=\.)\s+/)
    .map((frase) => frase.trim())
    .filter(Boolean);

  const frasesHtml = frases
    .map(
      (frase) => `
        <p class="about-story__sentence" data-about-sentence>${escapeHtml(frase)}</p>
      `
    )
    .join('');

  const estadosHtml = ESTADOS_FOCO.map(
    (texto, index) => `
      <span
        class="about-rotator__item ${index === 0 ? 'is-current' : ''}"
        data-rotator-item
        aria-hidden="${index === 0 ? 'false' : 'true'}"
      >${escapeHtml(texto)}</span>
    `
  ).join('');

  container.innerHTML = `
    <div class="section__header">
      <span class="section__eyebrow">Sobre</span>
      <h2 id="titulo-sobre" class="section__title">Fundamentos reais antes de qualquer atalho.</h2>
    </div>

    <article class="about-split">
      <div class="about-split__media" data-about-media>
        <img
          class="about-split__photo"
          src="${escapeHtml(autor.fotoPerfil)}"
          alt="Retrato de ${escapeHtml(autor.nomeCompleto)}"
          loading="lazy"
          decoding="async"
        />
        <div class="about-split__media-fade" aria-hidden="true"></div>
      </div>

      <div class="about-split__body">
        <div class="about-rotator" data-about-rotator aria-live="off">
          <span class="status-pill__dot" aria-hidden="true"></span>
          <div class="about-rotator__track">
            ${estadosHtml}
          </div>
        </div>

        <div class="about-story__flow">
          ${frasesHtml}
        </div>

        <div class="about-split__footer">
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

          <a class="about-specs__cta" href="#contato">Vamos conversar →</a>
        </div>
      </div>
    </article>
  `;
}
