import { iniciarFoilDrift } from './FoilDriftRenderer.js';

/**
 * Controlador de Efeitos Visuais e Micro-interações (inspirado no OriginKit + Transitions.dev)
 *
 * 100% JavaScript puro + WebGL nativo + CSS Custom Properties, zero dependências externas,
 * respeitando prefers-reduced-motion e economizando CPU/bateria em abas ocultas.
 */

const REDUZIR_MOVIMENTO = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PONTEIRO_FINO = () =>
  window.matchMedia && window.matchMedia('(pointer: fine)').matches;

/**
 * Inicializa todos os efeitos visuais da Camada de Apresentação.
 */
export function iniciarEfeitosVisuais() {
  const reduzirMovimento = REDUZIR_MOVIMENTO();
  const ponteiroFino = PONTEIRO_FINO();

  iniciarPilulaDeslizanteMenu();

  // Fundo animado estilo Foil Drift (WebGL nativo com fallback automático para Aurora CSS)
  iniciarFoilDrift({ reduzirMovimento, ponteiroFino });

  if (reduzirMovimento) {
    return;
  }

  iniciarTransicoesDeEntrada();
  iniciarContadorSobre();
  iniciarRotacaoTextoSobre();

  if (ponteiroFino) {
    iniciarSpotlightNosCards();
    iniciarBotoesMagneticos();
  }
}

/**
 * 0. Coreografia de transições específicas por seção (100% GPU-only).
 * Um único IntersectionObserver dispara cada animação uma única vez e
 * desconecta (unobserve) imediatamente, mantendo zero custo contínuo no scroll.
 */
function iniciarTransicoesDeEntrada() {
  const raiz = document.documentElement;
  raiz.classList.add('js-motion-ready');

  // Dispara entrada assimétrica do Hero (Esquerda -> Direita) após o primeiro paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      raiz.classList.add('is-hero-entered');
      // Libera as regras de entrada após o pouso final para o hover voltar a ser imediato
      window.setTimeout(() => {
        raiz.classList.add('is-hero-settled');
      }, 2350);
    });
  });

  const alvos = [];

  /**
   * Registra elementos com variante de transição e delay cadenciado.
   * @param {string} seletor
   * @param {(el: Element, idx: number) => { tipo: string, delay: number }} configurar
   */
  const registrar = (seletor, configurar) => {
    const itens = document.querySelectorAll(seletor);
    itens.forEach((el, idx) => {
      const { tipo, delay } = configurar(el, idx);
      el.setAttribute('data-reveal', tipo);
      if (delay > 0) {
        el.style.setProperty('--reveal-delay', `${delay}ms`);
      }
      alvos.push(el);
    });
  };

  // Cabeçalhos das seções
  registrar('.showcase-strip__header, #stack .section__header, #sobre .section__header', () => ({
    tipo: 'rise',
    delay: 60,
  }));

  // Seção 2 (Vitrine 02..09): Giro 3D elegante alternando direção entre colunas
  registrar('.projects-grid .project-card', (_el, idx) => ({
    tipo: idx % 2 === 0 ? 'spin-left' : 'spin-right',
    delay: 120 + (idx % 4) * 145,
  }));

  // Seção 3 (Stack): Painéis 3D erguendo-se em perspectiva frontal
  registrar('.stack-bento .stack-card', (_el, idx) => ({
    tipo: 'tilt-up',
    delay: 140 + idx * 150,
  }));

  // Seção 4 (Sobre): Retrato entra pela esquerda e frases entram em cascata pela direita
  registrar('[data-about-media]', () => ({
    tipo: 'slide-left',
    delay: 80,
  }));
  registrar('[data-about-rotator]', () => ({
    tipo: 'slide-right',
    delay: 180,
  }));
  registrar('[data-about-sentence]', (_el, idx) => ({
    tipo: 'slide-right',
    delay: 300 + idx * 190,
  }));
  registrar('.about-split__footer', () => ({
    tipo: 'rise',
    delay: 640,
  }));

  // Seção 5 (Contato): Expansão do painel + giro suave dos 3 canais em cascata
  registrar('.contact-panel', () => ({
    tipo: 'zoom-panel',
    delay: 80,
  }));
  registrar('.contact-grid .contact-card', (_el, idx) => ({
    tipo: 'flip-card',
    delay: 280 + idx * 170,
  }));

  if (!('IntersectionObserver' in window) || alvos.length === 0) {
    alvos.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const alvo = entry.target;
        alvo.classList.add('is-revealed');
        observer.unobserve(alvo);

        // Após a conclusão da transição de entrada, remove o atributo para liberar o hover nativo
        const atraso = parseFloat(alvo.style.getPropertyValue('--reveal-delay')) || 0;
        window.setTimeout(() => {
          alvo.removeAttribute('data-reveal');
          alvo.classList.remove('is-revealed');
          alvo.style.removeProperty('--reveal-delay');
        }, 1250 + atraso);
      });
    },
    {
      rootMargin: '0px 0px -6% 0px',
      threshold: 0.08,
    }
  );

  alvos.forEach((el) => observer.observe(el));
}

/**
 * 1. Pílula deslizante contínua no menu cápsula (padrão Transitions.dev 16-tabs-sliding).
 * Desliza com suavidade tanto no Scroll-Spy quanto no clique e no hover.
 */
