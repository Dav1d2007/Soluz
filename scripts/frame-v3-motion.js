/**
 * SOLUZ / FRAME Edition · complementary visual microinteractions.
 * Pure presentation: no numeric input, simulator, route or report state is written.
 * The legacy SOLUZ navigation and calculation scripts remain untouched.
 */
(() => {
  'use strict';

  const app = document.querySelector('.app');
  const intro = document.getElementById('introOverlay');
  const entry = document.getElementById('enterSoluz');
  const tip = document.getElementById('introTipText');
  const viewport = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(pointer: fine)');
  const canMove = () => !viewport.matches;
  const canHover = () => canMove() && pointer.matches;
  const schedule = window.requestAnimationFrame
    ? callback => window.requestAnimationFrame(callback)
    : callback => callback();

  // Label the visible chapter for CSS accents, without altering navigation.
  const sectionNames = new Set([
    'inicio', 'recursos', 'generacion', 'transmision', 'distribucion',
    'datos', 'solar', 'aula', 'cotizador'
  ]);
  function syncSection() {
    if (!app) return;
    const active = document.querySelector('.section.active');
    const id = active && active.id;
    if (sectionNames.has(id)) app.dataset.frameChapter = id;
  }
  syncSection();
  if (app && 'MutationObserver' in window) {
    const sections = Array.from(app.querySelectorAll('.section'));
    const sectionObserver = new MutationObserver(syncSection);
    sections.forEach(el => sectionObserver.observe(el, {
      attributes: true, attributeFilter: ['class']
    }));
  }

  // Soft tracking light on visual-only hero backgrounds.
  // No DOM creation, no mouse interaction with calculators.
  if (canHover() && app) {
    let queued = false;
    let target = null;
    let x = 50, y = 50;
    app.addEventListener('pointermove', event => {
      const hero = event.target.closest && event.target.closest('.hero');
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      target = hero;
      x = Math.max(0, Math.min(100,
        100 * (event.clientX - bounds.left) / Math.max(1, bounds.width)));
      y = Math.max(0, Math.min(100,
        100 * (event.clientY - bounds.top) / Math.max(1, bounds.height)));
      if (queued) return;
      queued = true;
      schedule(() => {
        queued = false;
        if (target) {
          target.style.setProperty('--frame-focus-x', x.toFixed(1) + '%');
          target.style.setProperty('--frame-focus-y', y.toFixed(1) + '%');
        }
      });
    }, {passive: true});
  }

  // Magnetic CTA arrow follows a few pixels; the actual button never moves
  // out from under the pointer or loses keyboard focus.
  if (entry && canHover()) {
    const arrow = entry.querySelector('.landing-enter-arrow');
    if (arrow) {
      entry.addEventListener('pointermove', event => {
        const r = entry.getBoundingClientRect();
        const dx = ((event.clientX - r.left) / Math.max(1, r.width) - .5) * 9;
        const dy = ((event.clientY - r.top) / Math.max(1, r.height) - .5) * 7;
        arrow.style.translate = dx.toFixed(1) + 'px ' + dy.toFixed(1) + 'px';
      }, {passive: true});
      entry.addEventListener('pointerleave', () => {
        arrow.style.translate = '';
      });
      entry.addEventListener('blur', () => {
        arrow.style.translate = '';
      });
    }
  }

  // Animate a visual change to the pre-existing rotating landing tip.
  // Text is never substituted or reworded.
  if (tip && canMove() && 'MutationObserver' in window) {
    const tipObserver = new MutationObserver(() => {
      if (!canMove() || !tip.animate) return;
      tip.animate(
        [{opacity: .55, transform: 'translateY(5px)'},
         {opacity: 1, transform: 'translateY(0)'}],
        {duration: 470, easing: 'cubic-bezier(.2,.8,.2,1)'}
      );
    });
    tipObserver.observe(tip, {childList:true, characterData:true, subtree:true});
  }

  // Decorative elements are never tabbable or clickable. This class only
  // signals that the progressive-enhancement script is active.
  document.documentElement.classList.add('frame-v3-motion-ready');
})();