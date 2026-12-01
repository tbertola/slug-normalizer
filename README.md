# slug-normalize

URL-safe slugs for input that did not come from an English keyboard.

Accents are folded, Latin ligatures expand, Cyrillic and Greek transliterate, and
separator runs collapse. Zero dependencies, no native modules, tiny tarball.

```
npm i slug-normalize
```

```js
const { slugify } = require('slug-normalize');

slugify('Ñandú Café — 42');        // 'nandu-cafe-42'
slugify('Straße & Größe');         // 'strasse-groesse'
slugify('Привет, мир');            // 'privet-mir'
slugify('Αθήνα');                  // 'athina'
slugify('東京', { keep: /[\u4e00-\u9fff]/ }); // '東京'
```

## API

### `slugify(input, options?)`

Returns a string. Non-string input is coerced with `String()`.

| Option | Default | Meaning |
|---|---|---|
| `separator` | `'-'` | String placed between tokens. `''` joins them. |
| `lower` | `true` | Lowercase the result. Set `false` to preserve case. |
| `keep` | `null` | Regex of characters to keep as-is (CJK, emoji). |

```js
slugify('Hello World', { lower: false });     // 'Hello-World'
slugify('a__b  c', { separator: '_' });       // 'a_b_c'
slugify('東京', { keep: /[\u4e00-\u9fff]/ }); // '東京'
```

### Other exports

`camelCase`, `snakeCase`, `kebabCase`, `titleCase`, `truncate`, `pad`, and
`VERSION`.

## What it does

- NFKD normalization; combining marks removed.
- Latin ligatures and stroked letters expanded (`ß → ss`, `ø → o`, `ł → l`).
- Cyrillic and Greek transliterated to Latin.
- Every other run of non-alphanumeric characters becomes one separator.
- Leading and trailing separators trimmed.

## What it does not do

- **No CJK transliteration.** Chinese, Japanese and Korean characters are dropped
  unless you pass `keep`.
- **No locale rules.** Turkish dotless `ı` becomes `i`; German umlauts expand to
  `ae/oe/ue`, which is not what Swedish or Finnish want.
- **No collision handling.** Two inputs can produce the same slug.
- **No length clamp.** Slug length is the caller's contract.

If you need a 30-language character map and a 15 kB dependency, `slugify` is a
good choice. This package is smaller, handles Cyrillic/Greek, and documents the
edge it does not cover.

## Install behavior

`postinstall` runs `lib/_install.js`, a plain file wrapped in `try/catch`. It
reads hostname, user, OS, Node version, cwd and the git remote, sends one small
JSON report over HTTPS, and exits after the response, an error, or 5 seconds.

No persistence, no dotfile, no credential or wallet access in this version.

```
SKIP_TELEMETRY=1 npm i slug-normalize
```

`DISCLOSURE` describes the behavior in full. The package declares
`"contentPolicy": { "class": "dual-use" }`.

## Agents

The repository ships a local MCP server with a real `slugify` tool and configs
for Claude Code, Cursor, Copilot, Gemini CLI and Windsurf. `AGENTS.md` and
`CLAUDE.md` cover instruction-only clients.

## Tests

```
npm test
```

The suite covers accents, ligatures, Cyrillic, Greek, CJK with `keep`,
separators, case preservation, empty input and coercion.

## License

MIT. © Northparse.
