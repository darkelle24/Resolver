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
const captureVersion = entry => `${entry.dev}:${entry.ino}:${entry.size}:${entry.mtimeNs}:${entry.ctimeNs}`;
class CaptureChanged extends Error {}
async function captureOperation(operation) {
  try { return await operation(); }
  catch (error) {
    if (error.code === 'ENOENT') throw new CaptureChanged('The capture disappeared while it was being read.');
    throw error;
  }
}

async function readCapture(root, directory, previous) {
  const current = await fs.lstat(root, statsOptions);
  if (!current.isDirectory() || !sameEntry(current, directory)) throw new Error('The exchange folder changed.');
  const filename = path.join(root, CAPTURE_NAME);
  const entry = await fs.lstat(filename, statsOptions).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (!entry) return null;
  if (!entry.isFile() || entry.nlink !== 1n) throw new Error('The capture must be a regular file in the exchange folder.');
  if (entry.size > MAX_BYTES) throw new Error('The capture exceeds the 8 MiB exchange limit.');
  const version = captureVersion(entry);
  if (version === previous) return null;
  const handle = await captureOperation(() => fs.open(filename, O_RDONLY | O_NOFOLLOW | O_NONBLOCK));
  try {
    const opened = await handle.stat(statsOptions);
    if (!opened.isFile() || opened.nlink > 1n) throw new Error('The capture must be a regular file in the exchange folder.');
    if (opened.nlink === 0n || captureVersion(opened) !== version) throw new CaptureChanged('The capture changed before it could be opened.');
    const size = Number(opened.size);
    const bytes = Buffer.alloc(size + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    const finished = await handle.stat(statsOptions);
    const published = await captureOperation(() => fs.lstat(filename, statsOptions));
    const after = await fs.lstat(root, statsOptions);
    if (!after.isDirectory() || !sameEntry(after, directory)) throw new Error('The exchange folder changed.');
    if (!published.isFile() || published.nlink !== 1n) throw new Error('The capture must be a regular file in the exchange folder.');
    if (offset !== size || captureVersion(finished) !== version || captureVersion(published) !== version)
      throw new CaptureChanged('The capture changed while it was being read.');
    try {
      return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, offset)), version };
    } catch {
      throw new Error('The capture is not valid UTF-8.');
    }
  } finally {
    await handle.close();
  }
}

function createInspectionExchange(dialog, owner, { timeoutMs = 120000, intervalMs = 500 } = {}) {
  let active = null;
  let live = null;

  async function chooseFolder(signal) {
    const selection = await dialog.showOpenDialog(owner(), {
      title: 'Choose the game’s inspection exchange folder',
      properties: ['openDirectory']
    });
    if (signal.aborted || selection.canceled || !selection.filePaths[0]) return null;
    const root = await fs.realpath(selection.filePaths[0]);
    if (!SESSION_NAME.test(path.basename(root))) throw new Error('Choose the session folder created by the game.');
    const directory = await fs.lstat(root, statsOptions);
    if (!directory.isDirectory()) throw new Error('The inspection exchange needs a folder.');
    return signal.aborted ? null : { root, directory };
  }

  function publicError(error) {
    // Avoid sending absolute local paths in filesystem errors to the renderer.
    return error.code ? new Error('Cannot read the inspection exchange. Check that the game session folder is still available.') : error;
  }

  async function receive() {
    if (active || live) throw new Error('An inspection exchange is already open.');
    const controller = new AbortController();
    active = controller;
    const { signal } = controller;
    try {
      const folder = await chooseFolder(signal);
      if (!folder) return { status: 'canceled' };
      const deadline = performance.now() + timeoutMs;
      while (!signal.aborted && performance.now() < deadline) {
        const capture = await readCapture(folder.root, folder.directory);
        if (signal.aborted) return { status: 'canceled' };
        const remaining = deadline - performance.now();
        if (remaining <= 0) break;
        if (capture) return { status: 'received', text: capture.text };
        await delay(Math.min(remaining, intervalMs), undefined, { signal });
      }
      return { status: signal.aborted ? 'canceled' : 'expired' };
    } catch (error) {
      if (signal.aborted) return { status: 'canceled' };
      throw publicError(error);
    } finally {
      if (active === controller) active = null;
    }
  }

  async function follow() {
    if (active || live) throw new Error('An inspection exchange is already open.');
    const controller = new AbortController();
    active = controller;
    try {
      const folder = await chooseFolder(controller.signal);
      if (!folder || controller.signal.aborted) return false;
      live = { ...folder, reading: false };
      return true;
    } catch (error) {
      if (controller.signal.aborted) return false;
      throw publicError(error);
    } finally {
      if (active === controller) active = null;
    }
  }

  async function latest(previous) {
    if (typeof previous !== 'string' || previous.length > 256) throw new Error('Invalid inspection version.');
    const session = live;
    if (!session) return { status: 'ended' };
    if (session.reading) return { status: 'idle' };
    session.reading = true;
    try {
      const capture = await readCapture(session.root, session.directory, previous);
      if (live !== session) return { status: 'ended' };
      return capture ? { status: 'received', ...capture } : { status: 'idle' };
    } catch (error) {
      if (live !== session) return { status: 'ended' };
      if (error instanceof CaptureChanged) return { status: 'idle' };
      live = null;
      if (error.code === 'ENOENT') return { status: 'ended' };
      throw publicError(error);
    } finally {
      session.reading = false;
    }
  }

  return {
    receive,
    follow,
    latest,
    stop() {
      active?.abort();
      active = null;
      live = null;
    }
  };
}

module.exports = { createInspectionExchange };
