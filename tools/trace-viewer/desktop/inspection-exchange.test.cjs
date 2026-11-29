'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { createInspectionExchange } = require('./inspection-exchange.cjs');

const name = 'resolver-inspection-0123456789abcdef0123456789abcdef';
const content = '{"kind":"resolver_inspection","format_version":1}';
const maxBytes = 8 * 1024 * 1024;

async function fixture(t, options) {
  const parent = await fs.mkdtemp(path.join(os.tmpdir(), 'resolver-exchange-test-'));
  t.after(() => fs.rm(parent, { recursive: true, force: true }));
  const root = path.join(parent, name);
  await fs.mkdir(root);
  const capture = path.join(root, 'inspection.v1.json');
  const exchange = createInspectionExchange({
    showOpenDialog: async (_window, request) => {
      assert.deepEqual(request.properties, ['openDirectory']);
      return { filePaths: [root], canceled: false };
    }
  }, () => null, { timeoutMs: 1500, intervalMs: 5, ...options });
  return { parent, root, capture, exchange };
}

test('waits for atomic publication of the expected versioned file only', async t => {
  const { root, capture, exchange } = await fixture(t);
  const temporary = path.join(root, 'inspection.tmp');
  await fs.writeFile(temporary, content);
  await fs.writeFile(path.join(root, 'inspection.v2.json'), 'incompatible');
  const receiving = exchange.receive();
  const marker = Symbol('still waiting');
  assert.equal(await Promise.race([receiving, new Promise(resolve => setTimeout(resolve, 40, marker))]), marker);
  await fs.rename(temporary, capture);
  assert.deepEqual(await receiving, { status: 'received', text: content });
});

test('accepts a published capture at the limit and rejects one extra byte', async t => {
  const { capture, exchange } = await fixture(t);
  await fs.writeFile(capture, Buffer.alloc(maxBytes, 32));
  assert.equal((await exchange.receive()).text.length, maxBytes);
  await fs.appendFile(capture, ' ');
  await assert.rejects(exchange.receive(), /8 MiB/);
});

test('rejects other folders, non-regular files, linked files and invalid UTF-8', async t => {
  const { parent, capture, exchange } = await fixture(t);
  const other = createInspectionExchange({
    showOpenDialog: async () => ({ filePaths: [parent] })
  }, () => null);
  await assert.rejects(other.receive(), /session folder/);
  await fs.mkdir(capture);
  await assert.rejects(exchange.receive(), /regular file/);
  await fs.rmdir(capture);
  const outside = path.join(parent, 'other.json');
  await fs.writeFile(outside, content);
  await fs.link(outside, capture);
  await assert.rejects(exchange.receive(), /regular file/);
  await fs.unlink(capture);
  await fs.writeFile(capture, Buffer.from([0xff]));
  await assert.rejects(exchange.receive(), /encoded data|UTF-8/i);
});

test('rejects a session directory replaced during polling', async t => {
  const { parent, root, capture, exchange } = await fixture(t);
  const receiving = exchange.receive();
  const marker = Symbol('still waiting');
  assert.equal(await Promise.race([receiving, new Promise(resolve => setTimeout(resolve, 40, marker))]), marker);
  await fs.rename(root, path.join(parent, 'old'));
  await fs.mkdir(root);
  await fs.writeFile(capture, content);
  await assert.rejects(receiving, /folder changed|folder is still available/);
});

test('expires when no capture is published and can receive again after stopping', async t => {
  const { capture, exchange } = await fixture(t, { timeoutMs: 45 });
  assert.deepEqual(await exchange.receive(), { status: 'expired' });
  const pending = exchange.receive();
  await assert.rejects(exchange.receive(), /already open/);
  exchange.stop();
  await fs.writeFile(capture, content);
  assert.deepEqual(await pending, { status: 'canceled' });
  assert.deepEqual(await exchange.receive(), { status: 'received', text: content });
});

test('cancellation invalidates a late native picker response', async () => {
  let select;
  const exchange = createInspectionExchange({
    showOpenDialog: () => new Promise(resolve => { select = resolve; })
  }, () => null);
  const pending = exchange.receive();
  exchange.stop();
  select({ filePaths: ['unavailable-path'] });
  assert.deepEqual(await pending, { status: 'canceled' });
});

test('live mode reads only new publications and ends when the game removes its folder', async t => {
  const { root, capture, exchange } = await fixture(t);
  assert.equal(await exchange.follow(), true);
  await assert.rejects(exchange.receive(), /already open/);
  assert.deepEqual(await exchange.latest(''), { status: 'idle' });
  await fs.writeFile(capture, content);
  const first = await exchange.latest('');
  assert.equal(first.text, content);
  assert.deepEqual(await exchange.latest(first.version), { status: 'idle' });
  const temporary = path.join(root, 'inspection.tmp');
  await fs.writeFile(temporary, content);
  assert.deepEqual(await exchange.latest(first.version), { status: 'idle' });
  await fs.rename(temporary, capture);
  const second = await exchange.latest(first.version);
  assert.equal(second.text, content);
  assert.notEqual(first.version, second.version);
  await fs.unlink(capture);
  await fs.rmdir(root);
  assert.deepEqual(await exchange.latest(second.version), { status: 'ended' });
});

test('live mode refuses a replaced folder and drops results when stopped', async t => {
  const { parent, root, capture, exchange } = await fixture(t);
  assert.equal(await exchange.follow(), true);
  const pending = exchange.latest('');
  exchange.stop();
  assert.deepEqual(await pending, { status: 'ended' });
  assert.equal(await exchange.follow(), true);
  await fs.rename(root, path.join(parent, 'old'));
  await fs.mkdir(root);
  await fs.writeFile(capture, content);
  await assert.rejects(exchange.latest(''), /folder changed/);
  assert.deepEqual(await exchange.latest(''), { status: 'ended' });
});

test('live mode retries when the capture disappears during a read', async t => {
  const { capture, exchange } = await fixture(t);
  assert.equal(await exchange.follow(), true);
  await fs.writeFile(capture, content);
  const open = fs.open;
  t.mock.method(fs, 'open', async (filename, ...flags) => {
    if (filename === capture) await fs.unlink(capture);
    return open(filename, ...flags);
  });
  assert.deepEqual(await exchange.latest(''), { status: 'idle' });
  t.mock.restoreAll();
  await fs.writeFile(capture, content);
  assert.equal((await exchange.latest('')).status, 'received');
});
