const { test } = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { loadGlobals } = require('./helpers/load-globals.js');
const C = require('../gallery-core.js');

const kit = (f) => path.join(__dirname, '..', f);

test('assets.js data is all valid', () => {
  const w = loadGlobals(kit('assets.js'));
  // >= 1, not a bigger number: replacing the seed assets with your own game
  // must never turn the tests red.
  assert.ok(Array.isArray(w.ASSETS) && w.ASSETS.length >= 1);
  for (const a of w.ASSETS) {
    assert.deepEqual(C.validateAsset(a), [], `invalid ${a && a.id}: ${C.validateAsset(a)}`);
  }
});

test('asset ids are unique', () => {
  const w = loadGlobals(kit('assets.js'));
  const ids = w.ASSETS.map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('cards and robot tokens are represented', () => {
  const w = loadGlobals(kit('assets.js'));
  const g = C.groupByType(w.ASSETS);
  assert.ok(g.card.length && g.token.length);
});

test('assets.js holds the Robo Brawl pieces from the design', () => {
  const w = loadGlobals(kit('assets.js'));
  const g = C.groupByType(w.ASSETS);
  assert.deepEqual(g.card.map((c) => c.name), ['Attack 1', 'Attack 2', 'Attack 3', 'Repair 1', 'Repair 2', 'Block']);
  assert.deepEqual(g.token.map((t) => [t.name, t.hp]), [
    ['Boom', 3], ['Wrench', 3], ['Tank', 4], ['Scavenger', 4], ['Bruiser', 5], ['Juggernaut', 5],
  ]);
});

test('rulebook.js has all sections', () => {
  const w = loadGlobals(kit('rulebook.js'));
  for (const k of ['title', 'theme', 'howToPlay', 'aTurn', 'winCondition', 'pieces', 'ranges']) {
    assert.ok(w.RULEBOOK[k], `missing rulebook.${k}`);
  }
});
