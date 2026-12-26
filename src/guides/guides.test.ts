import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { erreursGuide } from './regles.ts';
import { cleTache, lireCoches } from './taches.ts';

const DOCS = 'src/content/docs';
const pages = globSync(`${DOCS}/**/*.{md,mdx}`).map((f) => f.replaceAll('\\', '/'));
const guides = pages.filter((f) => f !== `${DOCS}/index.mdx`);

test('chaque guide est rangé dans metiers/ ou classes/', () => {
  assert.ok(guides.length > 0);
  for (const f of guides) assert.match(f, /\/docs\/(metiers|classes)\/[a-z0-9-]+\.mdx?$/);
});

for (const f of [...guides, 'docs/modele-guide.mdx']) {
  test(`${f} respecte les règles`, () => assert.deepEqual(erreursGuide(readFileSync(f, 'utf8')), []));
}

const bon = `---
title: T
description: D
verifieLe: 2026-01-01
---

Tu as rendez-vous à Hurlevent.

## Sources

[Wowhead](https://www.wowhead.com/)
`;

test('un guide correct passe', () => assert.deepEqual(erreursGuide(bon), []));

const refus: [string, string, string, RegExp][] = [
  ['sans date', 'verifieLe: 2026-01-01\n', '', /verifieLe.*manque/],
  ['date mal écrite', '2026-01-01', '1er janvier', /AAAA-MM-JJ/],
  ['date future', '2026-01-01', '2999-01-01', /futur/],
  ['sans description', 'description: D\n', '', /description/],
  ['sans sources', '## Sources', '## Fin', /Sources/],
  ['sources sans lien', '[Wowhead](https://www.wowhead.com/)', 'Wowhead', /aucun lien/],
  ['style dans le guide', 'Tu as', '<p style="color:red">Tu as</p>', /style/],
  ['tâches en double', 'Tu as', '- [ ] Pêcher\n- [ ] Pêcher\n\nTu as', /même texte/],
  ['vouvoiement', 'Tu as', 'Vous avez', /tutoyer/],
];
for (const [nom, avant, apres, attendu] of refus) {
  test(`refusé : ${nom}`, () => {
    const erreurs = erreursGuide(bon.replace(avant, apres));
    assert.equal(erreurs.length, 1, erreurs.join(' ; '));
    assert.match(erreurs[0]!, attendu);
  });
}

test('les coches illisibles sont ignorées', () => {
  assert.deepEqual([...lireCoches('pas du json')], []);
  assert.deepEqual([...lireCoches('["a",1]')], ['a']);
  assert.equal(cleTache('  Acheter\n une  Canne '), 'acheter une canne');
});
