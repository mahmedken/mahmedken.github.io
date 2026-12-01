// Minimal BibTeX parser for content/publications.bib.
// Handles @type{key, field = {...} | "..." | number | macro, ...}, nested braces,
// % comment lines between entries, and month macros (jan ... dec).

const MONTHS = {
  jan: 'January', feb: 'February', mar: 'March', apr: 'April', may: 'May', jun: 'June',
  jul: 'July', aug: 'August', sep: 'September', oct: 'October', nov: 'November', dec: 'December',
};

const SKIPPED_TYPES = new Set(['comment', 'preamble', 'string']);

/**
 * Parse a .bib file.
 * @returns {Array<{type: string, key: string, fields: Object<string,string>, raw: string}>}
 *   Field names are lower-case; values keep their LaTeX (use latexToText to display them).
 */
export function parseBibtex(text) {
  const entries = [];
  let i = 0;

  while (i < text.length) {
    const ch = text[i];
    if (ch === '%') { i = skipLine(text, i); continue; }
    if (ch !== '@') { i += 1; continue; }

    const start = i;
    const open = text.slice(i).search(/[{(]/);
    if (open < 0) break;
    const type = text.slice(i + 1, i + open).trim().toLowerCase();
    const end = matchingClose(text, i + open);
    const body = text.slice(i + open + 1, end);
    i = end + 1;

    if (SKIPPED_TYPES.has(type)) continue;
    const comma = body.indexOf(',');
    const key = body.slice(0, comma).trim();
    entries.push({ type, key, fields: parseFields(body.slice(comma + 1)), raw: text.slice(start, end + 1) });
  }
  return entries;
}

function skipLine(text, i) {
  const nl = text.indexOf('\n', i);
  return nl < 0 ? text.length : nl + 1;
}

/** Index of the brace/paren that closes the one at `openIndex`. */
function matchingClose(text, openIndex) {
  const openCh = text[openIndex];
  const closeCh = openCh === '{' ? '}' : ')';
  let depth = 0;
  for (let j = openIndex; j < text.length; j += 1) {
    if (text[j] === openCh) depth += 1;
    else if (text[j] === closeCh) {
      depth -= 1;
      if (depth === 0) return j;
    }
  }
  throw new Error('Unbalanced braces in publications.bib');
}

function parseFields(src) {
  const fields = {};
  let i = 0;
  while (i < src.length) {
    const eq = src.indexOf('=', i);
    if (eq < 0) break;
    const name = src.slice(i, eq).replace(/[\s,]/g, '').toLowerCase();
    let j = eq + 1;
    const parts = [];

    // A value can be several pieces joined with #.
    for (;;) {
      while (/\s/.test(src[j])) j += 1;
      if (src[j] === '{') {
        const end = matchingClose(src, j);
        parts.push(src.slice(j + 1, end));
        j = end + 1;
      } else if (src[j] === '"') {
        const end = src.indexOf('"', j + 1);
        parts.push(src.slice(j + 1, end));
        j = end + 1;
      } else {
        const m = /^[^,\s#}]+/.exec(src.slice(j));
        const token = m ? m[0] : '';
        parts.push(MONTHS[token.toLowerCase()] ?? token);
        j += token.length;
      }
      while (/\s/.test(src[j])) j += 1;
      if (src[j] === '#') { j += 1; continue; }
      break;
    }

    if (name) fields[name] = parts.join('');
    const comma = src.indexOf(',', j);
    i = comma < 0 ? src.length : comma + 1;
  }
  return fields;
}

/** Convert common LaTeX markup in a field value to plain text. */
export function latexToText(value = '') {
  return value
    .replace(/\\(?:textit|textbf|emph|textsc|texttt)\s*\{([^{}]*)\}/g, '$1')
    .replace(/\\&/g, '&')
    .replace(/\\%/g, '%')
    .replace(/\\_/g, '_')
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/~/g, ' ')
    .replace(/\\'\{?([aeiouAEIOU])\}?/g, (_, c) => c.normalize('NFD') + '́')
    .replace(/\\"\{?([aeiouAEIOU])\}?/g, (_, c) => c + '̈')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .normalize('NFC')
    .trim();
}

/**
 * Split a BibTeX author field into display names.
 * "Ahmed, Mohamed and Singh, Lisa" -> ["Mohamed Ahmed", "Lisa Singh"]
 */
export function splitAuthors(value = '') {
  return value
    .split(/\s+and\s+/)
    .map((name) => {
      const clean = latexToText(name);
      if (!clean.includes(',')) return clean;
      const [last, first] = clean.split(',').map((s) => s.trim());
      return `${first} ${last}`;
    })
    .filter(Boolean);
}
