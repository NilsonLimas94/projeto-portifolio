import { escapeHtml } from '../utils/dom.js';

const ROTULO_CURTO_POR_DESTAQUE = Object.freeze({
  html: 'HTML5',
  css: 'CSS3',
  js: 'ES6+',
  git: 'GIT',
  vercel: 'DEPLOY',
});

/**
 * Componente de Apresentação: StackSectionComponent
 * Renderiza a seção #stack a partir da coleção de entidades HabilidadeTecnica.
 *
 * @param {HTMLElement} container
 * @param {readonly import('../../domain/entities/HabilidadeTecnica.js').HabilidadeTecnica[]} habilidades
 */
export function renderStackSection(container, habilidades) {
  const cardsHtml = habilidades
    .map((item, index) => {
      const selo = ROTULO_CURTO_POR_DESTAQUE[item.destaqueVisual] || 'TECH';
      const classeSpan = index < 3 ? 'stack-card--third' : 'stack-card--half';

      return `
        <article class="stack-card ${classeSpan}">
          <div class="stack-card__top">
            <span class="stack-chip stack-chip--${escapeHtml(item.destaqueVisual)}">
              ${escapeHtml(selo)}
            </span>
            <span class="stack-card__category">${escapeHtml(item.categoria)}</span>
          </div>
          <h3 class="stack-card__name">${escapeHtml(item.nome)}</h3>
          <p class="stack-card__details">${escapeHtml(item.detalhes)}</p>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="section__header">
      <span class="section__eyebrow">Stack Técnica</span>
      <h2 id="titulo-stack" class="section__title">Base sólida em Front-End puro e fluxo moderno de entrega.</h2>
      <p class="section__subtitle">
        Tecnologias aplicadas na construção, versionamento e publicação dos 9 projetos da vitrine.
      </p>
    </div>

    <div class="stack-bento">
      ${cardsHtml}
    </div>
  `;
}
