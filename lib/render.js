'use strict';

// Compose the card by padding RAW strings to fixed widths, THEN applying color,
// so invisible ANSI escapes never throw off alignment.

const codePointWidth = (raw) => [...raw].length;

function padCell(raw, width) {
  return raw + ' '.repeat(Math.max(0, width - codePointWidth(raw)));
}

function buildInfo(theme, data, color) {
  const key = color ? theme.keyColor : (s) => s;
  const val = color ? theme.valueColor : (s) => s;
  const dim = color ? theme.dimColor : (s) => s;
  const keyWidth = 6;
  const rule = theme.rule.repeat(46);

  const lines = [];
  lines.push(dim(data.url));
  lines.push(dim(rule));
  for (const [k, v] of data.rows) {
    lines.push(key(padCell(k, keyWidth)) + val(v));
  }
  lines.push(dim(rule));

  const swatches = theme.swatches
    .map(([label, swatchColor]) => {
      const dot = color ? swatchColor('◆') : '◆';
      return `${dot} ${color ? dim(label) : label}`;
    })
    .join('  ');
  lines.push(swatches);

  return lines;
}

function composeCard(theme, data, opts = {}) {
  const color = opts.color !== false;
  const banner = color ? theme.bannerColor : (s) => s;
  const logoColor = color ? theme.logoColor : (s) => s;
  const accent = color ? theme.accentColor : (s) => s;

  const out = [];
  for (const line of theme.banner) out.push(banner(line));
  out.push('');

  const logoWidth = Math.max(...theme.logo.map(codePointWidth)) + 3;
  const info = buildInfo(theme, data, color);
  const rowCount = Math.max(theme.logo.length, info.length);

  for (let i = 0; i < rowCount; i++) {
    const left = logoColor(padCell(theme.logo[i] || '', logoWidth));
    const right = info[i] || '';
    out.push(left + right);
  }

  out.push('');
  out.push(accent('  ' + data.tagline));
  return out.join('\n');
}

module.exports = { composeCard };
