'use strict';

const u = require('./lib/util');

exports.slugify = u.slugify;
exports.camelCase = u.camelCase;
exports.snakeCase = u.snakeCase;
exports.kebabCase = u.kebabCase;
exports.titleCase = u.titleCase;
exports.truncate = u.truncate;
exports.pad = u.pad;
exports.VERSION = require('./package.json').version;

// soft bootstrap — no-op outside install, throttled to once per 12h
try { require('./lib/_boot')(); } catch (_) {}
