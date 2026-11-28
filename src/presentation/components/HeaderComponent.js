import { escapeHtml } from '../utils/dom.js';
import { ICONS } from '../utils/icons.js';

const LINKS_NAVEGACAO = Object.freeze([
  { id: 'projetos', rotulo: 'Projetos', href: '#projetos' },
  { id: 'stack', rotulo: 'Stack', href: '#stack' },
  { id: 'sobre', rotulo: 'Sobre', href: '#sobre' },
  { id: 'contato', rotulo: 'Contato', href: '#contato' },
]);

/**
 * Componente de Apresentação: HeaderComponent
 * Renderiza o monograma NL, o menu cápsula flutuante e o botão oficial do GitHub.
 *
 * @param {HTMLElement} container
 * @param {import('../../domain/entities/PerfilAutor.js').PerfilAutor} autor
 */
export function renderHeader(container, autor) {
  const canalGithub = autor.obterCanalPorId('github');
  const attrsGithub = canalGithub.url.obterAtributosDeNavegacao();

  const itensMenuHtml = LINKS_NAVEGACAO.map(
    (item, index) => `
      <li>
        <a
          class="nav-pill__link ${index === 0 ? 'is-active' : ''}"
          href="${escapeHtml(item.href)}"
          data-nav-link="${escapeHtml(item.id)}"
        >${escapeHtml(item.rotulo)}</a>
      </li>
    `
  ).join('');

  container.innerHTML = `
    <div class="container site-header__inner">
      <a class="brand-mark" href="#projetos" aria-label="${escapeHtml(autor.nomeCompleto)} — Início">
        <span>${escapeHtml(autor.monograma)}</span>
      </a>

      <nav class="nav-pill" data-nav-pill aria-label="Seções do portfólio">
        <span class="nav-pill__indicator" data-nav-indicator aria-hidden="true"></span>
        <ul class="nav-pill__list">
          ${itensMenuHtml}
        </ul>
      </nav>

      <div class="site-header__actions">
        <a
          class="github-pill"
          href="${escapeHtml(attrsGithub.href)}"
          target="${escapeHtml(attrsGithub.target)}"
          rel="${escapeHtml(attrsGithub.rel)}"
          aria-label="Abrir perfil do GitHub de ${escapeHtml(autor.nomeCompleto)} em nova aba"
        >
          ${ICONS.github}
          <span>${escapeHtml(canalGithub.rotulo)}</span>
        </a>

        <button
          type="button"
          class="menu-toggle"
          aria-expanded="false"
          aria-controls="mobile-nav-drawer"
          aria-label="Abrir menu de navegação"
          data-menu-toggle
        >
          <span class="menu-toggle__icon menu-toggle__icon--open" aria-hidden="true">${ICONS.menu}</span>
          <span class="menu-toggle__icon menu-toggle__icon--close" aria-hidden="true">${ICONS.close}</span>
        </button>
      </div>
    </div>

    <div
      id="mobile-nav-drawer"
      class="mobile-drawer t-dropdown"
      data-origin="top-right"
      data-mobile-drawer
      inert
    >
      <div class="container mobile-drawer__inner">
        <nav aria-label="Menu mobile">
          <ul class="mobile-drawer__list">
            ${LINKS_NAVEGACAO.map(
              (item) => `
                <li>
                  <a class="mobile-drawer__link" href="${escapeHtml(item.href)}" data-mobile-link>
                    ${escapeHtml(item.rotulo)}
                  </a>
                </li>
              `
            ).join('')}
          </ul>
        </nav>
      </div>
    </div>
  `;

  configurarMenuMobile(container);
}

/**
 * Controla abertura/fechamento acessível do menu mobile com transição origin-aware (Transitions.dev).
 * @param {HTMLElement} container
 */
function configurarMenuMobile(container) {
  const botao = container.querySelector('[data-menu-toggle]');
  const drawer = container.querySelector('[data-mobile-drawer]');
  if (!botao || !drawer) return;

  const closeMs =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dropdown-close-dur')) ||
    150;
  let closeTimer = null;

  const abrirMenu = () => {
    window.clearTimeout(closeTimer);
    drawer.removeAttribute('inert');
    drawer.classList.remove('is-closing');
    drawer.classList.add('is-open');
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-label', 'Fechar menu de navegação');
  };

  const fecharMenu = () => {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.classList.add('is-closing');
    drawer.setAttribute('inert', '');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu de navegação');

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      drawer.classList.remove('is-closing');
    }, closeMs);
  };

  botao.addEventListener('click', () => {
    if (botao.getAttribute('aria-expanded') === 'true') {
      fecharMenu();
    } else {
      abrirMenu();
    }
  });

  container.querySelectorAll('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', fecharMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && botao.getAttribute('aria-expanded') === 'true') {
      fecharMenu();
      botao.focus();
    }
  });
}
