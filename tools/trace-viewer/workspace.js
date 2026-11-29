(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ResolverWorkspace = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const MAX_BYTES = 2 * 1024 * 1024, MAX_DOCUMENTS = 12;
  const MAX_PROJECT_FILES = 5000, MAX_PROJECT_ENTRIES = 10000, MAX_PROJECT_DEPTH = 12;
  const IGNORED_PROJECT_DIRECTORIES = new Set(['.git', 'node_modules', 'bin', 'obj', 'artifacts', '.godot', '.angular', 'dist']);
  const TOUR_KEY = 'resolver.inspector.tour.v1';
  const TOUR_STEPS = [
    { title: 'Welcome to your workspace', text: 'Create a mod, follow an execution, or compare two inspections. This short tour uses the real tools. You can skip it at any time.', tab: 'overview', action: null },
    { title: 'Follow an expression', text: 'Choose an expression in the journey to see its recorded value and source. You can load the sample if you need one.', tab: 'inspect', action: 'expression' },
    { title: 'Keep a baseline', text: 'Click “Use current as Before”. Later, open a second inspection to see what changed.', tab: 'compare', action: 'baseline' },
    { title: 'Create your first file', text: 'Choose Create in the header, select a template and click “Create file”. You can also open a project folder or a JSON file.', tab: 'files', action: 'create' },
    { title: 'Make it yours', text: 'Choose Edit if the file opened in read mode. Edit an expression in Nodes or change the text in JSON. Undo is available.', tab: 'files', action: 'edit' },
    { title: 'Save when you are ready', text: 'Use Save file in the Windows app, or Download JSON in a browser. Your draft does not change a recorded inspection. Finish this tour whenever you are ready.', tab: 'files', action: null }
  ];
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  function checkText(text) {
    if (typeof text !== 'string' || new TextEncoder().encode(text).length > MAX_BYTES) throw new Error('JSON files are limited to 2 MiB.');
    return text;
  }
  function fileName(name) {
    if (typeof name !== 'string') throw new Error('Enter a JSON filename.');
    name = name.trim();
    if (!name || /[<>:"/\\|?*\x00-\x1f]/u.test(name) || /[. ]$/u.test(name) || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(name)) throw new Error('Use a filename without folders or reserved characters.');
    if (!/\.json$/iu.test(name)) name += '.json';
    if (name.length > 120) throw new Error('Use a filename of at most 120 characters, including .json.');
    return name;
  }
  function createDraft(id, name, text, saved = false, nativeId = null, sourceKey = null) {
    checkText(text);
    return { id, name: fileName(name), text, savedText: saved ? text : null, savedName: saved ? fileName(name) : null, nativeId, sourceKey, past: [], future: [] };
  }
  function dirty(draft) { return draft.text !== draft.savedText || draft.name !== draft.savedName; }
  function history(values) {
    let bytes = 0;
    return values.slice(-20).reverse().filter(text => (bytes += text.length * 2) <= 4 * 1024 * 1024).reverse();
  }
  function edit(draft, text) {
    checkText(text);
    return text === draft.text ? draft : { ...draft, text, past: history([...draft.past, draft.text]), future: [] };
  }
  function undo(draft) { return !draft.past.length ? draft : { ...draft, text: draft.past.at(-1), past: draft.past.slice(0, -1), future: history([...draft.future, draft.text]) }; }
  function redo(draft) { return !draft.future.length ? draft : { ...draft, text: draft.future.at(-1), future: draft.future.slice(0, -1), past: history([...draft.past, draft.text]) }; }
  function saved(draft, text, name, nativeId) { return { ...draft, savedText: text, savedName: name, nativeId: nativeId ?? draft.nativeId }; }
  function parse(text) {
    try { return { value: JSON.parse(checkText(text)), error: '' }; }
    catch (error) { return { value: undefined, error: error.message }; }
  }
  function projectDirectoryIgnored(name) { return IGNORED_PROJECT_DIRECTORIES.has(name.toLowerCase()); }
  function previewText(bytes) {
    if (bytes.byteLength > MAX_BYTES) throw new Error('File previews are limited to 2 MiB.');
    let text;
    try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); } catch { return null; }
    return /[\x00-\x08\x0b\x0e-\x1f]/u.test(text) ? null : text;
  }
  const escape = key => String(key).replace(/~/gu, '~0').replace(/\//gu, '~1');
  const child = (pointer, key) => pointer + '/' + escape(key);
  function keys(pointer) {
    if (pointer === '') return [];
    if (typeof pointer !== 'string' || !pointer.startsWith('/') || /~(?![01])/u.test(pointer)) throw new Error('Invalid JSON pointer.');
    return pointer.slice(1).split('/').map(key => key.replace(/~1/gu, '/').replace(/~0/gu, '~'));
  }
  function get(value, pointer) {
    for (const key of keys(pointer)) {
      if (!value || typeof value !== 'object' || !Object.hasOwn(value, key)) throw new Error('This node is no longer present.');
      value = value[key];
    }
    return value;
  }
  function put(document, pointer, value) {
    if (pointer === '') return value;
    const parts = keys(pointer), key = parts.pop();
    const parent = get(document, parts.length ? '/' + parts.map(escape).join('/') : '');
    if (!parent || typeof parent !== 'object') throw new Error('Choose an object or array to edit.');
    Object.defineProperty(parent, key, { value, enumerable: true, writable: true, configurable: true });
    return document;
  }
  function patch(text, pointer, raw, model) {
    JSON.parse(raw);
    const index = model.locatedSource(text);
    let location = index.locations.get(pointer);
    // A duplicate key can leave indexed descendants of a shadowed object.
    // Only use a span inside every effective ancestor; otherwise add the field.
    for (let ancestor = pointer; location && ancestor !== ''; ) {
      ancestor = ancestor.slice(0, ancestor.lastIndexOf('/'));
      const parent = index.locations.get(ancestor);
      if (!parent || location.start < parent.start || location.end > parent.end) location = undefined;
    }
    let result;
    if (location) result = text.slice(0, location.start) + raw + text.slice(location.end);
    else {
      const parts = keys(pointer), key = parts.pop(), parentPath = parts.length ? '/' + parts.map(escape).join('/') : '';
      const parent = get(JSON.parse(text), parentPath), at = index.locations.get(parentPath);
      if (!object(parent) || !at) throw new Error('Choose an object field to add.');
      result = text.slice(0, at.end - 1) + (Object.keys(parent).length ? ',' : '') + JSON.stringify(key) + ':' + raw + text.slice(at.end - 1);
    }
    checkText(result); return result;
  }
  function arrayEdit(text, pointer, removeIndex, appendRaw, nullAsEmpty, model) {
    const document = JSON.parse(text), index = model.locatedSource(text);
    let items; try { items = get(document, pointer); } catch { items = []; }
    if (items === null && nullAsEmpty) items = [];
    if (!Array.isArray(items)) throw new Error('This input is not an array. Fix its JSON before adding items.');
    const values = items.map((_value, i) => {
      const at = index.locations.get(child(pointer, i));
      if (!at) throw new Error('The array location is unavailable.');
      return text.slice(at.start, at.end);
    });
    if (removeIndex !== null) values.splice(removeIndex, 1);
    else { JSON.parse(appendRaw); values.push(appendRaw); }
    return patch(text, pointer, '[' + values.join(',') + ']', model);
  }
  function definition(value, catalog) {
    const name = object(value) && !Object.hasOwn(value, '$type') ? value.operation ?? value.type ?? (Object.hasOwn(value, 'variable') ? 'read_variable' : '') : 'constant';
    return catalog.nodes.find(node => [node.operation, ...node.aliases].includes(typeof name === 'string' ? name.toLowerCase() : '')) ?? null;
  }
  function field(value, name, kind = '') {
    if (kind === 'read_variable' && name === 'name' && Object.hasOwn(value, 'variable')) name = 'variable';
    return object(value.inputs) && Object.hasOwn(value.inputs, name) && !Object.hasOwn(value, name) ? ['inputs', name] : [name];
  }
  function fieldPath(value, pointer, name, kind = '') { return field(value, name, kind).reduce(child, pointer); }
  function discoverTargets(value, catalog) {
    const result = []; let visited = 0, truncated = false;
    function visit(node, pointer, depth, event = false) {
      if (++visited > 10000 || depth > 64 || result.length >= 500) { truncated = true; return; }
      const container = !event && object(node) && !Object.hasOwn(node, 'operation') && !Object.hasOwn(node, '$type') && Object.keys(node).some(key => /^on[A-Z_]/u.test(key));
      if (!container && (definition(node, catalog) || object(node) && (Object.hasOwn(node, 'operation') || Object.hasOwn(node, 'type') && (event || Object.hasOwn(node, 'inputs'))))) { result.push(pointer); return; }
      if (object(node) || Array.isArray(node)) for (const key of Object.keys(node)) {
        if (visited >= 10000 || result.length >= 500) { truncated = true; break; }
        const item = node[key];
        if (item === null || typeof item !== 'object') {
          visited++;
          if (/^on[A-Z_]/u.test(key)) result.push(child(pointer, key));
        } else visit(item, child(pointer, key), depth + 1, /^on[A-Z_]/u.test(key));
      }
    }
    visit(value, '', 0);
    return { paths: result, truncated };
  }
  function targets(value, catalog) { return discoverTargets(value, catalog).paths; }
  function outline(document, pointer, catalog) {
    const rows = []; let truncated = false;
    function visit(value, at, depth, edge) {
      if (rows.length >= 500 || depth > 64) { truncated = true; return; }
      const node = definition(value, catalog);
      rows.push({ path: at, depth, edge, operation: node?.operation ?? String(value?.operation ?? value?.type ?? 'Unknown node'), known: !!node });
      if (!node || node.operation === 'constant' || node.operation === 'read_variable' || !object(value)) return;
      for (const input of node.inputs) {
        const path = fieldPath(value, at, input.name), parts = field(value, input.name);
        const parent = parts.length === 2 ? value.inputs : value;
        if (!Object.hasOwn(parent, input.name)) continue;
        const v = parent[input.name];
        if (input.variadic && Array.isArray(v)) v.forEach((item, i) => visit(item, child(path, i), depth + 1, input.name + ' ' + (i + 1)));
        else if (!input.variadic) visit(v, path, depth + 1, input.name);
      }
    }
    visit(get(document, pointer), pointer, 0, 'Event');
    return { rows, truncated };
  }
  function makeNode(operation, catalog) {
    const def = catalog.nodes.find(node => node.operation === operation);
    if (!def) throw new Error('Choose a supported operation.');
    const node = { operation };
    for (const p of def.parameters) node[p.name] = p.has_default ? p.default_value : p.accepted_types.includes('string') ? 'value' : 0;
    for (const input of def.inputs) node[input.name] = input.has_default ? input.default_value : input.variadic ? [] : input.accepted_types.includes('bool') ? false : null;
    return node;
  }
  function template(kind) {
    const event = { operation: 'sequence', steps: [{ operation: 'set_local', name: 'damage', value: 10 }, { operation: 'get_local', name: 'damage' }] };
    return JSON.stringify(kind === 'mod' ? { name: 'My item', onAttack: event } : kind === 'empty' ? {} : event, null, 2) + '\n';
  }
  function tourNext(state) {
    if (!state || TOUR_STEPS[state.index].action && !state.done) return state;
    return state.index === TOUR_STEPS.length - 1 ? null : { index: state.index + 1, done: false };
  }
  function tourAction(state, action) { return state && TOUR_STEPS[state.index].action === action ? { ...state, done: true } : state; }
  return { MAX_BYTES, MAX_DOCUMENTS, MAX_PROJECT_FILES, MAX_PROJECT_ENTRIES, MAX_PROJECT_DEPTH, TOUR_KEY, TOUR_STEPS, checkText, fileName, createDraft, dirty, edit, undo, redo, saved, parse, projectDirectoryIgnored, previewText, child, get, put, patch, arrayEdit, definition, fieldPath, discoverTargets, targets, outline, makeNode, template, tourNext, tourAction };
});
