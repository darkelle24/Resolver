'use strict';
const systemFs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID, createHash } = require('node:crypto');
const W = require('../workspace.js');
const hash = text => createHash('sha256').update(text).digest('hex');
function createFileService(dialog, owner, fs = systemFs) {
  const documents = new Map(), projects = new Map();
  let busy = false;
  const key = filename => process.platform === 'win32' ? filename.toLowerCase() : filename;
  async function destination(filename) {
    try { return await fs.realpath(filename); }
    catch (error) { if (error.code !== 'ENOENT') throw error; return path.join(await fs.realpath(path.dirname(filename)), path.basename(filename)); }
  }
  async function exclusive(action) {
    if (busy) throw new Error('Another file operation is in progress.');
    busy = true; try { return await action(); } finally { busy = false; }
  }
  async function read(filename) {
    const stat = await fs.stat(filename);
    if (!stat.isFile() || stat.size > W.MAX_BYTES) throw new Error('Choose a JSON file of at most 2 MiB.');
    return W.checkText(await fs.readFile(filename, 'utf8'));
  }
  async function openPath(filename) {
    filename = await fs.realpath(filename);
    if (path.extname(filename).toLowerCase() !== '.json') throw new Error('Choose a JSON file.');
    W.fileName(path.basename(filename));
    const text = await read(filename);
    let entry = [...documents.values()].find(item => key(item.filename) === key(filename));
    if (!entry) {
      if (documents.size >= 32) throw new Error('Close a file before opening another.');
      entry = { id: randomUUID(), filename, signature: hash(text) }; documents.set(entry.id, entry);
    }
    return { id: entry.id, name: path.basename(filename), text };
  }
  async function selectedPath(id) {
    const item = projects.get(id);
    if (!item) throw new Error('Choose a file from the current project.');
    const real = await fs.realpath(item.filename), relative = path.relative(item.root, real);
    if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) throw new Error('The selected file is outside the project.');
    return real;
  }
  async function preview(filename) {
    // Read at most the preview limit, even if the file grows during the read.
    const stat = await fs.stat(filename);
    if (!stat.isFile()) throw new Error('Select a regular file to preview.');
    if (stat.size > W.MAX_BYTES) throw new Error('File previews are limited to 2 MiB.');
    const handle = await fs.open(filename, 'r');
    try {
      const bytes = Buffer.allocUnsafe(stat.size + 1);
      let length = 0;
      while (length < bytes.length) {
        const { bytesRead } = await handle.read(bytes, length, bytes.length - length, length);
        if (!bytesRead) return W.previewText(bytes.subarray(0, length));
        length += bytesRead;
      }
      throw new Error('The file grew while being read. Select it again to retry.');
    } finally { await handle.close(); }
  }
  async function atomicWrite(filename, text, signature) {
    const temporary = path.join(path.dirname(filename), '.resolver-' + randomUUID() + '.tmp');
    let handle;
    try {
      let mode = 0o600; try { mode = (await fs.stat(filename)).mode; } catch (error) { if (error.code !== 'ENOENT') throw error; }
      handle = await fs.open(temporary, 'wx', mode);
      await handle.writeFile(text, 'utf8'); await handle.sync(); await handle.close(); handle = null;
      let current = null;
      try { current = hash(await read(filename)); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      if (current !== signature) throw new Error('This file changed on disk. Choose a separate copy with Save as.');
      await fs.rename(temporary, filename);
    } finally { if (handle) await handle.close(); await fs.rm(temporary, { force: true }); }
  }
  return {
    open: () => exclusive(async () => {
      const result = await dialog.showOpenDialog(owner(), { title: 'Open JSON file', properties: ['openFile'], filters: [{ name: 'JSON files', extensions: ['json'] }] });
      return result.canceled || !result.filePaths[0] ? null : openPath(result.filePaths[0]);
    }),
    project: () => exclusive(async () => {
      const result = await dialog.showOpenDialog(owner(), { title: 'Open project folder', properties: ['openDirectory'] });
      if (result.canceled || !result.filePaths[0]) return null;
      const root = await fs.realpath(result.filePaths[0]), files = [];
      const previousIds = new Map([...projects.values()].filter(item => item.root === root).map(item => [key(item.filename), item.id]));
      let truncated = false, visited = 0;
      async function scan(directory, depth) {
        if (depth > W.MAX_PROJECT_DEPTH) { truncated = true; return; }
        for await (const entry of await fs.opendir(directory)) {
          if (++visited > W.MAX_PROJECT_ENTRIES || files.length >= W.MAX_PROJECT_FILES) { truncated = true; break; }
          if (entry.isSymbolicLink()) continue;
          const filename = path.join(directory, entry.name);
          if (entry.isDirectory() && !W.projectDirectoryIgnored(entry.name)) {
            try { await scan(filename, depth + 1); } catch { truncated = true; }
          } else if (entry.isFile()) files.push({ id: previousIds.get(key(filename)) ?? randomUUID(), name: entry.name, relativePath: path.relative(root, filename).split(path.sep).join('/'), filename, root });
          if (visited > W.MAX_PROJECT_ENTRIES || files.length >= W.MAX_PROJECT_FILES) { truncated = true; break; }
        }
      }
      await scan(root, 0);
      projects.clear(); for (const file of files) projects.set(file.id, file);
      return { name: path.basename(root), root, files: files.map(({ id, name, relativePath }) => ({ id, name, relativePath })), truncated };
    }),
    previewProjectFile: id => exclusive(async () => preview(await selectedPath(id))),
    projectFile: id => exclusive(async () => openPath(await selectedPath(id))),
    save: request => exclusive(async () => {
      if (!request || typeof request !== 'object') throw new Error('Invalid save request.');
      const name = W.fileName(request.name), text = W.checkText(request.text);
      let entry = request.id ? documents.get(request.id) : null;
      if (request.id && !entry) throw new Error('This file is no longer open.');
      let filename = entry?.filename;
      let signature = entry?.signature ?? null;
      if (!entry || request.saveAs) {
        const result = await dialog.showSaveDialog(owner(), { title: 'Save JSON file', defaultPath: name, filters: [{ name: 'JSON files', extensions: ['json'] }] });
        if (result.canceled || !result.filePath) return null;
        filename = await destination(result.filePath);
        if (path.extname(filename).toLowerCase() !== '.json') throw new Error('Save the file with a .json extension.');
        W.fileName(path.basename(filename));
        if ([...documents.values()].some(item => item !== entry && key(item.filename) === key(filename))) throw new Error('That file is already open. Save it from its own document.');
        try { signature = hash(await read(filename)); } catch (error) { if (error.code !== 'ENOENT') throw error; signature = null; }
      } else {
        let unchanged = false;
        try { unchanged = hash(await read(filename)) === entry.signature; } catch { /* Missing or replaced files need a separate save location. */ }
        if (!unchanged) throw new Error('This file changed on disk. Use Save as to choose a copy and keep both versions.');
      }
      if (!entry && documents.size >= 32) throw new Error('Close a file before saving another.');
      await atomicWrite(filename, text, signature);
      entry = { id: entry?.id ?? randomUUID(), filename: await fs.realpath(filename), signature: hash(text) };
      documents.set(entry.id, entry);
      return { id: entry.id, name: path.basename(filename) };
    }),
    release(id) { if (typeof id === 'string') documents.delete(id); },
    clear() { documents.clear(); projects.clear(); }
  };
}
module.exports = { createFileService };
