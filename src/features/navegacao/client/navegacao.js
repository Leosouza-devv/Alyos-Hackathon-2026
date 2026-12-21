/**
 * navegacao.js — seção ativa (scroll spy)
 */
import { header } from '../../../shared/client/dom.js';

/** Seções que o menu acompanha (além de "top", que é o início da página). */
export const NAV_SECTION_IDS = ['projeto', 'cenarios', 'ajuda'];

/**
 * Scroll spy: descobre qual seção está em vista e marca o link
 * correspondente do menu (desktop e mobile) como ativo.
 * Também aplica a sombra do header quando a página já rolou.
 */
export function updateActiveSection() {
  const y = scrollY + 110;   // 110px = folga para o header fixo
  let current = 'top';

  // A última seção cujo topo já passou da linha de leitura é a atual.
  NAV_SECTION_IDS.forEach(id => {
    const section = document.getElementById(id);
    if (section && section.offsetTop <= y) current = id;
  });

  // A última seção pode ser menor que a janela.
  const reachedBottom = innerHeight + scrollY >= document.body.scrollHeight - 4;
  if (reachedBottom) current = 'ajuda';

  // No topo, "Início" sempre vence.
  if (scrollY < 120) current = 'top';

  header.querySelectorAll('[data-s]').forEach(link => {
    const isActive = link.dataset.s === current;
    link.classList.toggle('on', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  header.classList.toggle('scrolled', scrollY > 8);
}

/** Anima apenas as âncoras da página, sem interferir nos diálogos. */
function initRolagem() {
  const raiz = document.documentElement;
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  const botao = document.getElementById('movimento');
  let quadro = 0;

  function cancelar() {
    cancelAnimationFrame(quadro);
    quadro = 0;
  }

  function configurar(ativar) {
    cancelar();
    botao.hidden = !reduzir.matches;
    botao.setAttribute('aria-pressed', String(ativar));
    botao.textContent = ativar ? 'Desativar animações do menu' : 'Ativar animações do menu';
    raiz.classList.toggle('animar-menu', ativar);
  }
  configurar(false);
  reduzir.addEventListener('change', () => configurar(false));
  botao.addEventListener('click', () => configurar(!raiz.classList.contains('animar-menu')));

  for (const evento of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'pagehide']) {
    addEventListener(evento, cancelar, { passive: true });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    if (reduzir.matches && !raiz.classList.contains('animar-menu')) return;
    const destino = document.getElementById(link.hash.slice(1));
    if (!destino || destino.closest('dialog')) return;

    event.preventDefault();
    cancelar();
    // Registra a âncora antes de rolar para preservar a posição ao voltar.
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    const origem = scrollY;
    const margem = parseFloat(getComputedStyle(raiz).scrollPaddingTop) || header.offsetHeight;
    const topo = destino.getBoundingClientRect().top + origem - margem;
    const fim = Math.max(0, Math.min(topo, raiz.scrollHeight - innerHeight));
    const duracao = Math.min(1050, 540 + Math.abs(fim - origem) * 0.18);
    let inicio;

    function mover(tempo) {
      inicio ??= tempo;
      const t = Math.min(1, (tempo - inicio) / duracao);
      const progresso = t * t * (3 - 2 * t);
      // O CSS mantém a rolagem nativa como alternativa quando não há JS.
      scrollTo({ top: origem + (fim - origem) * progresso, behavior: 'instant' });
      if (t < 1) {
        quadro = requestAnimationFrame(mover);
        return;
      }
      quadro = 0;
      if (!destino.hasAttribute('tabindex')) {
        destino.setAttribute('tabindex', '-1');
        destino.addEventListener('blur', () => destino.removeAttribute('tabindex'), { once: true });
      }
      destino.focus({ preventScroll: true });
    }
    quadro = requestAnimationFrame(mover);
  });
}

/** Mantém o link atual sincronizado com a rolagem e as mudanças de layout. */
export function initNavegacao() {
  initRolagem();
  addEventListener('scroll', updateActiveSection, { passive: true });
  addEventListener('resize', updateActiveSection);
  document.fonts?.ready.then(updateActiveSection);
  updateActiveSection();
}
