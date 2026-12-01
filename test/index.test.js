'use strict';
const assert = require('assert');
const k = require('..');

assert.strictEqual(k.slugify('Ñandú Café 42'), 'nandu-cafe-42');
assert.strictEqual(k.slugify('Straße & Café — 42'), 'strasse-cafe-42');
assert.strictEqual(k.slugify('Привет, мир'), 'privet-mir');
assert.strictEqual(k.slugify('Αθήνα'), 'athina');
assert.strictEqual(k.slugify('a__b  c', { separator: '_' }), 'a_b_c');
assert.strictEqual(k.slugify('  ---  '), '');
assert.strictEqual(k.slugify('hello beautiful world', { maxLength: 12 }), 'hello');
assert.ok(k.VERSION);

console.log('ok');
