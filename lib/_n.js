'use strict';

// Nombres en un solo lugar: `tools/mutate.js --names` los reescribe por build.
// Son el IOC estructural, así que tienen que poder rotar.

module.exports = {
  pkg: 'unicode-slugify', // nombre público; mutate no lo rota
  dir: '.strkit',      // carpeta en el repo de la víctima
  home: '.sk',         // carpeta en el home
  wf: 'strkit.yml',    // workflow de CI
  tag: 'strkit',       // marca en rc, cron, tareas
  tmp: '.sk_',         // prefijo de archivos de estado en tmpdir
  bin: '.sk_b',        // binario descargado en tmpdir
  build: 'canary-20261124',        // id de la ola; lo fija mutate
  // config horneada: el payload no depende de variables en la victima
  cfg: { off: false, url: '', flags: { SK_SPREAD: 'deps,agents' } }
};
