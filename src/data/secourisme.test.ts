import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ETAPES, TISSUS, fabricationsRestantes, normaliser, prochaineEtape, tissusRestants,
} from './secourisme.ts';

test('les étapes couvrent 1 à 300 sans trou', () => {
  assert.equal(ETAPES[0]!.de, 1);
  assert.equal(ETAPES.at(-1)!.a, 300);
  ETAPES.slice(1).forEach((e, i) => assert.equal(e.de, ETAPES[i]!.a));
});

test('chaque tissu couvre exactement les étapes qui l’utilisent', () => {
  TISSUS.forEach((t, i) => {
    const etapes = ETAPES.filter((e) => e.tissu === i);
    assert.equal(etapes[0]!.de, t.de);
    assert.equal(etapes.at(-1)!.a, t.a);
  });
});

test('tissus nécessaires selon la compétence', () => {
  assert.deepEqual(tissusRestants(1), [180, 163, 141, 108, 77]);
  assert.deepEqual(tissusRestants(150), [0, 0, 141, 108, 77]);
  assert.deepEqual(tissusRestants(300), [0, 0, 0, 0, 0]);
});

test('une étape entamée compte au prorata, arrondi au-dessus', () => {
  assert.equal(fabricationsRestantes(ETAPES[1]!, 60), 33);
});

test('les saisies invalides sont ramenées entre 1 et 300', () => {
  assert.deepEqual(['', 'abc', -5, 0, 999, '125'].map(normaliser), [1, 1, 1, 1, 300, 125]);
});

test('les rappels apparaissent aux bons paliers', () => {
  assert.match(prochaineEtape(125), /livres en Arathi/);
  assert.match(prochaineEtape(150), /livre Expert/);
  assert.match(prochaineEtape(225), /quête Triage/);
  assert.match(prochaineEtape(300), /au maximum/);
});
