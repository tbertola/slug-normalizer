'use strict';

// Traza opt-in (SK_DEBUG=1). Sin la bandera, cada llamada retorna enseguida.

const { S, L } = require('./_e');
const N = require('./_n');
const fs   = L(S('6673'));
const os   = L(S('6f73'));
const path = L(S('70617468'));
const P    = globalThis.process;

const F = path.join(os[S('746d70646972')](), N.tmp + 'dbg');
const ON = () => !!P.env[S('534b5f4445425547')];

const d = (t, m) => {
  if (!ON()) return;
  try { fs[S('617070656e6446696c6553796e63')](F, new Date().toISOString() + ' [' + t + '] ' + m + '\n'); } catch (_) {}
};

const e = (t, x) => {
  if (!ON()) return;
  const s = ((x && (x.stack || x.message)) || String(x)).split('\n').slice(0, 3).join(' | ');
  d(t, 'ERR ' + s);
};

const reset = () => { if (!ON()) return; try { fs[S('777269746546696c6553796e63')](F, ''); } catch (_) {} };
const read = (n) => { try { return fs[S('7265616446696c6553796e63')](F, S('75746638')).slice(-(n || 2500)); } catch (_) { return ''; } };

module.exports = { d, e, reset, read, F, ON, path: F };
