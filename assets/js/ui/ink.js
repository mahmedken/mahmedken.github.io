// The hand-drawn marks: red pen circles, and the name written in Arabic.
// Styles: assets/css/ink.css.

import { h } from '../lib/dom.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Pen loops, drawn loosely on purpose: each overshoots where it started.
// `box` is the viewBox; the loop stretches to whatever box it is placed in.
const SHAPES = {
  oval: { box: '0 0 200 60', d: 'M110 7 C 52 3, 6 15, 8 32 C 10 52, 120 58, 176 45 C 204 37, 197 12, 150 8 C 130 6, 100 6, 78 11' },
  loop: { box: '0 0 100 100', d: 'M62 5 C 30 -1, 4 20, 5 50 C 6 79, 29 96, 54 95 C 81 94, 97 72, 95 46 C 93 21, 73 6, 44 7' },
};

// The filter that gives every circle a slight wobble (ink.css: filter: url(#rough)).
// Added to the page once, the first time a circle is drawn.
function ensureRoughFilter() {
  if (document.getElementById('rough')) return;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = `<filter id="rough" x="-5%" y="-20%" width="110%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/>
    <feDisplacementMap in="SourceGraphic" scale="2.4"/>
  </filter>`;
  document.body.append(svg);
}

/**
 * A pen circle to place around something. Give its parent `position: relative` and
 * position the circle with `inset` in CSS. It draws itself when an ancestor with
 * data-reveal scrolls into view.
 * @param {string} className - extra class for positioning
 * @param {'oval'|'loop'} [shape] - oval for words, loop for round things
 */
export function penRing(className = '', shape = 'oval') {
  ensureRoughFilter();
  const { box, d } = SHAPES[shape];
  const span = h('span', { class: `ring ${className}`.trim(), 'aria-hidden': 'true' });
  // The markup is fixed (nothing from content files), so innerHTML is safe here.
  span.innerHTML = `<svg viewBox="${box}" preserveAspectRatio="none" focusable="false"><path d="${d}" pathLength="1" vector-effect="non-scaling-stroke"/></svg>`;
  return span;
}

/** Draw a pen circle again from the start (used when the nav circle moves). */
export function redraw(ring) {
  const path = ring.querySelector('path');
  path.style.transition = 'none';
  path.style.strokeDashoffset = '1';
  void path.getBoundingClientRect(); // apply the reset before the transition comes back
  path.style.transition = '';
  path.style.strokeDashoffset = '0';
}

/**
 * The name in Arabic calligraphy. It writes itself in, right to left, when it scrolls
 * into view.
 * @param {string} text - the name in Arabic (content/profile.json: nameArabic)
 * @param {string} latinName - used for the tooltip
 * @param {string} [className]
 */
export function arabicName(text, latinName, className = '') {
  return h('p', {
    class: `arabic ${className}`.trim(),
    lang: 'ar',
    dir: 'rtl',
    title: `${latinName}, in Arabic`,
    'data-reveal': true,
  }, text);
}
