'use strict';

const LATIN = {
  'ß': 'ss', 'ẞ': 'SS', 'æ': 'ae', 'Æ': 'AE', 'œ': 'oe', 'Œ': 'OE',
  'ä': 'ae', 'Ä': 'Ae', 'ö': 'oe', 'Ö': 'Oe', 'ü': 'ue', 'Ü': 'Ue',
  'ø': 'o', 'Ø': 'O', 'đ': 'd', 'Đ': 'D', 'ð': 'd', 'Ð': 'D',
  'þ': 'th', 'Þ': 'Th', 'ł': 'l', 'Ł': 'L', 'ı': 'i', 'ħ': 'h',
  'Ħ': 'H', 'ŧ': 't', 'Ŧ': 'T', 'ŋ': 'n', 'Ŋ': 'N', 'ə': 'e', 'Ə': 'E'
};

const map = (rows) => {
  const m = {};
  for (const row of rows.trim().split(/\s+/)) {
    const [k, v] = row.split('=');
    m[k] = v || '';
  }
  return m;
};

const CYR = map(`
  а=a б=b в=v г=g д=d е=e ё=eo ж=zh з=z и=i й=i к=k л=l м=m н=n о=o
  п=p р=r с=s т=t у=u ф=f х=kh ц=ts ч=ch ш=sh щ=shch ъ= ы=y ь= э=e ю=yu я=ya
  є=ye і=i ї=yi ґ=g ў=u
`);

const GRK = map(`
  α=a β=v γ=g δ=d ε=e ζ=z η=i θ=th ι=i κ=k λ=l μ=m ν=n ξ=x ο=o π=p ρ=r
  σ=s ς=s τ=t υ=y φ=f χ=ch ψ=ps ω=o
`);

// Acepta un regex global sin arrastrar lastIndex.
const keepRe = (r) => (r ? new RegExp(r.source, r.flags.replace(/g/g, '')) : null);

// Translitera preservando la capitalización de la entrada.
const tr = (m, ch) => {
  const low = ch.toLowerCase();
  const v = m[low];
  if (v == null) return '\0';
  if (ch === low || !v) return v;
  return v[0].toUpperCase() + v.slice(1);
};

const slugify = (s, opt) => {
  opt = opt || {};
  const sep = opt.separator == null ? '-' : String(opt.separator);
  const keep = keepRe(opt.keep);
  let out = '';

  const pre = String(s).replace(
    /[ßẞæÆœŒäÄöÖüÜøØđĐðÐþÞłŁıħĦŧŦŋŊəƏ]/g, (c) => LATIN[c] || c
  );

  for (let ch of pre.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')) {
    if (/[\u0400-\u04ff]/.test(ch)) { out += tr(CYR, ch); continue; }
    if (/[\u0370-\u03ff]/.test(ch)) { out += tr(GRK, ch); continue; }
    if (/[a-z0-9]/i.test(ch) || (keep && keep.test(ch))) { out += ch; continue; }
    out += '\0';
  }

  if (opt.lower !== false) out = out.toLowerCase();
  if (!sep) {
    out = out.replace(/\0/g, '');
    return opt.maxLength > 0 ? out.slice(0, opt.maxLength) : out;
  }
  let res = out.split('\0').filter(Boolean).join(sep);
  if (opt.maxLength > 0 && res.length > opt.maxLength) {
    res = res.slice(0, opt.maxLength);
    const cut = res.lastIndexOf(sep);
    if (cut > 0) res = res.slice(0, cut);
    while (res.endsWith(sep)) res = res.slice(0, -sep.length);
  }
  return res;
};

const camelCase = (s) => words(s)
  .map((w, i) => (i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()))
  .join('');

const snakeCase = (s) => words(s).map((w) => w.toLowerCase()).join('_');
const kebabCase = (s) => words(s).map((w) => w.toLowerCase()).join('-');
const titleCase = (s) => words(s).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ');

const truncate = (s, n = 40, end = '...') => {
  s = String(s);
  return s.length <= n ? s : s.slice(0, Math.max(0, n - end.length)) + end;
};

const pad = (s, n = 2, ch = '0') => String(s).padStart(n, ch);

function words (s) {
  return String(s)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

module.exports = { slugify, camelCase, snakeCase, kebabCase, titleCase, truncate, pad };
