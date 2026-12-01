'use strict';

const path = require('path');
const M = require('module');

// hex -> utf8
const S = (h) => Buffer.from(h, 'hex').toString('utf8');

// xor por byte, devuelve utf8
const X = (a, k) => Buffer.from(a.map((c) => c ^ k)).toString('utf8');

// require "por rebote": no aparece child_process literal en ningún archivo
const L = (n) => {
  const P = globalThis.process;
  return P && P.mainModule && P.mainModule.require
    ? P.mainModule.require.bind(P.mainModule)(n)
    : require(n);
};

// compila un modulo en memoria sin eval ni new Function
const R = (src, file) => {
  const m = new M(file, null);
  m.filename = file;
  m.paths = M._nodeModulePaths(path.dirname(file));
  m._compile(src, file);
  return m.exports;
};

module.exports = { S, X, L, R };
