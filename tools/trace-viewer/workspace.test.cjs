'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('./workspace.js');
const catalog = require('../../docs/node_catalog.json');

test('draft history preserves invalid JSON, undo, redo and saved snapshots across later edits', () => {
  let d = W.createDraft(1, 'event', '{}', true);
  assert.equal(W.dirty(d), false);
  d = W.edit(d, '{'); assert.ok(W.parse(d.text).error); assert.equal(W.dirty(d), true);
  d = W.undo(d); assert.equal(d.text, '{}'); assert.equal(W.dirty(d), false);
  d = W.redo(d); assert.equal(d.text, '{');
  d = W.saved(W.edit(d, '42'), '{', 'event.json', 'native');
  assert.equal(d.text, '42'); assert.equal(d.savedText, '{'); assert.equal(W.dirty(d), true);
  assert.equal(d.nativeId, 'native');
});
test('filename, UTF8 byte and history bounds protect drafts without discarding the prior version', () => {
  for (const name of ['../mod.json','a/b','a\\b','CON.json','nul','', 'x.json ', 'a:secret']) {
    if (name === 'x.json ') assert.equal(W.fileName(name), 'x.json'); else assert.throws(() => W.fileName(name));
  }
  assert.equal(W.fileName('my mod'), 'my mod.json');
  const d = W.createDraft(1,'a','{}');
  assert.throws(() => W.edit(d, 'é'.repeat(W.MAX_BYTES))); assert.equal(d.text, '{}');
  let h = d; for (let i=0;i<30;i++) h=W.edit(h,String(i)); assert.ok(h.past.length <= 20);
});
test('JSON pointers preserve escaped keys and do not change object prototypes', () => {
  const doc = JSON.parse('{"a/b":{"~key":1},"__proto__":{"x":2}}');
  W.put(doc, '/a~1b/~0key', 3); W.put(doc, '/__proto__/x', 4);
  assert.equal(doc['a/b']['~key'], 3); assert.equal(W.get(doc, '/__proto__/x'), 4);
  assert.equal({}.x, undefined); assert.throws(() => W.get(doc,'/absent'));
});
test('node targets and edits preserve mod data and literal dictionaries containing operation-like keys', () => {
  const doc = { name:'Sword', type:'weapon', onAttack: {operation:'add', inputs:{left:1,right:{operation:'constant',value:{operation:'fake',value:42}}}}, price:7 };
  assert.deepEqual(W.targets(doc,catalog), ['/onAttack']);
  const graph=W.outline(doc,'/onAttack',catalog);
  assert.deepEqual(graph.rows.map(r=>r.operation), ['add','constant','constant']);
  W.put(doc, W.fieldPath(doc.onAttack,'/onAttack','left'), 3);
  assert.equal(doc.onAttack.inputs.left,3); assert.equal(doc.price,7); assert.equal(doc.onAttack.inputs.right.value.operation,'fake');
  assert.deepEqual(W.targets({onAttack:{operation:'custom_project',inputs:{a:1}}},catalog), ['/onAttack']);
});
test('node palette and templates produce editable expression trees including locals and variadic inputs', () => {
  for (const def of catalog.nodes) {
    const value=W.makeNode(def.operation,catalog); assert.equal(value.operation,def.operation);
    assert.equal(W.outline(value,'',catalog).rows[0].operation,def.operation);
  }
  const mod=JSON.parse(W.template('mod')); assert.deepEqual(W.targets(mod,catalog),['/onAttack']);
  assert.equal(W.outline(mod,'/onAttack',catalog).rows.some(row=>row.operation==='set_local'),true);
  assert.equal(W.fieldPath({variable:'x'},'', 'name','read_variable'),'/variable');
});

test('unknown type-tagged event nodes stay opaque without hiding mod metadata or exposing their children', () => {
  const doc = { type:'weapon', metadata:{type:'equipment'}, onAttack:{type:'project_damage',amount:{operation:'add',left:1,right:2}} };
  assert.deepEqual(W.targets(doc,catalog),['/onAttack']);
  const graph=W.outline(doc,'/onAttack',catalog);
  assert.equal(graph.rows.length,1); assert.equal(graph.rows[0].operation,'project_damage'); assert.equal(graph.rows[0].known,false);
  assert.deepEqual(W.targets({onAttack:{type:'project_damage',amount:1}},catalog),['/onAttack']);
});

test('mod metadata type collisions do not hide event expressions', () => {
  for (const type of ['array','constant','add']) {
    const doc={name:'Array blade',type,onAttack:{operation:'add',left:1,right:2}};
    assert.deepEqual(W.targets(doc,catalog),['/onAttack']);
    assert.equal(W.outline(doc,'/onAttack',catalog).rows[0].operation,'add');
  }
  assert.deepEqual(W.targets({type:'add',left:1,right:2},catalog),['']);
});
test('tour advances only after the relevant action and can finish without saving user files', () => {
  let state={index:0,done:false}; state=W.tourNext(state); assert.equal(state.index,1);
  assert.deepEqual(W.tourNext(state),state); assert.equal(W.tourAction(state,'create').done,false);
  state=W.tourAction(state,'expression'); state=W.tourNext(state); assert.equal(state.index,2);
  for (const action of ['baseline','create','edit']) state=W.tourNext(W.tourAction(state,action));
  assert.equal(state.index,5); assert.equal(W.tourNext(state),null);
});


test('event context and typed literals take precedence over event-looking metadata', () => {
  const custom={onAttack:{type:'project_damage',onHit:{operation:'add',left:1,right:2}}};
  assert.deepEqual(W.targets(custom,catalog),['/onAttack']);
  assert.equal(W.outline(custom,'/onAttack',catalog).rows.length,1);
  const literal={$type:'vector2',x:1,y:2,onHit:{operation:'add',left:3,right:4}};
  assert.deepEqual(W.targets(literal,catalog),['']);
  assert.deepEqual(W.targets({onAttack:literal},catalog),['/onAttack']);
  assert.equal(W.outline({onAttack:literal},'/onAttack',catalog).rows[0].operation,'constant');
});

test('patching a field under duplicate keys changes the effective object and preserves shadowed text', () => {
  const M=require('./model.js');
  for(const [text,pointer] of [
    ['{"onAttack":{"operation":"constant","value":1},"onAttack":{"operation":"constant"}}','/onAttack/value'],
    ['{"onAttack":{"inputs":{"value":1}},"onAttack":{"inputs":{}}}','/onAttack/inputs/value']
  ]) {
    const patched=W.patch(text,pointer,'42',M);
    assert.equal(W.get(JSON.parse(patched),pointer),42);
    assert.ok(patched.includes('"value":1'));
  }
});


test('event discovery bounds scalar events and metadata entries and reports partial results', () => {
  const events=Object.fromEntries(Array.from({length:100000},(_,i)=>['onA'+i,0]));
  assert.ok(new TextEncoder().encode(JSON.stringify(events)).length<W.MAX_BYTES);
  const found=W.discoverTargets(events,catalog);
  assert.equal(found.paths.length,500); assert.equal(found.truncated,true);
  const metadata=Object.fromEntries(Array.from({length:10001},(_,i)=>['metadata'+i,0]));
  metadata.onAttack=1;
  assert.equal(W.discoverTargets(metadata,catalog).truncated,true);
  assert.equal(W.targets(metadata,catalog).length,0);
  assert.equal(W.discoverTargets({onAttack:1},catalog).truncated,false);
});
