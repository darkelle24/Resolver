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
    '../../examples.js': {}
  };
  const globals = {
    window: { resolverInspectionExchange: bridge }, localStorage: { getItem: () => 'done' },
    Error, TextEncoder, crypto: globalThis.crypto
  };
  modules['./editor.component'] = loadEditor(modules, globals);
  modules['./source-presenter'] = loadPresenter(modules, globals);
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
