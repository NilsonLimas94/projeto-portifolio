/**
 * Controlador da Camada de Apresentação: NavigationController
 *
 * Responsabilidade única (SRP): gerenciar comportamentos dinâmicos da página
 * (Scroll-Spy no menu cápsula, estado visual do header ao rolar e relógio BRT ao vivo).
 */

/**
 * Configura o Scroll-Spy usando IntersectionObserver para destacar a seção atual
 * no menu cápsula superior sem sobrecarregar o evento de scroll.
 */
export function iniciarScrollSpy() {
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));
  const secoes = links
    .map((link) => document.getElementById(link.getAttribute('data-nav-link') || ''))
    .filter(Boolean);

  if (links.length === 0 || secoes.length === 0) return;

  const definirAtivo = (idAtivo) => {
    let linkAtivo = null;
    links.forEach((link) => {
      const ativo = link.getAttribute('data-nav-link') === idAtivo;
      link.classList.toggle('is-active', ativo);
      if (ativo) {
        link.setAttribute('aria-current', 'location');
        linkAtivo = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (linkAtivo) {
      document.dispatchEvent(new CustomEvent('portfolio:nav-change', { detail: { link: linkAtivo } }));
    }
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visiveis = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visiveis.length > 0) {
          definirAtivo(visiveis[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    secoes.forEach((secao) => observer.observe(secao));
  }

  // Garante ativação do último item ("Contato") ao alcançar o fim da página
  const verificarExtremos = () => {
    const noTopo = window.scrollY < 80;
    const noFim =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    if (noTopo) {
      definirAtivo(secoes[0].id);
    } else if (noFim) {
      definirAtivo(secoes[secoes.length - 1].id);
    }
  };

  window.addEventListener('scroll', verificarExtremos, { passive: true });
}

/**
 * Aplica fundo sutil ao header sticky quando a página sai do topo.
 */
export function iniciarEstadoHeaderAoRolar() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const atualizar = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  atualizar();
  window.addEventListener('scroll', atualizar, { passive: true });
}

/**
 * Mantém a hora atual de Brasília (BRT) sincronizada a cada 30 segundos.
 * @param {import('../../infrastructure/services/RelogioBrasiliaService.js').RelogioBrasiliaService} relogioBRT
 */
export function iniciarRelogioAoVivo(relogioBRT) {
  const atualizar = () => {
    const hora = relogioBRT.obterHoraAtualBRT();

    document.querySelectorAll('[data-live-brt]').forEach((el) => {
      el.textContent = `(${hora})`;
    });

    document.querySelectorAll('[data-live-brt-title]').forEach((el) => {
      el.setAttribute('title', `Horário local em Brasília: ${hora} BRT`);
    });
  };

  atualizar();
  window.setInterval(atualizar, 30_000);
}
