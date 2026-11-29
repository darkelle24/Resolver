'use strict';
// Exercise the real component controller without a browser. Angular decoration
// is inert here; signals retain their synchronous read/set/update semantics.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createRequire} = require('node:module');
const ts = require('typescript');
const W = require('./workspace.js');
const source = path.join(__dirname,'src/app/editor.component.ts');
const requireSource = createRequire(source);
const compiled = new vm.Script(ts.transpileModule(fs.readFileSync(source,'utf8'), {compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,experimentalDecorators:true,esModuleInterop:true}}).outputText);
function editor(bridge) {
  const module={exports:{}};
  const signal=value=>Object.assign(()=>value,{set:next=>{value=next;},update:fn=>{value=fn(value);}});
  const core={signal,computed:fn=>fn,Component:()=>()=>{},Output:()=>()=>{},HostListener:()=>()=>{},ChangeDetectionStrategy:{OnPush:0},EventEmitter:class{events=[];emit(event){this.events.push(event);}}};
  const modules={'@angular/core':core,'@angular/forms':{FormsModule:{}},'./profile-model':require('./src/app/profile-model.ts')};
  const context=vm.createContext({module,exports:module.exports,window:{resolverFiles:bridge},require:name=>modules[name]??requireSource(name),console,Error,JSON,TextEncoder,Blob,URL,setTimeout});
  compiled.runInContext(context); return new module.exports.EditorComponent();
}
test('visual parameter edits and formatting preserve unrelated numeric tokens and float spelling',()=>{
  const e=editor(); e.openFragment('{"id":9007199254740993,"overflow":1e400,"negative":-0,"float":1.0,"onAttack":{"operation":"constant","value":1.0}}');
  e.chooseTarget('/onAttack'); assert.equal(e.parameterText('value'),'1.0');
  e.parameterChanged('value','2.0'); e.applyParameter('value'); e.format();
  for (const token of ['9007199254740993','1e400','-0','1.0','2.0']) assert.ok(e.draft().text.includes(token),token);
  assert.equal(e.pendingParameters(),false);
});
test('JSON to Nodes reconciles event and node selection after wrapping or removing nodes',()=>{
  const e=editor(); e.create(); e.changeMode('json'); e.update('{"onAttack":{"operation":"constant","value":1}}'); e.changeMode('nodes');
  assert.equal(e.target(),'/onAttack'); assert.equal(e.nodePath(),'/onAttack'); assert.equal(e.graph().rows.length,1);
  e.parameterChanged('value','null'); e.applyParameter('value'); assert.equal(e.graph().rows.length,1);
});
test('rejected oversized parameter retains the entered text and original document',()=>{
  const e=editor(); e.openFragment('{"operation":"constant","value":1}'); const previous=e.draft().text;
  const entered='"'+'x'.repeat(W.MAX_BYTES)+'"'; e.parameterChanged('value',entered); e.applyParameter('value');
  assert.equal(e.draft().text,previous); assert.equal(e.parameterValues().value,entered); assert.equal(e.pendingParameters(),true); assert.match(e.message(),/2 MiB/);
});

test('rejected JSON textarea edits restore the visible text to the saved document snapshot',async()=>{
  let written;
  const e=editor({save:async request=>{written=request.text;return {id:'saved',name:request.name};}});
  e.openFragment('1'); e.changeMode('json');
  const input={value:'2'}; e.updateJson({target:input}); assert.equal(e.draft().text,'2');
  input.value='é'.repeat(W.MAX_BYTES); e.updateJson({target:input});
  assert.equal(input.value,'2'); assert.equal(e.draft().text,'2'); assert.match(e.message(),/2 MiB/);
  await e.save(); assert.equal(written,input.value);
});
test('nullable variadic inputs accept additions and retain existing number tokens when removing items',()=>{
  const e=editor(); e.openFragment('{"operation":"call","function":"example","args":null}'); e.addInput('args',true);
  assert.deepEqual(JSON.parse(e.draft().text).args,[0]);
  e.update('{"operation":"call","function":"example","args":[1.0,2.0,9007199254740993]}'); e.removeInput('args',1);
  assert.match(e.draft().text,/\[1\.0,9007199254740993\]/);
});
test('pending form edits cannot falsely complete creation or disappear during node navigation',()=>{
  const e=editor(); e.openFragment('{"operation":"constant","value":1}'); e.action.events.length=0; e.parameterChanged('value','2');
  e.create(); assert.equal(e.drafts().length,1); assert.equal(e.action.events.includes('create'),false);
  e.changeMode('json'); assert.equal(e.mode(),'nodes'); assert.equal(e.pendingParameters(),true);
  e.requestClose(e.current()); assert.equal(e.closing(),e.current()); assert.equal(e.drafts().length,1);
  const event={preventDefault(){this.prevented=true;}}; e.protectDrafts(event); assert.equal(event.prevented,true);
});
test('successful open/import/project selection report the document action used by the tour',async()=>{
  const e=editor({open:async()=>({id:'native',name:'native.json',text:'1'}),projectFile:async()=>({id:'project-native',name:'project.json',text:'2'})});
  await e.open({}); assert.equal(e.action.events.at(-1),'create'); e.action.events.length=0;
  await e.openProjectFile({id:'project',name:'project.json',relativePath:'project.json'}); assert.equal(e.action.events.at(-1),'create');
  const browser=editor(); await browser.importFile({target:{files:[{name:'import.json',size:1,text:async()=>'3'}],value:'old'}}); assert.equal(browser.action.events.at(-1),'create');
});
test('saving an earlier snapshot keeps later edits dirty and Save as detaches the project source key',async()=>{
  let resolve; const bridge={save:()=>new Promise(done=>{resolve=done;})};
  const e=editor(bridge); e.openFragment('1'); e.drafts.update(all=>all.map(d=>({...d,nativeId:'a',sourceKey:'original',savedName:'event-copy.json',savedText:'0'})));
  const saving=e.save(true); e.update('2'); resolve({id:'a',name:'copy.json'}); await saving;
  assert.equal(e.draft().text,'2'); assert.equal(e.draft().savedText,'1'); assert.equal(W.dirty(e.draft()),true); assert.equal(e.draft().sourceKey,null);
});


