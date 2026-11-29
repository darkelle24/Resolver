import { ChangeDetectionStrategy, Component, EventEmitter, HostListener, Output, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import W, { type Draft } from '../../workspace.js';
import catalog from '../../../../docs/node_catalog.json';
import M from '../../model.js';
import { profileCandidate } from './profile-model';

interface NativeFile { id: string; name: string; text: string; }
interface ProjectFile { id: string; name: string; relativePath: string; file?: File; }
interface Preview { file: ProjectFile; text: string | null; json: boolean; }
interface DocumentView {
  editing: boolean;
  mode: 'nodes' | 'json';
  target: string;
  nodePath: string;
  replacement: string;
  parameters: Record<string, string>;
}
interface FileBridge {
  open(): Promise<NativeFile | null>;
  project(): Promise<{ name: string; root?: string; files: ProjectFile[]; truncated: boolean } | null>;
  previewProjectFile(id: string): Promise<string | null>;
  projectFile(id: string): Promise<NativeFile>;
  save(request: { id: string | null; name: string; text: string; saveAs: boolean }): Promise<{ id: string; name: string } | null>;
  release(id: string): Promise<void>;
}
declare global { interface Window { resolverFiles?: FileBridge; } }

@Component({ selector: 'resolver-editor', standalone: true, imports: [FormsModule], templateUrl: './editor.component.html', changeDetection: ChangeDetectionStrategy.OnPush })
export class EditorComponent {
  @Output() readonly action = new EventEmitter<string>();
  @Output() readonly inspect = new EventEmitter<{ text: string; name: string }>();
  @Output() readonly profile = new EventEmitter<{ document: unknown; name: string }>();
  readonly catalog = catalog;
  readonly native = window.resolverFiles;
  readonly drafts = signal<Draft[]>([]);
  readonly current = signal<number | null>(null);
  readonly preview = signal<Preview | null>(null);
  readonly editing = signal(false);
  readonly showDocument = signal(false);
  readonly explorerCollapsed = signal(false);
  readonly creating = signal(false);
  readonly mode = signal<'nodes' | 'json'>('nodes');
  readonly template = signal('event');
  readonly newName = signal('event.json');
  readonly projectName = signal('');
  readonly projectRoot = signal('');
  readonly projectFiles = signal<ProjectFile[]>([]);
  readonly projectSearch = signal('');
  readonly projectLimit = signal(100);
  readonly projectTruncated = signal(false);
  readonly moreFiles = (limit: number) => limit + 100;
  readonly toggleExplorer = (collapsed: boolean) => !collapsed;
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
  readonly selectedFileId = computed(() => this.preview()?.file.id ?? this.draft()?.sourceKey);
  readonly documentText = computed(() => this.preview() ? this.preview()!.text : this.draft()?.text ?? null);
  readonly jsonDocument = computed(() => this.preview()?.json ?? !!this.draft());
  readonly parsed = computed(() => this.jsonDocument() ? W.parse(this.documentText() ?? '') : { value: undefined, error: '' });
  readonly profileDocument = computed(() => profileCandidate(this.parsed().value));
  readonly inspectionDocument = computed(() => {
    const doc = this.parsed().value;
    if (!doc || typeof doc !== 'object' || Array.isArray(doc)) return false;
    if (doc.kind === 'resolver_inspection' || 'tree' in doc && 'source_hash' in doc) return true;
    const program = Array.isArray(doc.nodes) && Array.isArray(doc.instructions);
    const execution = !!doc.explanation || 'success' in doc && ('value' in doc || 'error' in doc);
    return 'format_version' in doc && (Array.isArray(doc.diagnostics) || program || execution);
  });
  private readonly sourceLocations = computed(() => {
    try { return M.locatedSource(this.documentText() ?? '').locations; } catch { return null; }
  });
  readonly selectedSource = computed(() => {
    const raw = this.documentText();
    if (raw === null) return '';
    const location = this.sourceLocations()?.get(this.nodePath());
    return location ? raw.slice(location.start, location.end) : '';
  });
  readonly targetDiscovery = computed(() => !this.jsonDocument() || this.parsed().error ? { paths: [], truncated: false } : W.discoverTargets(this.parsed().value, catalog));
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
  readonly filteredFiles = computed(() => {
    const query = this.projectSearch().trim().toLowerCase().replaceAll('\\', '/');
    return this.projectFiles().filter(file => file.relativePath.toLowerCase().includes(query));
  });
  readonly closingName = computed(() => this.drafts().find(d => d.id === this.closing())?.name ?? '');
  readonly isObject = computed(() => this.parsed().value !== null && typeof this.parsed().value === 'object' && !Array.isArray(this.parsed().value));
  private nextId = 0;
  private projectId = 0;
  private readonly views = new Map<number, DocumentView>();

  @HostListener('window:beforeunload', ['$event']) protectDrafts(event: BeforeUnloadEvent): void {
    if (this.drafts().some(W.dirty) || this.pendingParameters() || [...this.views.values()].some(view => Object.keys(view.parameters).length)) {
      event.preventDefault(); event.returnValue = 'Unsaved files';
    }
  }
  @HostListener('keydown', ['$event']) shortcuts(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's' && this.editing()) {
      event.preventDefault(); if (!this.busy()) void this.save();
    }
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
  private add(name: string, text: string, saved = false, nativeId: string | null = null, project?: ProjectFile): void {
    if (!this.canLeaveNode()) throw new Error('Apply or discard the pending parameter changes first.');
    const existing = this.drafts().find(d => nativeId && d.nativeId === nativeId || project && d.sourceKey === project.id);
    if (existing) {
      if (project) this.drafts.update(all => all.map(d => d.id === existing.id ? { ...d, sourceKey: project.id, relativePath: project.relativePath } : d));
      this.activate(existing.id);
      return;
    }
    this.capacity();
    const draft = W.createDraft(++this.nextId, name, text, saved, nativeId, project?.id);
    if (project) draft.relativePath = project.relativePath;
    this.drafts.update(drafts => [...drafts, draft]); this.activate(draft.id);
    this.editing.set(!saved);
  }
  create(): void {
    if (this.busy()) return;
    try {
      this.add(this.newName(), W.template(this.template()));
      this.creating.set(false);
      this.action.emit('create');
      this.show('');
    }
    catch (e) { this.fail(e); }
  }
  openFragment(text: string | null): void {
    if (this.busy()) return;
    if (text === null) { this.show('This inspection does not include editable source text.', true); return; }
    try { this.add('event-copy.json', text); this.show('Editing a copy. The recorded inspection stays unchanged.'); }
    catch (e) { this.fail(e); }
  }
  activate(id: number): void {
    if (this.current() === id) { this.showDocument.set(true); return; }
    this.rememberView();
    this.preview.set(null);
    this.current.set(id);
    const view = this.views.get(id);
    this.views.delete(id);
    this.restoreView(view);
    this.show('');
  }
  private rememberView(): void {
    const id = this.current();
    if (id !== null) this.views.set(id, {
      editing: this.editing(), mode: this.mode(), target: this.target(), nodePath: this.nodePath(),
      replacement: this.replacement(), parameters: this.parameterValues()
    });
  }
  private restoreView(view?: DocumentView): void {
    this.closing.set(null);
    this.showDocument.set(true);
    this.editing.set(view?.editing ?? false);
    this.parameterValues.set(view?.parameters ?? {});
    this.target.set(view?.target ?? '');
    const first = this.targets()[0] ?? '';
    this.target.set(view?.target ?? first);
    this.nodePath.set(view?.nodePath ?? first);
    this.replacement.set(view?.replacement ?? this.definition()?.operation ?? 'add');
    this.mode.set(view?.mode ?? (this.targets().length ? 'nodes' : 'json'));
  }
  isDirty(draft: Draft): boolean {
    return W.dirty(draft) || (draft.id === this.current() ? this.pendingParameters() : Object.keys(this.views.get(draft.id)?.parameters ?? {}).length > 0);
  }
  showCreate(): void {
    this.creating.set(true);
    setTimeout(() => document.getElementById('new-filename')?.focus());
  }
  focusProjectSearch(): void {
    this.explorerCollapsed.set(false);
    this.showDocument.set(false);
    setTimeout(() => document.getElementById('project-search')?.focus());
  }
  returnToDocument(): void { this.showDocument.set(true); this.focusDocumentOnSmallScreen(); }
  searchChanged(value: string): void {
    this.projectSearch.set(value);
    this.projectLimit.set(100);
  }
  async searchKey(event: KeyboardEvent): Promise<void> {
    const first = this.filteredFiles()[0];
    if (!first || this.busy()) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      await this.selectProjectFile(first);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      document.querySelector<HTMLButtonElement>('.project-file')?.focus();
    }
  }
  projectListKey(event: KeyboardEvent): void {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const item = event.target as HTMLElement;
    if (!item.classList.contains('project-file')) return;
    event.preventDefault();
    const sibling = event.key === 'ArrowDown' ? item.nextElementSibling : item.previousElementSibling;
    if (sibling instanceof HTMLButtonElement) sibling.focus();
    else if (event.key === 'ArrowUp') document.getElementById('project-search')?.focus();
  }
  private focusDocumentOnSmallScreen(): void {
    if (typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 800px)').matches) {
      setTimeout(() => document.getElementById('active-document')?.focus());
    }
  }
  async editDocument(): Promise<void> {
    const preview = this.preview();
    if (preview) {
      if (!preview.json || preview.text === null) return;
      const count = this.drafts().length, target = this.target(), node = this.nodePath(), mode = this.mode();
      await this.openProjectFile(preview.file);
      if (this.preview()) return;
      if (this.drafts().length > count && this.targets().includes(target)) {
        this.chooseTarget(target);
        if (this.nodeVisible(node)) this.selectNode(node);
        this.changeMode(mode);
      }
    }
    this.editing.set(true);
  }
  inspectDocument(): void {
    const text = this.documentText();
    if (text !== null && this.inspectionDocument()) this.inspect.emit({ text, name: this.preview()?.file.relativePath ?? this.draft()?.relativePath ?? this.draft()!.name });
  }
  openProfileDocument(): void {
    const document = this.profileDocument();
    if (document) this.profile.emit({ document, name: this.preview()?.file.relativePath ?? this.draft()?.relativePath ?? this.draft()!.name });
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
    await this.operation(async () => { this.capacity(); const file = await this.native!.open(); if (file) { this.add(file.name, file.text, true, file.id); this.action.emit('create'); this.show(''); this.focusDocumentOnSmallScreen(); } });
  }
  async importFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement, file = input.files?.[0]; if (!file) return;
    try {
      await this.operation(async () => { this.capacity(); if (file.size > W.MAX_BYTES) throw new Error('JSON files are limited to 2 MiB.'); this.add(file.name, await file.text(), true); this.action.emit('create'); this.show(''); this.focusDocumentOnSmallScreen(); });
    } finally { input.value = ''; }
  }
  async openProject(input: HTMLInputElement): Promise<void> {
    if (!this.native) { input.click(); return; }
    await this.operation(async () => {
      const project = await this.native!.project();
      if (project) this.setProject(project.name, project.files, project.truncated, project.root);
    });
  }
  browserProject(event: Event): void {
    const input = event.target as HTMLInputElement, files = input.files; if (!files?.length) return;
    const found: ProjectFile[] = [], id = ++this.projectId;
    let truncated = files.length > W.MAX_PROJECT_ENTRIES;
    for (let i = 0; i < Math.min(files.length, W.MAX_PROJECT_ENTRIES); i++) {
      const file = files[i], parts = file.webkitRelativePath.split('/');
      if (parts.slice(1, -1).some(W.projectDirectoryIgnored)) continue;
      if (parts.length - 2 > W.MAX_PROJECT_DEPTH || found.length >= W.MAX_PROJECT_FILES) { truncated = true; continue; }
      found.push({ id: id + ':' + i, name: file.name, relativePath: parts.slice(1).join('/'), file });
    }
    this.setProject(files[0].webkitRelativePath.split('/')[0], found, truncated); input.value = '';
  }
  private setProject(name: string, files: ProjectFile[], truncated: boolean, root = ''): void {
    this.projectName.set(name);
    this.projectRoot.set(root);
    this.projectFiles.set(files.sort((first, second) => first.relativePath.localeCompare(second.relativePath, undefined, { numeric: true })));
    this.projectTruncated.set(truncated);
    if (!files.some(file => file.id === this.preview()?.file.id)) this.preview.set(null);
    this.searchChanged('');
    this.show('');
    this.focusProjectSearch();
  }
  async selectProjectFile(file: ProjectFile): Promise<void> {
    if (this.busy()) return;
    const existing = this.drafts().find(draft => draft.sourceKey === file.id);
    if (existing) {
      this.activate(existing.id);
      this.show('');
      this.focusDocumentOnSmallScreen();
      return;
    }
    await this.operation(async () => {
      if (file.file && file.file.size > W.MAX_BYTES) throw new Error('File previews are limited to 2 MiB.');
      const text = file.file ? W.previewText(await file.file.arrayBuffer()) : await this.native!.previewProjectFile(file.id);
      this.rememberView();
      this.current.set(null);
      this.preview.set({ file, text, json: text !== null && file.name.toLowerCase().endsWith('.json') });
      this.restoreView();
      this.show('');
      this.focusDocumentOnSmallScreen();
    });
  }
  async openProjectFile(file: ProjectFile): Promise<void> {
    const existing = this.drafts().find(d => d.sourceKey === file.id); if (existing) { this.activate(existing.id); return; }
    await this.operation(async () => {
      this.capacity();
      if (file.file) {
        if (file.file.size > W.MAX_BYTES) throw new Error('JSON files are limited to 2 MiB.');
        const preview = this.preview();
        const text = preview?.file.id === file.id ? preview.text : await file.file.text();
        if (text === null) throw new Error('Choose a UTF-8 JSON file.');
        this.add(file.name, text, true, null, file);
      }
      else { const opened = await this.native!.projectFile(file.id); this.add(opened.name, opened.text, true, opened.id, file); }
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
        const detached = saveAs || draft.savedName !== name;
        this.drafts.update(all => all.map(d => d.id === draft.id ? W.saved({
          ...d, name: d.name === draft.name ? result.name : d.name,
          sourceKey: detached ? null : d.sourceKey, relativePath: detached ? undefined : d.relativePath
        }, draft.text, result.name, result.id) : d));
        this.show('File saved.');
      } else {
        const url = URL.createObjectURL(new Blob([draft.text], { type: 'application/json' }));
        const link = document.createElement('a'); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
        this.show('Download requested. Keep the draft until you confirm the file was saved; unsaved-change protection stays active.');
      }
    });
  }
  requestClose(id: number): void { const draft = this.drafts().find(d => d.id === id); if (draft && this.isDirty(draft)) this.closing.set(id); else this.close(id); }
  close(id: number): void {
    if (id === this.current()) this.parameterValues.set({});
    const draft = this.drafts().find(d => d.id === id); if (draft?.nativeId) void this.native?.release(draft.nativeId).catch(e => this.fail(e));
    this.drafts.update(all => all.filter(d => d.id !== id)); this.closing.set(null);
    if (this.current() === id) {
      this.current.set(null);
      const next = this.drafts().at(-1);
      if (next) this.activate(next.id); else this.showDocument.set(false);
    }
    this.views.delete(id);
  }
}
