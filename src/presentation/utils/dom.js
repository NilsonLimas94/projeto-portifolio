/**
 * Utilitários da Camada de Apresentação para manipulação segura de texto e DOM.
 */

const MAPA_ESCAPE = Object.freeze({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
});

/**
 * Escapa caracteres HTML especiais para prevenir injeção de marcação (XSS).
 * @param {string} texto
 */
export function escapeHtml(texto) {
  return String(texto).replace(/[&<>"']/g, (char) => MAPA_ESCAPE[char]);
}

/**
 * Busca um slot no DOM por data-slot com erro explícito em caso de ausência.
 * @param {string} nomeSlot
 * @param {ParentNode} [raiz]
 * @returns {HTMLElement}
 */
export function obterSlot(nomeSlot, raiz = document) {
  const elemento = raiz.querySelector(`[data-slot="${nomeSlot}"]`);
  if (!elemento) {
    throw new Error(`Slot de apresentação "[data-slot='${nomeSlot}']" não encontrado no DOM.`);
  }
  return elemento;
}
