// Inline SVG icons. To add an icon, add an entry here and use its name in a content file.
// "fill" icons are solid shapes (brand marks); the rest are drawn with strokes.

const SVG_NS = 'http://www.w3.org/2000/svg';

const ICONS = {
  // Links
  email: { paths: ['M3 5h18v14H3z', 'm3.5 7 8.5 6 8.5-6'] },
  scholar: {
    fill: true,
    paths: ['M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z'],
  },
  github: {
    fill: true,
    paths: ['M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'],
  },
  linkedin: {
    fill: true,
    paths: ['M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9.5 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21h-4z'],
  },

  // Publication links
  pdf: { paths: ['M6 3h8l5 5v13H6z', 'M14 3v5h5'] },
  code: { paths: ['m8 7-5 5 5 5', 'm16 7 5 5-5 5'] },
  doi: { paths: ['M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'] },
  web: { paths: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M3 12h18', 'M12 3c2.5 3 2.5 15 0 18', 'M12 3c-2.5 3-2.5 15 0 18'] },
  quote: { paths: ['M7 7h4v4c0 3-2 5-4 6', 'M15 7h4v4c0 3-2 5-4 6'] },

  // Hobbies (content/hobbies.json)
  pan: { paths: ['M10 6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z', 'M16.5 13H22'] },
  dumbbell: { paths: ['M6.5 7v10', 'M17.5 7v10', 'M3.5 9.5v5', 'M20.5 9.5v5', 'M6.5 12h11'] },
  football: { paths: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'm12 7.5 4 2.9-1.5 4.6h-5L8 10.4z'] },
  suitcase: { paths: ['M3.5 8h17v12h-17z', 'M9 8V5h6v3', 'M7.5 8v12', 'M16.5 8v12'] },
};

/**
 * Build an <svg> element for a named icon.
 * @param {string} name - key in ICONS
 * @param {number} size - width and height in px
 * @param {number} [strokeWidth]
 */
export function icon(name, size = 20, strokeWidth = 1.8) {
  const def = ICONS[name];
  if (!def) {
    console.warn(`Unknown icon "${name}". Add it to assets/js/lib/icons.js.`);
    return null;
  }
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  if (def.fill) {
    svg.setAttribute('fill', 'currentColor');
  } else {
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', strokeWidth);
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
  }
  for (const d of def.paths) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  return svg;
}
