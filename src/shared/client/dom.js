/**
 * dom.js — referências do DOM e constantes compartilhadas
 * ---------------------------------------------------------------
 * Importado pelos demais módulos. Como o script é carregado com
 * defer / type="module", o DOM já está pronto quando isto executa.
 */

export const header = document.querySelector('header');
export const burger = header.querySelector('.burger');
export const scrim = document.querySelector('.scrim');       // fundo escuro atrás do menu mobile
export const root = document.documentElement;                // <html>, onde fica o data-theme
export const themeBtn = header.querySelector('.theme-btn');

/** true quando o usuário pediu "menos animação" no sistema operacional. */
export const prefersReducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;

