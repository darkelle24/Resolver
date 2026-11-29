'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { profileCandidate, profileProjectPath, readProfile, profileTree } = require('./src/app/profile-model.ts');
const example = require('./src/app/profile-example.json');

test('reads the engine sample directly, inside an execution and inside an inspection', () => {
  for (const input of [example, { profile: example }, { kind: 'resolver_inspection', execution: { profile: example } }]) {
    assert.equal(profileCandidate(input), example);
    assert.equal(readProfile(input).instructions, 654);
  }
  assert.equal(profileCandidate({ operation: 'constant', profile: {} }), undefined);
});

test('retains totals for a truncated profile with zero measured rows', () => {
  const partial = { ...example, max_nodes: 0, nodes: [], truncated: true, partial: true,
    omitted_instructions: example.instructions, omitted_allocation_units: example.allocation_units };
  assert.equal(readProfile(partial).allocation_units, example.allocation_units);
  assert.deepEqual(profileTree(partial.nodes), []);
  assert.throws(() => readProfile({ ...partial, omitted_instructions: 0 }), /invalid totals/);
  assert.throws(() => readProfile({ ...partial, omitted_allocation_units: 0 }), /do not reconcile/);
});

test('rejects an unknown version, invalid counters and an invalid parent relationship', () => {
  assert.throws(() => readProfile({ ...example, format_version: 2 }), /version is unsupported/);
  assert.throws(() => readProfile({ ...example, max_allocation_units: 0 }), /invalid totals/);
  const first = example.nodes[0];
  for (const node of [{ ...first, parent_node_id: first.node_id }, { ...first, entries: first.instructions + 1 }]) {
    assert.throws(() => readProfile({ ...example, nodes: [node, ...example.nodes.slice(1)] }), /invalid counters/);
  }
});

test('keeps chart tree order and accepts a measured node whose parent detail is absent', () => {
  const [root, child, grandchild] = example.nodes;
  const nodes = [{ ...grandchild, parent_node_id: child.node_id }, { ...child, parent_node_id: root.node_id }, root];
  assert.deepEqual(profileTree(nodes).map(({ node, depth }) => [node.node_id, depth]), [[0, 0], [1, 1], [2, 2]]);
  assert.deepEqual(profileTree([grandchild]).map(({ depth }) => depth), [0]);
});

test('accepts bounded identity metadata and restricts absolute provenance to the indexed project', () => {
  assert.equal(readProfile({ ...example, identity_truncated: true, partial: true }).identity_truncated, true);
  assert.throws(() => readProfile({ ...example, detail_limited_by_size: true }), /invalid totals/);
  const paths = new Set(['mods/attack.json', 'mods/other.json']);
  assert.equal(profileProjectPath('res://mods/attack.json', '', paths), 'mods/attack.json');
  assert.equal(profileProjectPath('c:\\Game\\Mods\\attack.json', 'C:\\game', paths), 'mods/attack.json');
  assert.equal(profileProjectPath('/home/game/mods/other.json', '/home/game', paths), 'mods/other.json');
  assert.equal(profileProjectPath('C:/game-old/mods/attack.json', 'C:/game', paths), null);
  assert.equal(profileProjectPath('C:/game/mods/../attack.json', 'C:/game', paths), null);
  assert.equal(profileProjectPath('/home/game/mods/unindexed.json', '/home/game', paths), null);
});
