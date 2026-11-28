import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Output, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import W, { type Draft } from '../../workspace.js';
import catalog from '../../../../docs/node_catalog.json';
import M from '../../model.js';

interface NativeFile { id: string; name: string; text: string; }
interface ProjectFile { id: string; name: string; relativePath: string; file?: File; }
interface FileBridge {
  open(): Promise<NativeFile | null>;
  project(): Promise<{ name: string; files: ProjectFile[]; truncated: boolean } | null>;
  projectFile(id: string): Promise<NativeFile>;
  save(request: { id: string | null; name: string; text: string; saveAs: boolean }): Promise<{ id: string; name: string } | null>;
  release(id: string): Promise<void>;
}
declare global { interface Window { resolverFiles?: FileBridge; } }

@Component({ selector: 'resolver-editor', standalone: true, imports: [FormsModule], templateUrl: './editor.component.html', changeDetection: ChangeDetectionStrategy.OnPush })
export class EditorComponent {
  @Output() readonly action = new EventEmitter<string>();
  readonly catalog = catalog;
  readonly native = window.resolverFiles;
  readonly drafts = signal<Draft[]>([]);
  readonly current = signal<number | null>(null);
  readonly mode = signal<'nodes' | 'json'>('nodes');
  readonly template = signal('event');
  readonly newName = signal('event.json');
  readonly projectName = signal('');
  readonly projectFiles = signal<ProjectFile[]>([]);
  readonly projectSearch = signal('');
  readonly busy = signal(false);
  readonly message = signal('');
  readonly error = signal(false);
  readonly closing = signal<number | null>(null);
  readonly target = signal('');
  readonly nodePath = signal('');
  readonly replacement = signal('add');
  readonly parameterValues = signal<Record<string, string>>({});
  readonly pendingParameters = computed(() => Object.keys(this.parameterValues()).length > 0);
  readonly eventName = signal('onAttack');
  readonly draft = computed(() => this.drafts().find(d => d.id === this.current()) ?? null);
  readonly parsed = computed(() => W.parse(this.draft()?.text ?? ''));
  readonly targetDiscovery = computed(() => this.parsed().error ? { paths: [], truncated: false } : W.discoverTargets(this.parsed().value, catalog));
  readonly targets = computed(() => {
    const targets = [...this.targetDiscovery().paths], current = this.target();
    try { if (current && targets.length < 500 && !targets.includes(current) && W.definition(W.get(this.parsed().value, current), catalog)) targets.push(current); } catch { /* A JSON edit can remove the selected event. */ }
    return targets;
  });
  readonly graph = computed(() => {
    try { return this.targets().includes(this.target()) ? W.outline(this.parsed().value, this.target(), catalog) : { rows: [], truncated: false }; }
    catch { return { rows: [], truncated: false }; }
  });
  readonly selected = computed(() => {
    try { return this.graph().rows.some(row => row.path === this.nodePath()) ? W.get(this.parsed().value, this.nodePath()) : undefined; }
    catch { return undefined; }
  });
  readonly definition = computed(() => this.graph().rows.some(row => row.path === this.nodePath()) ? W.definition(this.selected(), catalog) : null);
  readonly filteredFiles = computed(() => this.projectFiles().filter(f => f.relativePath.toLowerCase().includes(this.projectSearch().toLowerCase())));
  readonly closingName = computed(() => this.drafts().find(d => d.id === this.closing())?.name ?? '');
  readonly isObject = computed(() => this.parsed().value !== null && typeof this.parsed().value === 'object' && !Array.isArray(this.parsed().value));
  private nextId = 0;
  private projectId = 0;
  readonly dirty = W.dirty;

