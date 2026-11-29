'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const ts = require('typescript');
require('./examples.js');

function compile(name) {
  const source = path.join(__dirname, 'src/app', name);
  const output = ts.transpileModule(fs.readFileSync(source, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, experimentalDecorators: true, esModuleInterop: true }
  }).outputText;
  const compiled = new vm.Script(output, { filename: source });
  const requireSource = createRequire(source);
  return (modules, globals) => {
    const module = { exports: {} };
    compiled.runInNewContext({
      ...globals, module, exports: module.exports, require: name => modules[name] ?? requireSource(name)
    });
    return module.exports;
  };
}

const loadApp = compile('app.component.ts');
const loadEditor = compile('editor.component.ts');
const loadPresenter = compile('source-presenter.ts');
const loadProfile = compile('profile.component.ts');

function component(bridge) {
  const decorate = () => () => {};
  const signal = value => Object.assign(() => value, {
    set: next => { value = next; },
    update: update => { value = update(value); }
  });
  const modules = {
    '@angular/core': {
      signal, computed: compute => compute, Component: decorate, ViewChild: decorate,
      Output: decorate, HostListener: decorate, afterRenderEffect() {}, ChangeDetectionStrategy: { OnPush: 0 },
      EventEmitter: class { emit() {} }
    },
    '@angular/forms': {},
    './profile-model': require('./src/app/profile-model.ts'),
    '../../examples.js': {}
  };
  const globals = {
    window: { resolverInspectionExchange: bridge }, localStorage: { getItem: () => 'done' },
    Error, TextEncoder, crypto: globalThis.crypto, setTimeout: callback => setTimeout(callback, 2)
  };
  modules['./editor.component'] = loadEditor(modules, globals);
  modules['./source-presenter'] = loadPresenter(modules, globals);
  modules['./profile.component'] = loadProfile(modules, globals);
  const app = new (loadApp(modules, globals).AppComponent)();
  app.editor = new modules['./editor.component'].EditorComponent();
  return app;
}

async function importInspection(app, index) {
  const text = JSON.stringify(globalThis.ResolverExamples[index].document);
  await app.importFile({ target: { files: [{ name: 'manual.json', size: Buffer.byteLength(text), text: async () => text }] } });
}

test('opening a received capture uses the manual import path and keeps the comparison baseline', async () => {
  const text = JSON.stringify(globalThis.ResolverExamples[1].document);
  const app = component({ receive: async () => ({ status: 'received', text }) });
  await importInspection(app, 0);
  const current = app.model();
  app.pinBefore();
  const before = app.before();
  app.editor.openFragment('1');
  app.editor.update('2');
  const draft = app.editor.draft();
  app.navigate('compare');
  await app.receiveInspection();
  assert.equal(app.model(), current);
  assert.equal(app.before(), before);
  assert.equal(app.editor.draft(), draft);
  assert.equal(app.workspaceTab(), 'compare');
  await app.openReceivedInspection();
  assert.notEqual(app.model(), current);
  assert.equal(app.before(), before);
  assert.equal(app.editor.draft(), draft);
  assert.equal(app.workspaceTab(), 'compare');
});

test('invalid captures retain the usable inspection and cancellation ignores late results', async () => {
  const first = Promise.withResolvers();
  const bridge = { receive: () => first.promise, stop: async () => {} };
  const app = component(bridge);
  await importInspection(app, 0);
  const current = app.model();
  app.navigate('files');
  const pending = app.receiveInspection();
  await app.dismissExchange();
  first.resolve({ status: 'received', text: 'invalid' });
  await pending;
  assert.equal(app.exchangeState(), null);
  bridge.receive = async () => ({ status: 'received', text: 'invalid' });
  await app.receiveInspection();
  await app.openReceivedInspection();
  assert.equal(app.noticeError(), true);
  assert.equal(app.model(), current);
  assert.equal(app.workspaceTab(), 'files');
});

test('live follows the latest capture, pauses outside Inspect and preserves Before and drafts', async t => {
  const text = index => JSON.stringify(globalThis.ResolverExamples[index].document);
  let publication = { status: 'received', version: 'first', text: text(1) };
  let reads = 0;
  const app = component({ follow: async () => true, stop: async () => {}, latest: async version => {
    reads++;
    return publication.version === version ? { status: 'idle' } : publication;
  } });
  t.after(() => app.stopLive());
  await importInspection(app, 0);
  app.pinBefore();
  const before = app.before();
  app.editor.openFragment('1');
  app.editor.update('2');
  const draft = app.editor.draft();
  const wait = async predicate => {
    for (let count = 0; count < 100; count++) {
      if (predicate()) return;
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    assert.fail('Live inspection did not reach the expected state.');
  };
  const running = app.followGame();
  await wait(() => app.liveCount() === 1);
  assert.equal(app.workspaceTab(), 'inspect');
  app.navigate('compare');
  assert.equal(app.liveState(), 'paused');
  const first = app.model(), pausedReads = reads;
  publication = { status: 'received', version: 'second', text: text(0) };
  await new Promise(resolve => setTimeout(resolve, 15));
  assert.equal(app.model(), first);
  assert.equal(reads, pausedReads);
  app.resumeLive();
  await wait(() => app.liveCount() === 2);
  assert.equal(app.workspaceTab(), 'inspect');
  assert.equal(app.before(), before);
  assert.equal(app.editor.draft(), draft);
  await importInspection(app, 1);
  assert.equal(app.liveState(), 'paused');
  assert.equal(app.documentName(), 'manual.json');
  app.resumeLive();
  await wait(() => app.liveCount() === 3);
  assert.equal(app.documentName(), 'Live game inspection');
  const second = app.model();
  publication = { status: 'received', version: 'invalid', text: '{' };
  await wait(() => app.liveMessage().length > 0);
  assert.equal(app.model(), second);
  await app.stopLive();
  await running;
  assert.equal(app.model(), second);
});
