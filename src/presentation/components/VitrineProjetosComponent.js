import { escapeHtml } from '../utils/dom.js';
import { ICONS } from '../utils/icons.js';

/**
 * Componente de Apresentação: VitrineProjetosComponent
 * Renderiza o Projeto Destaque (01) na coluna lateral do Hero e a grade dos
 * demais 8 projetos (02 -> 09) logo abaixo, consumindo apenas entidades ProjetoVitrine.
 */

/**
 * @param {HTMLElement} container
 * @param {import('../../domain/entities/ProjetoVitrine.js').ProjetoVitrine} projeto
 */
export function renderProjetoDestaque(container, projeto) {
  const nav = projeto.urlAoVivo.obterAtributosDeNavegacao();
  const arquivoEsperado = extrairNomeArquivo(projeto.caminhoImagem);

  container.innerHTML = `
    <article class="featured-card">
      <a
        class="featured-card__link"
        href="${escapeHtml(nav.href)}"
        target="${escapeHtml(nav.target)}"
        rel="${escapeHtml(nav.rel)}"
        aria-label="Abrir ${escapeHtml(projeto.obterTituloNumerado())} ao vivo em nova aba"
      >
        <div class="featured-card__chrome" aria-hidden="true">
          <span class="window-dot"></span>
          <span class="window-dot"></span>
          <span class="window-dot"></span>
          <span class="featured-card__badge">Destaque</span>
        </div>

        <div class="featured-card__media" data-media-box>
          <img
            class="featured-card__image"
            src="${escapeHtml(projeto.caminhoImagem)}"
            alt="${escapeHtml(projeto.textoAlternativo)}"
            loading="eager"
            decoding="async"
            data-preview-img
            data-fallback-code="${escapeHtml(projeto.ordem.formatar())}"
            data-fallback-title="${escapeHtml(projeto.titulo)}"
            data-fallback-file="${escapeHtml(arquivoEsperado)}"
          />
        </div>

        <div class="featured-card__footer">
          <div class="featured-card__meta">
            <h3 class="featured-card__title">${escapeHtml(projeto.obterTituloNumerado())}</h3>
            <p class="featured-card__description">${escapeHtml(projeto.descricaoCurta)}</p>
            <span class="project-stack-seal">${escapeHtml(projeto.obterSeloStackFormatado())}</span>
          </div>

          <span class="featured-card__cta">
            <span>Live Demo</span>
            ${ICONS.arrowUpRight}
          </span>
        </div>
      </a>
    </article>
  `;

  ativarFallbackDePreview(container);
}

/**
 * @param {HTMLElement} container
 * @param {readonly import('../../domain/entities/ProjetoVitrine.js').ProjetoVitrine[]} projetos
 */
export function renderVitrineSecundaria(container, projetos) {
  const cardsHtml = projetos
    .map((projeto) => {
      const nav = projeto.urlAoVivo.obterAtributosDeNavegacao();
      const arquivoEsperado = extrairNomeArquivo(projeto.caminhoImagem);

      return `
        <article class="project-card">
          <a
            class="project-card__link"
            href="${escapeHtml(nav.href)}"
            target="${escapeHtml(nav.target)}"
            rel="${escapeHtml(nav.rel)}"
            aria-label="Abrir ${escapeHtml(projeto.obterTituloNumerado())} ao vivo em nova aba"
          >
            <div class="project-card__media" data-media-box>
              <img
                class="project-card__image"
                src="${escapeHtml(projeto.caminhoImagem)}"
                alt="${escapeHtml(projeto.textoAlternativo)}"
                loading="lazy"
                decoding="async"
                data-preview-img
                data-fallback-code="${escapeHtml(projeto.ordem.formatar())}"
                data-fallback-title="${escapeHtml(projeto.titulo)}"
                data-fallback-file="${escapeHtml(arquivoEsperado)}"
              />
            </div>

            <div class="project-card__body">
              <div class="project-card__top">
                <h3 class="project-card__title">${escapeHtml(projeto.obterTituloNumerado())}</h3>
                <span class="project-card__arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
              </div>
              <p class="project-card__description">${escapeHtml(projeto.descricaoCurta)}</p>
              <span class="project-stack-seal">${escapeHtml(projeto.obterSeloStackFormatado())}</span>
            </div>
          </a>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="showcase-strip__header">
      <div class="showcase-strip__heading">
        <span class="section__eyebrow">Vitrine de Projetos</span>
        <h2 class="showcase-strip__title">Mais projetos publicados na Vercel</h2>
      </div>
      <span class="showcase-strip__counter">01 — 09 • HTML, CSS &amp; JS</span>
    </div>

    <div class="projects-grid">
      ${cardsHtml}
    </div>
  `;

  ativarFallbackDePreview(container);
}

/**
 * Graceful Degradation: caso a imagem do projeto ainda não esteja na pasta
 * assets/images/projetos/, substitui por um preview técnico limpo sem quebrar o layout.
 * @param {HTMLElement} container
 */
function ativarFallbackDePreview(container) {
  const imagens = container.querySelectorAll('[data-preview-img]');

  imagens.forEach((img) => {
    const aplicarFallback = () => {
      const box = img.closest('[data-media-box]');
      if (!box || box.querySelector('.preview-fallback')) return;

      const codigo = img.getAttribute('data-fallback-code') || '';
      const titulo = img.getAttribute('data-fallback-title') || '';
      const arquivo = img.getAttribute('data-fallback-file') || '';

      img.remove();
      const fallback = document.createElement('div');
      fallback.className = 'preview-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', `Prévia do projeto ${titulo}`);
      fallback.innerHTML = `
        <span class="preview-fallback__code">${escapeHtml(codigo)}</span>
        <span class="preview-fallback__title">${escapeHtml(titulo)}</span>
        <span class="preview-fallback__hint">${escapeHtml(arquivo)}</span>
      `;
      box.appendChild(fallback);
    };

    img.addEventListener('error', aplicarFallback, { once: true });

    // Caso a imagem já tenha falhado antes do listener ser anexado
    if (img.complete && img.naturalWidth === 0) {
      aplicarFallback();
    }
  });
}

/**
 * @param {string} caminho
 */
function extrairNomeArquivo(caminho) {
  const partes = caminho.split('/');
  return partes[partes.length - 1] || caminho;
}