  @HostListener('window:beforeunload', ['$event']) protectDrafts(event: BeforeUnloadEvent): void {
    if (this.drafts().some(W.dirty) || this.pendingParameters()) { event.preventDefault(); event.returnValue = 'Unsaved files'; }
  }
  @HostListener('keydown', ['$event']) shortcuts(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') { event.preventDefault(); if (!this.busy()) void this.save(); }
  }
  private capacity(): void { if (this.pendingParameters()) throw new Error('Apply or discard the pending parameter changes first.'); if (this.drafts().length >= W.MAX_DOCUMENTS) throw new Error('Close a document before opening another (12 documents maximum).'); }
  private canLeaveNode(): boolean { if (!this.pendingParameters()) return true; this.show('Apply or discard the pending parameter changes first.', true); return false; }
  changeMode(mode: 'nodes' | 'json'): void { if (this.canLeaveNode()) { this.reconcile(); this.mode.set(mode); } }
  private show(message: string, error = false): void { this.message.set(message); this.error.set(error); }
  private fail(error: unknown): void { this.show(error instanceof Error ? error.message : 'The file operation failed.', true); }
  private async operation(action: () => Promise<void>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true); try { await action(); } catch (e) { this.fail(e); } finally { this.busy.set(false); }
  }
  private add(name: string, text: string, saved = false, nativeId: string | null = null, sourceKey: string | null = null): void {
    if (!this.canLeaveNode()) throw new Error('Apply or discard the pending parameter changes first.');
    const existing = this.drafts().find(d => nativeId && d.nativeId === nativeId || sourceKey && d.sourceKey === sourceKey);
    if (existing) { this.activate(existing.id); return; }
    this.capacity();
    const draft = W.createDraft(++this.nextId, name, text, saved, nativeId, sourceKey);
    this.drafts.update(drafts => [...drafts, draft]); this.activate(draft.id);
  }
  create(): void {
    try { this.add(this.newName(), W.template(this.template())); this.action.emit('create'); this.show('New draft created. Choose a node, or switch to JSON.'); }
    catch (e) { this.fail(e); }
  }
  openFragment(text: string | null): void {
    if (text === null) { this.show('This inspection does not include editable source text.', true); return; }
    try { this.add('event-copy.json', text); this.show('Editing a copy. The recorded inspection stays unchanged.'); }
    catch (e) { this.fail(e); }
  }
  activate(id: number): void {
    if (!this.canLeaveNode()) return;
    this.current.set(id); this.closing.set(null); this.parameterValues.set({});
    const first = this.targets()[0] ?? ''; this.target.set(first); this.nodePath.set(first);
  }
  chooseTarget(path: string): void { if (this.canLeaveNode()) { this.target.set(path); this.selectNode(path); } }
  nodeVisible(path: string): boolean { return this.graph().rows.some(row => row.path === path); }
  selectNode(path: string): void {
    if (!this.canLeaveNode()) return;
    if (!this.nodeVisible(path)) { this.show('This input is outside the node view. Edit it in JSON mode.', true); return; }
    this.nodePath.set(path); this.parameterValues.set({}); this.replacement.set(this.definition()?.operation ?? 'add');
  }
  private reconcile(): void {
    if (this.parsed().error) return;
    if (!this.targets().includes(this.target())) this.target.set(this.targets()[0] ?? '');
    if (!this.graph().rows.some(row => row.path === this.nodePath())) this.nodePath.set(this.target());
  }
  update(text: string): boolean {
    const draft = this.draft(); if (!draft) return false;
    try { const next = W.edit(draft, text); this.drafts.update(all => all.map(d => d.id === draft.id ? next : d)); this.reconcile(); if (next !== draft) this.action.emit('edit'); return true; }
    catch (e) { this.fail(e); return false; }
  }
  updateJson(event: Event): void {
    const input = event.target as HTMLTextAreaElement;
    if (!this.update(input.value)) input.value = this.draft()?.text ?? '';
  }
  rename(value: string): void {
    const draft = this.draft(); if (!draft) return;
    this.drafts.update(all => all.map(d => d.id === draft.id ? { ...d, name: value } : d));
  }
  history(direction: 'undo' | 'redo'): void {
    if (!this.canLeaveNode()) return;
    const draft = this.draft(); if (!draft) return;
    this.drafts.update(all => all.map(d => d.id === draft.id ? W[direction](d) : d)); this.parameterValues.set({});
    if (!this.graph().rows.some(row => row.path === this.nodePath())) this.chooseTarget(this.targets().includes(this.target()) ? this.target() : this.targets()[0] ?? '');
  }
  format(): void { try { this.update(M.formatSource(this.draft()!.text) + '\n'); } catch (e) { this.fail(e); } }
  private patch(pointer: string, raw: string): boolean {
    try { return this.update(W.patch(this.draft()!.text, pointer, raw, M)); }
    catch (e) { this.fail(e); return false; }
  }
  replaceNode(): void { if (this.canLeaveNode()) this.patch(this.nodePath(), JSON.stringify(W.makeNode(this.replacement(), catalog), null, 2)); }
  parameterText(name: string): string {
    if (Object.hasOwn(this.parameterValues(), name)) return this.parameterValues()[name];
    try {
      const value = this.selected(), operation = this.definition()?.operation;
      const literal = operation === 'constant' && (value === null || typeof value !== 'object' || Array.isArray(value) || Object.hasOwn(value, '$type'));
      const pointer = literal ? this.nodePath() : W.fieldPath(value, this.nodePath(), name, operation);
      const parameter = literal ? value : W.get(this.parsed().value, pointer);
      if (this.stringParameter(name)) return String(parameter ?? '');
      const at = M.locatedSource(this.draft()!.text).locations.get(pointer);
      return at ? this.draft()!.text.slice(at.start, at.end) : 'null';
    } catch { return this.stringParameter(name) ? '' : 'null'; }
  }
  stringParameter(name: string): boolean { return this.definition()?.parameters.find((p: any) => p.name === name)?.accepted_types.join('|') === 'string'; }
  parameterChanged(name: string, value: string): void { this.parameterValues.update(values => ({ ...values, [name]: value })); }
  applyParameter(name: string): void {
    try {
      const value = this.stringParameter(name) ? this.parameterText(name) : JSON.parse(this.parameterText(name));
      const def = this.definition();
      const parameter = def.parameters.find((p: any) => p.name === name);
      if (parameter.min_length && (typeof value !== 'string' || !value.trim())) throw new Error('Enter a non-empty name.');
      const pending = { ...this.parameterValues() }; delete pending[name];
      const node = this.selected(), raw = this.stringParameter(name) ? JSON.stringify(value) : this.parameterText(name);
      const literal = def.operation === 'constant' && (node === null || typeof node !== 'object' || Array.isArray(node) || Object.hasOwn(node, '$type'));
      const success = literal ? this.patch(this.nodePath(), '{"operation":"constant","value":' + raw + '}') : this.patch(W.fieldPath(node, this.nodePath(), name, def.operation), raw);
      if (success) this.parameterValues.set(pending);
    } catch (e) { this.fail(e); }
  }
  inputNodes(name: string, variadic: boolean): { path: string; label: string }[] {
    try {
      const node = this.selected(), path = W.fieldPath(node, this.nodePath(), name);
      const value = W.get(this.parsed().value, path);
      if (!variadic) return [{ path, label: name }];
      if (!Array.isArray(value)) return [];
      const rows = this.graph().rows, visible = new Set(rows.map(row => row.path));
      return value.slice(0, rows.length).map((_item, i) => ({ path: W.child(path, i), label: name + ' ' + (i + 1) })).filter(item => visible.has(item.path));
    } catch { return []; }
  }
  addInput(name: string, variadic: boolean): void {
    if (!this.canLeaveNode()) return;
    try {
      const path = W.fieldPath(this.selected(), this.nodePath(), name);
      if (!variadic) { this.patch(path, '0'); return; }
      const input = this.definition()?.inputs.find((i: any) => i.name === name);
      this.update(W.arrayEdit(this.draft()!.text, path, null, '0', !!input?.null_as_empty, M));
    } catch (e) { this.fail(e); }
  }
  removeInput(name: string, index: number): void {
    if (!this.canLeaveNode()) return;
    try { this.update(W.arrayEdit(this.draft()!.text, W.fieldPath(this.selected(), this.nodePath(), name), index, '', false, M)); }
    catch (e) { this.fail(e); }
  }
  addEvent(): void {
    if (!this.canLeaveNode()) return;
    const name = this.eventName().trim();
    try {
      const document = this.parsed().value;
      if (!name || !document || typeof document !== 'object' || Array.isArray(document)) throw new Error('Choose a non-empty event name on an object.');
      if (Object.hasOwn(document, name)) throw new Error('That field already exists. Choose its expression or edit it in JSON.');
      this.patch(W.child('', name), JSON.stringify(W.makeNode('sequence', catalog)));
    } catch (e) { this.fail(e); }
    const path = W.child('', name); if (this.targets().includes(path)) this.chooseTarget(path);
  }
  async open(input: HTMLInputElement): Promise<void> {
    if (!this.native) { input.click(); return; }
    await this.operation(async () => { this.capacity(); const file = await this.native!.open(); if (file) { this.add(file.name, file.text, true, file.id); this.action.emit('create'); this.show('File opened. Changes are saved only when you choose Save file.'); } });
  }
  async importFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement, file = input.files?.[0]; if (!file) return;
    await this.operation(async () => { this.capacity(); if (file.size > W.MAX_BYTES) throw new Error('JSON files are limited to 2 MiB.'); this.add(file.name, await file.text(), true); this.action.emit('create'); this.show('File imported. Download a copy after editing.'); }); input.value = '';
  }
  async openProject(input: HTMLInputElement): Promise<void> {
    if (!this.native) { input.click(); return; }
    await this.operation(async () => { const project = await this.native!.project(); if (project) { this.projectName.set(project.name); this.projectFiles.set(project.files); this.projectSearch.set(''); this.show(project.truncated ? 'Partial file list: limited to 500 JSON files, 10,000 entries and depth 12. Some folders could not be read.' : 'Choose a JSON file from the project.'); } });
  }
  browserProject(event: Event): void {
    const input = event.target as HTMLInputElement, files = input.files; if (!files?.length) return;
    const found: ProjectFile[] = [], id = ++this.projectId;
    const ignore = new Set(['.git', 'node_modules', 'bin', 'obj', 'artifacts', '.godot', '.angular', 'dist']);
    for (let i = 0; i < Math.min(files.length, 10000) && found.length < 500; i++) {
      const file = files[i], parts = file.webkitRelativePath.split('/');
      if (file.name.toLowerCase().endsWith('.json') && !parts.slice(1, -1).some(p => ignore.has(p.toLowerCase()))) found.push({ id: id + ':' + i, name: file.name, relativePath: parts.slice(1).join('/'), file });
    }
    this.projectName.set(files[0].webkitRelativePath.split('/')[0]); this.projectFiles.set(found); this.projectSearch.set('');
    this.show(found.length === 500 || files.length > 10000 ? 'Partial project list: limited to 500 JSON files and 10,000 entries.' : 'Choose a file. Your browser will download edited copies.'); input.value = '';
  }
  async openProjectFile(file: ProjectFile): Promise<void> {
    const existing = this.drafts().find(d => d.sourceKey === file.id); if (existing) { this.activate(existing.id); return; }
    await this.operation(async () => {
      this.capacity();
      if (file.file) { if (file.file.size > W.MAX_BYTES) throw new Error('JSON files are limited to 2 MiB.'); this.add(file.name, await file.file.text(), true, null, file.id); }
      else { const opened = await this.native!.projectFile(file.id); this.add(opened.name, opened.text, true, opened.id, file.id); }
      this.action.emit('create');
    });
  }
  async save(saveAs = false): Promise<void> {
    if (!this.canLeaveNode()) return;
    const draft = this.draft(); if (!draft) return;
    await this.operation(async () => {
      const name = W.fileName(draft.name); W.checkText(draft.text);
      if (this.native) {
        const result = await this.native.save({ id: draft.nativeId, name, text: draft.text, saveAs: saveAs || draft.savedName !== name });
        if (!result) return;
        this.drafts.update(all => all.map(d => d.id === draft.id ? W.saved({ ...d, name: d.name === draft.name ? result.name : d.name, sourceKey: saveAs || draft.savedName !== name ? null : d.sourceKey }, draft.text, result.name, result.id) : d));
        this.show('File saved.');
      } else {
        const url = URL.createObjectURL(new Blob([draft.text], { type: 'application/json' }));
        const link = document.createElement('a'); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
        this.show('Download requested. Keep the draft until you confirm the file was saved; unsaved-change protection stays active.');
      }
    });
  }
  requestClose(id: number): void { const draft = this.drafts().find(d => d.id === id); if (draft && (W.dirty(draft) || id === this.current() && this.pendingParameters())) this.closing.set(id); else this.close(id); }
  close(id: number): void {
    if (id === this.current()) this.parameterValues.set({});
    const draft = this.drafts().find(d => d.id === id); if (draft?.nativeId) void this.native?.release(draft.nativeId).catch(e => this.fail(e));
    this.drafts.update(all => all.filter(d => d.id !== id)); this.closing.set(null);
    if (this.current() === id) { const next = this.drafts().at(-1); if (next) this.activate(next.id); else this.current.set(null); }
  }
}