function iniciarPilulaDeslizanteMenu() {
  const nav = document.querySelector('[data-nav-pill]');
  const indicador = document.querySelector('[data-nav-indicator]');
  if (!nav || !indicador) return;

  const links = Array.from(nav.querySelectorAll('[data-nav-link]'));
  if (links.length === 0) return;

  const obterAtivo = () => links.find((l) => l.classList.contains('is-active')) || links[0];

  const moverPara = (link, animar) => {
    if (!link) return;
    const rectNav = nav.getBoundingClientRect();
    const rectLink = link.getBoundingClientRect();
    const x = rectLink.left - rectNav.left;
    const largura = rectLink.width;

    if (!animar) {
      const anterior = indicador.style.transition;
      indicador.style.transition = 'none';
      indicador.style.transform = `translateX(${x}px)`;
      indicador.style.width = `${largura}px`;
      indicador.style.opacity = '1';
      void indicador.offsetWidth;
      indicador.style.transition = anterior;
    } else {
      indicador.style.transform = `translateX(${x}px)`;
      indicador.style.width = `${largura}px`;
      indicador.style.opacity = '1';
    }
  };

  links.forEach((link) => {
    link.addEventListener('mouseenter', () => moverPara(link, true));
    link.addEventListener('focus', () => moverPara(link, true));
  });

  nav.addEventListener('mouseleave', () => moverPara(obterAtivo(), true));

  document.addEventListener('portfolio:nav-change', (event) => {
    const link = event.detail?.link || obterAtivo();
    moverPara(link, true);
  });

  window.addEventListener('resize', () => moverPara(obterAtivo(), false));
  requestAnimationFrame(() => moverPara(obterAtivo(), false));
}

/**
 * 2. Spotlight radial + borda iluminada acompanhando o cursor sobre cada card.
 */
function iniciarSpotlightNosCards() {
  const seletores = [
    '.identity-card',
    '.featured-card',
    '.project-card',
    '.stack-card',
    '.about-split',
    '.contact-card',
  ].join(', ');

  const cards = document.querySelectorAll(seletores);

  cards.forEach((card) => {
    card.classList.add('has-spotlight');

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
    });
  });
}

/**
 * 3. Atração magnética sutil (±3px) nos botões principais do Hero e GitHub.
 */
function iniciarBotoesMagneticos() {
  const botoes = document.querySelectorAll('.btn--primary, .btn--secondary, .github-pill');
  const forca = 0.14;

  botoes.forEach((btn) => {
    btn.addEventListener('pointermove', (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * forca;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * forca;
      const clampedX = Math.max(-4, Math.min(4, dx));
      const clampedY = Math.max(-3, Math.min(3, dy));
      btn.style.setProperty('--mag-x', `${clampedX.toFixed(2)}px`);
      btn.style.setProperty('--mag-y', `${clampedY.toFixed(2)}px`);
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--mag-x', '0px');
      btn.style.setProperty('--mag-y', '0px');
    });
  });
}

/**
 * 4. Contador animado preciso (00 -> 09) na seção Sobre quando entra na viewport.
 */
function iniciarContadorSobre() {
  const elemento = document.querySelector('[data-count-to]');
  if (!elemento || !('IntersectionObserver' in window)) return;

  const alvo = Number(elemento.getAttribute('data-count-to'));
  if (!Number.isFinite(alvo) || alvo <= 0) return;

  const animar = () => {
    const duracao = 1100;
    const inicio = performance.now();

    const passo = (agora) => {
      const progresso = Math.min(1, (agora - inicio) / duracao);
      const eased = 1 - Math.pow(1 - progresso, 3);
      const atual = Math.round(eased * alvo);
      elemento.textContent = String(atual).padStart(2, '0');

      if (progresso < 1) {
        requestAnimationFrame(passo);
      }
    };

    requestAnimationFrame(passo);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animar();
        observer.disconnect();
      }
    },
    { threshold: 0.45 }
  );

  observer.observe(elemento);
}

/**
 * 5. Rotação suave de frases de foco na seção Sobre (Text States Swap — GPU-only).
 * Pausa automaticamente no hover e quando a aba está oculta.
 */
function iniciarRotacaoTextoSobre() {
  const container = document.querySelector('[data-about-rotator]');
  if (!container) return;

  const itens = Array.from(container.querySelectorAll('[data-rotator-item]'));
  if (itens.length < 2) return;

  let indice = 0;
  let pausado = false;

  container.addEventListener('mouseenter', () => { pausado = true; });
  container.addEventListener('mouseleave', () => { pausado = false; });

  window.setInterval(() => {
    if (pausado || document.hidden) return;

    const atual = itens[indice];
    const proximoIndice = (indice + 1) % itens.length;
    const proximo = itens[proximoIndice];

    atual.classList.remove('is-current');
    atual.classList.add('is-leaving');
    atual.setAttribute('aria-hidden', 'true');

    proximo.classList.remove('is-leaving');
    proximo.classList.add('is-current');
    proximo.setAttribute('aria-hidden', 'false');

    window.setTimeout(() => {
      atual.classList.remove('is-leaving');
    }, 600);

    indice = proximoIndice;
  }, 3600);
}
