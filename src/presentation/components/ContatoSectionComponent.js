import { escapeHtml } from '../utils/dom.js';
import { ICONS } from '../utils/icons.js';

/**
 * Componente de Apresentação: ContatoSectionComponent
 * Renderiza a seção #contato em cards horizontais compactos e simétricos:
 * ícone + informações lado a lado e ação discreta alinhada à direita.
 *
 * @param {HTMLElement} container
 * @param {import('../../domain/entities/PerfilAutor.js').PerfilAutor} autor
 */
export function renderContatoSection(container, autor) {
  const cardsHtml = autor.canaisContato
    .map((canal) => {
      const nav = canal.url.obterAtributosDeNavegacao();
      const iconeSvg = ICONS[canal.icone] || ICONS.arrowUpRight;
      const ehEmail = canal.url.ehEmail;

      if (ehEmail) {
        return `
          <article class="contact-card">
            <div class="contact-card__top">
              <div class="contact-card__brand">
                <span class="contact-card__icon contact-card__icon--${escapeHtml(canal.icone)}">${iconeSvg}</span>
                <span class="contact-card__label">${escapeHtml(canal.rotulo)}</span>
              </div>

              <button
                type="button"
                class="contact-card__copy-pill"
                data-copy-email="${escapeHtml(canal.valorExibido)}"
                aria-label="Copiar endereço de e-mail ${escapeHtml(canal.valorExibido)}"
              >
                <span class="t-success-check" data-state="out" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4.5 10.5L8.2 14.2L15.8 6.5"
                      stroke="currentColor"
                      stroke-width="2.1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span data-copy-label>Copiar</span>
              </button>
            </div>

            <a
              class="contact-card__value-link"
              href="${escapeHtml(nav.href)}"
              target="${escapeHtml(nav.target)}"
              aria-label="Enviar e-mail para ${escapeHtml(canal.valorExibido)}"
            >
              ${escapeHtml(canal.valorExibido)}
            </a>
          </article>
        `;
      }

      return `
        <article class="contact-card">
          <a
            class="contact-card__full-link"
            href="${escapeHtml(nav.href)}"
            target="${escapeHtml(nav.target)}"
            ${nav.rel ? `rel="${escapeHtml(nav.rel)}"` : ''}
            aria-label="${escapeHtml(canal.rotulo)}: ${escapeHtml(canal.valorExibido)}"
          >
            <div class="contact-card__top">
              <div class="contact-card__brand">
                <span class="contact-card__icon contact-card__icon--${escapeHtml(canal.icone)}">${iconeSvg}</span>
                <span class="contact-card__label">${escapeHtml(canal.rotulo)}</span>
              </div>
              <span class="contact-card__arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
            </div>
            <span class="contact-card__value">${escapeHtml(canal.valorExibido)}</span>
          </a>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="contact-panel">
      <div class="section__header contact-panel__header">
        <span class="section__eyebrow">Contato</span>
        <h2 id="titulo-contato" class="section__title">Aberto a oportunidades em Front-End e estágio em ADS.</h2>
        <p class="section__subtitle">
          Escolha o canal mais prático para conversar sobre projetos, vagas ou colaborações.
        </p>
      </div>

      <div class="contact-grid">
        ${cardsHtml}
      </div>

      <p class="sr-only" aria-live="polite" data-copy-feedback></p>
    </div>
  `;

  configurarCopiaDeEmail(container);
}

/**
 * Permite copiar o e-mail oficial com feedback visual e para leitores de tela.
 * @param {HTMLElement} container
 */
function configurarCopiaDeEmail(container) {
  const botao = container.querySelector('[data-copy-email]');
  const rotulo = container.querySelector('[data-copy-label]');
  const check = container.querySelector('.t-success-check');
  const checkPath = check?.querySelector('path');
  const feedback = container.querySelector('[data-copy-feedback]');
  if (!botao) return;

  // Calibra stroke-dasharray dinamicamente com getTotalLength() (Transitions.dev 10-success-check)
  let comprimentoTraço = 20;
  if (checkPath && typeof checkPath.getTotalLength === 'function') {
    comprimentoTraço = Math.ceil(checkPath.getTotalLength()) + 1;
    checkPath.style.strokeDasharray = String(comprimentoTraço);
    checkPath.style.strokeDashoffset = String(comprimentoTraço);
  }

  let timeoutId = null;

  botao.addEventListener('click', async () => {
    const email = botao.getAttribute('data-copy-email') || '';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }

      if (rotulo) rotulo.textContent = 'Copiado!';
      botao.classList.add('is-copied');

      if (check && checkPath) {
        check.setAttribute('data-state', 'out');
        checkPath.style.strokeDashoffset = String(comprimentoTraço);
        void check.offsetWidth;
        check.setAttribute('data-state', 'in');
      }

      if (feedback) feedback.textContent = `Endereço ${email} copiado para a área de transferência.`;

      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        if (rotulo) rotulo.textContent = 'Copiar';
        botao.classList.remove('is-copied');
        if (check && checkPath) {
          check.setAttribute('data-state', 'out');
          checkPath.style.strokeDashoffset = String(comprimentoTraço);
        }
        if (feedback) feedback.textContent = '';
      }, 2400);
    } catch {
      if (rotulo) rotulo.textContent = 'Use o link acima';
    }
  });
}
