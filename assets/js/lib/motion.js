// Scroll-driven behavior shared by the sections. Everything here respects
// "reduce motion" in the visitor's system settings.

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Add .is-visible to each [data-reveal] element the first time it scrolls into view.
 * CSS decides what that means (ink.css: pen circles draw, the Arabic name writes in).
 */
export function revealOnScroll(root = document) {
  const targets = root.querySelectorAll('[data-reveal]');
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -15% 0px' });
  targets.forEach((el) => observer.observe(el));
}

/**
 * Call onChange(index) whenever the section at the top of the window changes.
 * A section counts as current once its top passes `line` px from the top of the window;
 * at the very bottom of the page the last section wins. index is -1 above the first one.
 */
export function scrollSpy(ids, onChange, line = 150) {
  const targets = ids.map((id) => document.getElementById(id));
  let current = null;

  const update = (force = false) => {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let active = -1;
    targets.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top <= line) active = i;
    });
    if (atBottom && active >= 0) active = targets.length - 1;
    if (force || active !== current) {
      current = active;
      onChange(active);
    }
  };

  let queued = false;
  const schedule = (force) => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update(force);
    });
  };
  window.addEventListener('scroll', () => schedule(false), { passive: true });
  window.addEventListener('resize', () => schedule(true));
  document.fonts?.ready.then(() => update(true)); // positions shift once the web fonts arrive
  update(true);
}
