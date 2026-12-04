/**
 * SOLUZ / FRAME Edition · Sprint 2: animated energy scenery.
 * Decorative only. Never modifies existing text, inputs, equations, app
 * navigation, price data, module simulation or the print report.
 */
(() => {
  'use strict';
  const sections = Array.from(document.querySelectorAll('.section'));
  if (!sections.length) return;
  const motionPreference = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : {matches:false};
  const svg = [
    '<svg viewBox="0 0 1200 530" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">',
    '<g class="frame-lines">',
    '<path class="frame-path frame-path--secondary" d="M-90 499 C172 370 235 418 426 300S760 102 1290 296"/>',
    '<path class="frame-path" d="M-125 490 C155 302 300 425 503 279S900 123 1320 244"/>',
    '<path class="frame-path frame-path--gold" d="M-135 509 C167 331 305 436 516 296S943 137 1322 260"/>',
    '<path class="frame-path frame-path--secondary" d="M-130 360 C173 120 387 229 602 186S895 289 1310 60"/>',
    '<path class="frame-path" d="M-130 378 C200 156 377 259 592 210S903 309 1322 94"/>',
    '<path class="frame-path frame-path--gold" d="M-130 395 C200 172 386 279 601 226S913 320 1325 116"/>',
    '</g>',
    '<circle class="frame-energy-disc frame-energy-disc--outer" cx="874" cy="252" r="210"/>',
    '<circle class="frame-energy-disc" cx="874" cy="252" r="138"/>',
    '<circle class="frame-energy-disc frame-energy-disc--outer" cx="874" cy="252" r="73"/>',
    '<circle class="frame-star" cx="705" cy="171" r="3.8"/>',
    '<circle class="frame-star frame-star--two" cx="950" cy="322" r="3"/>',
    '<circle class="frame-star frame-star--three" cx="1099" cy="188" r="4.2"/>',
    '</svg>'
  ].join('');

  // Populate ONLY an empty decorative container in each hero. The original
  // textual and functional nodes are not readjusted, replaced or restyled.
  sections.forEach(section => {
    const hero = section.querySelector('.hero');
    if (!hero || hero.querySelector('.frame-scene')) return;
    const layer = document.createElement('div');
    layer.className = 'frame-scene';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = svg;
    hero.insertBefore(layer, hero.firstChild);
  });

  // Optional viewport-linked parallax: one passive scroll listener for the
  // currently active hero, with at most one animation frame per change.
  let scheduled = false;
  function renderScene() {
    scheduled = false;
    if (motionPreference.matches) return;
    const hero = document.querySelector('.section.active .hero');
    if (!hero) return;
    const bounds = hero.getBoundingClientRect();
    const height = Math.max(window.innerHeight || 800, 1);
    const raw = (height - bounds.top) / Math.max(height + bounds.height, 1);
    const fraction = Math.max(0, Math.min(1, raw));
    hero.style.setProperty('--frame-scene-progress',fraction.toFixed(3));
  }
  function requestScene(){
    if (scheduled || motionPreference.matches) return;
    scheduled=true;
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(renderScene);
    } else {
      renderScene();
    }
  }
  if (!motionPreference.matches) {
    window.addEventListener('scroll',requestScene,{passive:true});
    window.addEventListener('resize',requestScene,{passive:true});
  }
  if ('MutationObserver' in window) {
    const observer = new MutationObserver(requestScene);
    sections.forEach(section => observer.observe(section,{
      attributes:true,attributeFilter:['class']
    }));
  }
  requestScene();
})();