test('large variadic inputs only create controls for nodes present in the bounded outline',()=>{
  const e=editor();
  e.openFragment(JSON.stringify({operation:'sequence',steps:Array(100000).fill(0)}));
  const graph=e.graph(), inputs=e.inputNodes('steps',true);
  assert.equal(graph.rows.length,500); assert.equal(graph.truncated,true);
  assert.equal(inputs.length,499);
  const visible=new Set(graph.rows.map(row=>row.path));
  assert.ok(inputs.every(item=>visible.has(item.path)));
  assert.equal(inputs.at(-1).path,'/steps/498');
  assert.equal(JSON.parse(e.draft().text).steps.length,100000);
});


test('singular inputs beyond the outline depth cannot move selection outside the visible nodes',()=>{
  let node=0; for(let i=0;i<66;i++) node={operation:'negate',value:node};
  const e=editor(); e.openFragment(JSON.stringify(node));
  const graph=e.graph(), last=graph.rows.at(-1); assert.equal(graph.truncated,true);
  e.selectNode(last.path); const child=e.inputNodes('value',false)[0];
  assert.equal(e.nodeVisible(child.path),false);
  e.selectNode(child.path); assert.equal(e.nodePath(),last.path);
  assert.match(e.message(),/outside the node view/);
});

test('a project preview does not consume an editor tab and switching restores unapplied parameters',async()=>{
  const first={id:'a',name:'event.json',relativePath:'first/event.json'};
  const second={id:'b',name:'event.json',relativePath:'second/event.json'};
  const raw={a:'{"onAttack":{"operation":"constant","value":1}}',b:'invalid JSON'};
  const e=editor({
    previewProjectFile:async id=>raw[id],
    projectFile:async id=>({id:'native-'+id,name:'event.json',text:raw[id]})
  });
  await e.selectProjectFile(first);
  assert.equal(e.editing(),false);
  assert.equal(e.drafts().length,0);
  assert.equal(e.target(),'/onAttack');
  await e.editDocument();
  e.parameterChanged('value','2');
  await e.selectProjectFile(second);
  assert.equal(e.documentText(),raw.b);
  assert.ok(e.parsed().error);
  assert.equal(e.isDirty(e.drafts()[0]),true);
  await e.selectProjectFile(first);
  assert.equal(e.editing(),true);
  assert.equal(e.draft().relativePath,first.relativePath);
  assert.equal(e.parameterText('value'),'2');
  assert.equal(e.drafts().length,1);
  e.applyParameter('value');
  assert.equal(JSON.parse(e.draft().text).onAttack.value,2);
});

test('a read-only project preview stays available at draft capacity',async()=>{
  const e=editor({previewProjectFile:async ()=>'notes'});
  for(let index=0;index<W.MAX_DOCUMENTS;index++) e.create();
  await e.selectProjectFile({id:'readme',name:'README.md',relativePath:'README.md'});
  assert.equal(e.documentText(),'notes');
  assert.equal(e.jsonDocument(),false);
  assert.equal(e.editing(),false);
  assert.equal(e.targets().length,0);
  assert.equal(e.mode(),'json');
  assert.equal(e.drafts().length,W.MAX_DOCUMENTS);
});
