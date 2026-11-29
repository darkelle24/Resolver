'use strict';
const fs = require('node:fs/promises');
const { O_RDONLY, O_NOFOLLOW = 0, O_NONBLOCK = 0 } = require('node:fs').constants;
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const SESSION_NAME = /^resolver-inspection-[0-9a-f]{32}$/;
const CAPTURE_NAME = 'inspection.v1.json';
const MAX_BYTES = 8 * 1024 * 1024;
const statsOptions = { bigint: true };
const sameEntry = (first, second) => first.dev === second.dev && first.ino === second.ino;

async function readCapture(root, directory) {
  const current = await fs.lstat(root, statsOptions);
  if (!current.isDirectory() || !sameEntry(current, directory)) throw new Error('The exchange folder changed.');
  const filename = path.join(root, CAPTURE_NAME);
  const entry = await fs.lstat(filename, statsOptions).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (!entry) return null;
  if (!entry.isFile() || entry.nlink !== 1n) throw new Error('The capture must be a regular file in the exchange folder.');
  if (entry.size > MAX_BYTES) throw new Error('The capture exceeds the 8 MiB exchange limit.');
  const handle = await fs.open(filename, O_RDONLY | O_NOFOLLOW | O_NONBLOCK);
  try {
    const opened = await handle.stat(statsOptions);
    if (!opened.isFile() || opened.nlink !== 1n || !sameEntry(entry, opened) || opened.size !== entry.size) {
      throw new Error('The capture changed before it could be opened.');
    }
    const size = Number(opened.size);
    const bytes = Buffer.alloc(size + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    const finished = await handle.stat(statsOptions);
    const published = await fs.lstat(filename, statsOptions);
    const after = await fs.lstat(root, statsOptions);
    if (offset !== size || finished.size !== opened.size || finished.mtimeNs !== opened.mtimeNs ||
        finished.ctimeNs !== opened.ctimeNs || !published.isFile() || published.nlink !== 1n ||
        !sameEntry(opened, published) || published.ctimeNs !== opened.ctimeNs ||
        !after.isDirectory() || !sameEntry(after, directory)) {
      throw new Error('The capture changed while it was being read.');
    }
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, offset));
    } catch {
      throw new Error('The capture is not valid UTF-8.');
    }
  } finally {
    await handle.close();
  }
}

function createInspectionExchange(dialog, owner, { timeoutMs = 120000, intervalMs = 500 } = {}) {
  let active = null;

  async function receive() {
    if (active) throw new Error('An inspection exchange is already open.');
    const controller = new AbortController();
    active = controller;
    const { signal } = controller;
    try {
      const selection = await dialog.showOpenDialog(owner(), {
        title: 'Choose the game’s inspection exchange folder',
        properties: ['openDirectory']
      });
      if (signal.aborted || selection.canceled || !selection.filePaths[0]) return { status: 'canceled' };
      const root = await fs.realpath(selection.filePaths[0]);
      if (!SESSION_NAME.test(path.basename(root))) throw new Error('Choose the session folder created by the game.');
      const directory = await fs.lstat(root, statsOptions);
      if (!directory.isDirectory()) throw new Error('The inspection exchange needs a folder.');
      const deadline = performance.now() + timeoutMs;
      while (!signal.aborted && performance.now() < deadline) {
        const text = await readCapture(root, directory);
        if (signal.aborted) return { status: 'canceled' };
        const remaining = deadline - performance.now();
        if (remaining <= 0) break;
        if (text !== null) return { status: 'received', text };
        await delay(Math.min(remaining, intervalMs), undefined, { signal });
      }
      return { status: signal.aborted ? 'canceled' : 'expired' };
    } catch (error) {
      if (signal.aborted) return { status: 'canceled' };
      // Avoid sending absolute local paths in filesystem errors to the renderer.
      if (error.code) throw new Error('Cannot read the inspection exchange. Check that the game session folder is still available.');
      throw error;
    } finally {
      if (active === controller) active = null;
    }
  }

  return {
    receive,
    stop() {
      active?.abort();
      active = null;
    }
  };
}

module.exports = { createInspectionExchange };
