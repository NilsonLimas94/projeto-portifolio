import { escapeHtml } from '../utils/dom.js';

/**
 * Componente de Apresentação: FooterComponent
 * Rodapé minimalista alinhado às bordas do container principal.
 *
 * @param {HTMLElement} container
 * @param {import('../../domain/entities/PerfilAutor.js').PerfilAutor} autor
 */
export function renderFooter(container, autor) {
  const anoAtual = new Date().getFullYear();

  container.innerHTML = `
    <div class="container site-footer__inner">
      <div class="site-footer__brand">
        <span class="site-footer__monogram" aria-hidden="true">${escapeHtml(autor.monograma)}</span>
        <span class="site-footer__identity">
          ${escapeHtml(autor.nomeCompleto)} • ${escapeHtml(autor.cidadeEstadoPais)}
        </span>
      </div>

      <nav class="site-footer__nav" aria-label="Navegação do rodapé">
        <a href="#projetos">Projetos</a>
        <a href="#stack">Stack</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>

      <p class="site-footer__copy">
        © ${anoAtual} — HTML, CSS e JavaScript puro.
      </p>
    </div>
  `;
}
