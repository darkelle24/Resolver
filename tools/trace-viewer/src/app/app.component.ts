import { ChangeDetectionStrategy, Component, ElementRef, ViewChild, afterRenderEffect, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import M from '../../model.js';
import C, { type ComparisonRow, type DiagnosticComparisonRow } from '../../comparison.js';
import '../../examples.js';
import type { Inspection, Selection, ValueSnapshot } from './inspection.types';
import { SourcePresenter } from './source-presenter';
import W, { type TourState } from '../../workspace.js';
import { EditorComponent } from './editor.component';
import { ProfileComponent } from './profile.component';
import { profileCandidate } from './profile-model';

type ExchangeResult = { status: 'canceled' } | { status: 'expired' } | { status: 'received'; text: string };
type ExchangeState = { status: 'waiting' | 'expired' } | { status: 'received'; text: string } | { status: 'error'; message: string };
type LiveResult = { status: 'idle' | 'ended' } | { status: 'received'; version: string; text: string };
const LIVE_POLL_MS = 250;
interface InspectionExchange {
  receive(): Promise<ExchangeResult>;
  follow(): Promise<boolean>;
  latest(version: string): Promise<LiveResult>;
  stop(): Promise<void>;
}

@Component({
  selector: 'resolver-inspector',
  standalone: true,
  imports: [FormsModule, EditorComponent, ProfileComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  @ViewChild('sourceCode') private sourceCode?: ElementRef<HTMLElement>;
  @ViewChild('detailPanel') private detailPanel?: ElementRef<HTMLElement>;
  @ViewChild(EditorComponent) private editor?: EditorComponent;
  @ViewChild(ProfileComponent) private profileView?: ProfileComponent;
  @ViewChild('tourHeading') private tourHeading?: ElementRef<HTMLElement>;
  private focusedTourIndex: number | null = null;
  readonly workspaceTabs = [ { id: 'files', title: 'Project' }, { id: 'inspect', title: 'Inspect' }, { id: 'compare', title: 'Compare' }, { id: 'profile', title: 'VM profiling' }, { id: 'overview', title: 'All tools' } ];
  readonly workspaceTab = signal('files');
  readonly tour = signal<TourState | null>(null);
  readonly tourSteps = W.TOUR_STEPS;
  readonly tourStep = computed(() => this.tour() ? W.TOUR_STEPS[this.tour()!.index] : null);
  readonly examples = globalThis.ResolverExamples ?? [];
  readonly model = signal<Inspection | null>(null);
  readonly inspectionProfile = computed(() => profileCandidate(this.model()?.input));
  readonly selected = signal<Selection | null>(null);
  readonly activeTab = signal<'trace' | 'diagnostics'>('trace');
  readonly sourceTab = signal<'fragment' | 'origin'>('fragment');
  readonly formatSource = signal(true);
  readonly example = signal('0');
  readonly documentName = signal('');
  readonly search = signal('');
  readonly errorsOnly = signal(false);
  readonly rowLimit = signal(400);
  readonly notice = signal('');
  readonly noticeError = signal(false);
  readonly exchange = (window as Window & { resolverInspectionExchange?: InspectionExchange }).resolverInspectionExchange;
  readonly exchangeState = signal<ExchangeState | null>(null);
  readonly liveState = signal<'connecting' | 'following' | 'paused' | 'ended' | null>(null);
  readonly liveBusy = computed(() => this.liveState() !== null && this.liveState() !== 'ended');
  readonly exchangeBusy = computed(() => this.liveBusy() || ['waiting', 'received'].includes(this.exchangeState()?.status ?? ''));
  readonly liveCount = signal(0);
  readonly liveMessage = signal('');
  readonly before = signal<Inspection | null>(null);
  readonly beforeName = signal('');
  readonly changesOnly = signal(true);
  readonly comparisonLimit = signal(200);
  readonly diagnosticLimit = signal(50);
  readonly detailSide = signal<'before' | 'after'>('after');
  readonly expandedOutput = signal(false);
  readonly moreComparisonRows = (limit: number) => limit + 200;
  readonly moreDiagnosticRows = (limit: number) => limit + 50;
  private ticket = 0;
  private exchangeTicket = 0;
  private liveTicket = 0;
  private presenter = new SourcePresenter();

  readonly filteredRows = computed(() => M.filterRows(this.model()?.rows ?? [], this.search(), this.errorsOnly()));
  readonly visibleRows = computed(() => this.filteredRows().slice(0, this.rowLimit()));
  readonly absentRows = computed(() => M.filterRows(this.model()?.absent ?? [], this.search(), this.errorsOnly()));
  readonly detailModel = computed(() => this.detailSide() === 'before' ? this.before() : this.model());
  readonly comparison = computed(() => {
    const before = this.before(), after = this.model();
    return before && after ? C.compare(before, after) : null;
  });
  readonly comparisonRows = computed(() => (this.comparison()?.rows ?? []).filter(row => !this.changesOnly() || row.status !== 'unchanged'));
  readonly diagnosticGroups = computed(() => {
    const rows = this.comparison()?.diagnostics?.rows ?? [];
    return ([['new', 'New errors'], ['resolved', 'Resolved errors'], ['unchanged', 'Unchanged errors'], ['unknown', 'Unknown']] as const)
      .map(([status, title]) => ({ status, title, rows: rows.filter(row => row.status === status) }));
  });
  readonly sourceView = computed(() => this.presenter.present(this.detailModel(), this.selected(), this.sourceTab(), this.formatSource()));
  readonly recordedOutput = computed(() => M.preview(this.selected()?.node?.output?.value, 65536, 128, 8));
  readonly hasExecution = computed(() => !!(this.model()?.execution || this.model()?.explanation));
  readonly diagnosticsPartial = computed(() => !!this.model()?.validation?.truncated || Object.values(this.model()?.diagnosticsTruncated ?? {}).some(Boolean));
  readonly sessionError = computed(() => !!this.model()?.diagnostics.length || this.hasExecution() && !this.model()?.success);
  readonly sessionStatus = computed(() => this.sessionError() ? 'Needs attention' : this.hasExecution() ? 'Execution succeeded' : this.model()?.success ? 'Ready, not executed' : 'Ready to inspect');
  readonly sourceCount = computed(() => new Set([...(this.model()?.rows ?? []), ...(this.model()?.absent ?? []), ...(this.model()?.diagnostics ?? [])]
    .map(row => row.source?.file).filter(file => file && !file.startsWith('<'))).size);
  readonly selectionPath = computed(() => {
    const model = this.detailModel(), selected = this.selected();
    if (!model || !selected) return '';
    try { return M.logicalPath(model, selected) ?? 'Unknown location in fragment'; } catch { return 'Unknown location in fragment'; }
  });
  readonly detailEntries = computed((): [string, string][] => {
    const selected = this.selected(), model = this.detailModel();
    if (!selected || !model) return [];
    if (selected.error) return Object.entries(selected.error.json_instruction?.inputs ?? {}).slice(0, 256)
      .map(([key, value]) => [key, `${this.snapshot(value)} · ${value.type}`]);
    const node = selected.node;
    const children = new Set(selected.absent ? [] : M.traceChildren(node, model.programNodes.get(node.node_id)).map(child => child.input));
    return Object.entries(selected.absent ? node.parameters ?? {} : node.inputs ?? {}).slice(0, 256).map(([key, value]: [string, any]) => {
      if (selected.absent) return [key, this.snapshot(value)];
      if (children.has(key)) return [key, Array.isArray(value) ? `${value.length} recorded occurrences` : `${this.snapshot(value.output)}${value.output ? ` · ${value.output.type}` : ''}`];
      return [key, M.preview(value)];
    });
  });
  readonly entryCount = computed(() => {
    const item = this.selected();
    return Object.keys(item?.error ? item.error.json_instruction?.inputs ?? {} : item?.absent ? item.node?.parameters ?? {} : item?.node?.inputs ?? {}).length;
  });

  constructor() {
    try { if (localStorage.getItem(W.TOUR_KEY) !== 'done') this.tour.set({ index: 0, done: false }); }
    catch { this.tour.set({ index: 0, done: false }); }
    afterRenderEffect(() => {
      this.sourceView();
      const code = this.sourceCode?.nativeElement;
      const highlight = code?.querySelector<HTMLElement>('.highlight');
      if (code && highlight) code.scrollTop += highlight.getBoundingClientRect().top - code.getBoundingClientRect().top - 30;
    });
    afterRenderEffect(() => {
      const index = this.tour()?.index ?? null;
      if (index !== this.focusedTourIndex) { this.focusedTourIndex = index; this.tourHeading?.nativeElement.focus({ preventScroll: true }); }
    });
    if (this.examples.length) void this.chooseExample('0');
    else this.notice.set('Open a Resolver inspection export to get started.');
  }

  navigate(tab: string): void {
    if (!this.workspaceTabs.some(item => item.id === tab)) return;
    if (tab !== 'inspect') this.pauseLive();
    this.workspaceTab.set(tab);
    if (tab === 'inspect' && this.detailSide() === 'before') {
      this.detailSide.set('after'); this.selected.set(this.model()?.rows[0] ?? this.model()?.diagnostics[0] ?? this.model()?.absent[0] ?? null);
    }
  }
  tabKey(event: KeyboardEvent): void {
    const tabs = this.workspaceTabs, current = tabs.findIndex(tab => tab.id === this.workspaceTab());
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
      ['ArrowRight', 'ArrowDown'].includes(event.key) ? (current + 1) % tabs.length :
      ['ArrowLeft', 'ArrowUp'].includes(event.key) ? (current + tabs.length - 1) % tabs.length : -1;
    if (index < 0) return;
    event.preventDefault(); this.navigate(tabs[index].id); document.getElementById('workspace-' + tabs[index].id)?.focus();
  }
  workspaceShortcut(event: KeyboardEvent): void {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'p' || !this.editor?.projectName()) return;
    event.preventDefault();
    this.navigate('files');
    this.editor.focusProjectSearch();
  }
  openWorkingFile(input: HTMLInputElement): void { this.navigate('files'); void this.editor?.open(input); }
  openProject(input: HTMLInputElement): void { this.navigate('files'); void this.editor?.openProject(input); }
  createDocument(): void { this.navigate('files'); this.editor?.showCreate(); }
  openProfile(document: unknown, name: string): void { this.navigate('profile'); this.profileView?.open(document, name); }
  openProfileSource(relativePath: string): void {
    const editor = this.editor;
    const file = editor?.projectFiles().find(item => item.relativePath === relativePath);
    if (!editor || !file || editor.busy()) return;
    this.navigate('files');
    void editor.selectProjectFile(file);
  }
  tourAction(action: string): void { this.tour.update(state => W.tourAction(state, action)); }
  startTour(): void { this.tour.set({ index: 0, done: false }); this.navigate('overview'); }
  nextTour(): void {
    const next = W.tourNext(this.tour());
    if (!next) { this.dismissTour(); return; }
    this.tour.set(next); this.navigate(W.TOUR_STEPS[next.index].tab);
  }
  dismissTour(): void {
    this.tour.set(null);
    document.getElementById('tour-button')?.focus();
    try { localStorage.setItem(W.TOUR_KEY, 'done'); } catch { this.notice.set('The tour is closed. This browser could not remember your preference.'); }
  }
  editFragment(): void { this.navigate('files'); this.editor?.openFragment(this.detailModel()?.sourceJson ?? null); }

  status(value?: string): string {
    const states: Record<string, string> = { completed: 'Computed', failed: 'Failed', aborted: 'Interrupted', running: 'Running',
      not_visited: 'Not visited', not_recorded: 'Not recorded', not_executed: 'Not executed' };
    return states[value ?? ''] ?? value ?? '—';
  }
  snapshot(value?: ValueSnapshot | null): string { return value ? M.preview(value.value) : '—'; }
  rowIcon(row: Selection): string { return ({ multiply: '×', add: '+', read_variable: '$', constant: '#' } as Record<string, string>)[row.operation ?? ''] ?? '{ }'; }
  rowValue(row: Selection): string { return row.absent ? '—' : row.node?.error ? 'error' : this.snapshot(row.node?.output); }
  rowFailed(row: Selection): boolean { return row.status === 'failed' || row.status === 'aborted'; }
  choose(row: Selection): void { this.expandedOutput.set(false); this.detailSide.set('after'); this.selected.set(row); this.tourAction('expression'); }
  chooseDiagnostic(row: Selection): void { this.sourceTab.set('fragment'); this.choose(row); }
  pinBefore(): void {
    const model = this.model();
    if (!model) return;
    try {
      // Detach the baseline from subsequent original-source attachments.
      const before = M.snapshotInspection(model);
      this.clearComparison(); this.before.set(before); this.beforeName.set(this.documentName());
      this.tourAction('baseline');
    } catch (error) { this.fail(error); }
  }
  clearComparison(): void {
    this.expandedOutput.set(false);
    this.detailSide.set('after'); this.before.set(null); this.beforeName.set('');
    const model = this.model();
    this.selected.set(model?.rows[0] ?? model?.diagnostics[0] ?? model?.absent[0] ?? null);
    this.comparisonLimit.set(200); this.diagnosticLimit.set(50);
  }
  chooseComparison(row: ComparisonRow, side: 'before' | 'after'): void {
    const selected = row[side];
    if (!selected) return;
    this.expandedOutput.set(false); this.detailSide.set(side); this.selected.set(selected);
  }
  comparisonStatus(value: ComparisonRow['status']): string {
    return ({ unchanged: 'Unchanged', changed: 'Changed', before_only: 'Only in Before', after_only: 'Only in After', unknown: 'Unknown' })[value];
  }
  chooseDiagnosticComparison(row: DiagnosticComparisonRow, side: 'before' | 'after'): void {
    const selected = row[side];
    if (!selected) return;
    this.expandedOutput.set(false); this.detailSide.set(side); this.selected.set(selected); this.sourceTab.set('fragment');
    this.detailPanel?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.detailPanel?.nativeElement.focus({ preventScroll: true });
  }
  filterChanged(): void { this.rowLimit.set(400); }
  more(): void { this.rowLimit.update(limit => limit + 400); }
  showOriginal(): void { this.sourceTab.set('origin'); }

  async chooseExample(value: string): Promise<void> {
    if (value === '') return;
    const example = this.examples[Number(value)];
    if (!example) return;
    this.pauseLive();
    const ticket = ++this.ticket;
    try { if (await this.load(example.document, example.label, ticket)) this.example.set(value); }
    catch (error) { if (ticket === this.ticket) this.fail(error); }
  }

  async importFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement, file = input.files?.[0];
    if (!file) return;
    this.pauseLive();
    const ticket = ++this.ticket;
    try {
      if (file.size > M.MAX_BYTES) throw new Error('The export exceeds the 32 MiB import limit.');
      await this.openInspectionText(await file.text(), file.name, ticket);
    } catch (error) { if (ticket === this.ticket) this.fail(error); }
    finally { input.value = ''; }
  }

  async receiveInspection(): Promise<void> {
    if (!this.exchange || this.exchangeBusy()) return;
    const ticket = ++this.exchangeTicket;
    this.exchangeState.set({ status: 'waiting' });
    try {
      const result = await this.exchange.receive();
      if (ticket === this.exchangeTicket) this.exchangeState.set(result.status === 'canceled' ? null : result);
    } catch (error) {
      if (ticket === this.exchangeTicket) {
        this.exchangeState.set({ status: 'error', message: error instanceof Error ? error.message : 'The exchange could not be opened.' });
      }
    }
  }

  async followGame(): Promise<void> {
    const exchange = this.exchange;
    if (!exchange || this.exchangeBusy()) return;
    const session = ++this.liveTicket;
    this.exchangeState.set(null);
    this.liveCount.set(0);
    this.liveMessage.set('');
    this.liveState.set('connecting');
    try {
      const connected = await exchange.follow();
      if (session !== this.liveTicket) return;
      if (!connected) { this.liveState.set(null); return; }
      this.navigate('inspect');
      this.liveState.set('following');
      await this.followCaptures(exchange, session);
    } catch (error) {
      if (session !== this.liveTicket) return;
      this.liveState.set('ended');
      this.liveMessage.set(error instanceof Error ? error.message : 'The live inspection session could not be read.');
    }
  }

  private async followCaptures(exchange: InspectionExchange, session: number): Promise<void> {
    let version = '';
    let displayed = this.model();
    while (session === this.liveTicket) {
      if (this.liveState() === 'following') {
        if (displayed !== this.model()) { displayed = this.model(); version = ''; }
        const capture = await exchange.latest(version);
        if (session !== this.liveTicket) return;
        if (capture.status === 'ended') { this.liveState.set('ended'); return; }
        if (capture.status === 'received' && this.liveState() === 'following') {
          const ticket = ++this.ticket;
          try {
            if (await this.load(JSON.parse(capture.text), 'Live game inspection', ticket, true)) {
              displayed = this.model();
              version = capture.version;
              this.example.set('');
              this.liveCount.update(count => count + 1);
              this.liveMessage.set('');
            }
          } catch (error) {
            if (session === this.liveTicket && ticket === this.ticket && this.liveState() === 'following') {
              version = capture.version;
              this.liveMessage.set(error instanceof Error ? error.message : 'This live capture could not be opened.');
            }
          }
        }
      }
      await new Promise<void>(resolve => setTimeout(resolve, LIVE_POLL_MS));
    }
  }

  pauseLive(): void {
    if (this.liveState() === 'following') {
      this.liveState.set('paused');
      this.ticket++;
    }
  }

  resumeLive(): void {
    if (this.liveState() !== 'paused') return;
    this.navigate('inspect');
    this.liveState.set('following');
  }

  async stopLive(): Promise<void> {
    const busy = this.liveBusy();
    const session = ++this.liveTicket;
    this.pauseLive();
    this.liveState.set(null);
    if (!this.exchange || !busy) return;
    try { await this.exchange.stop(); }
    catch (error) { if (session === this.liveTicket) this.fail(error); }
  }

  async dismissExchange(): Promise<void> {
    const waiting = this.exchangeState()?.status === 'waiting';
    const ticket = ++this.exchangeTicket;
    this.exchangeState.set(null);
    if (!waiting || !this.exchange) return;
    try { await this.exchange.stop(); }
    catch (error) { if (ticket === this.exchangeTicket) this.fail(error); }
  }

  async openReceivedInspection(): Promise<void> {
    const capture = this.exchangeState();
    if (capture?.status !== 'received') return;
    this.exchangeState.set(null);
    const ticket = ++this.ticket;
    try { await this.openInspectionText(capture.text, 'Game inspection', ticket); }
    catch (error) { if (ticket === this.ticket) this.fail(error); }
  }

  async openProjectInspection(file: { text: string; name: string }): Promise<void> {
    this.pauseLive();
    const ticket = ++this.ticket;
    try { await this.openInspectionText(file.text, file.name, ticket); }
    catch (error) { if (ticket === this.ticket) this.fail(error); }
  }

  private async openInspectionText(text: string, name: string, ticket: number): Promise<void> {
    if (ticket !== this.ticket) return;
    if (await this.load(JSON.parse(text), name, ticket)) {
      this.example.set('');
      if (this.workspaceTab() !== 'compare') this.navigate('inspect');
    }
  }

  async attachFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement, file = input.files?.[0];
    const model = this.detailModel(), target = this.sourceView().attachTarget;
    if (!file || !model || !target) return;
    this.pauseLive();
    try {
      if (file.size > 16 * 1024 * 1024) throw new Error('The source file exceeds 16 MiB.');
      const content = await file.text();
      if (this.detailModel() !== model) return;
      M.attachSource(model, target, content);
      this.presenter.clear();
      const updated = { ...model, sources: new Map(model.sources) };
      if (this.detailSide() === 'before') this.before.set(updated);
      else this.model.set(updated);
    } catch (error) { this.fail(error); }
    finally { input.value = ''; }
  }

  download(): void {
    const model = this.model();
    if (!model) return;
    try {
      const url = URL.createObjectURL(new Blob([M.serializeDocument(model)], { type: 'application/json' }));
      const link = document.createElement('a'); link.href = url; link.download = 'resolver-inspection.json'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) { this.fail(error); }
  }

  private async load(input: unknown, name: string, ticket: number, live = false): Promise<boolean> {
    const next = M.normalize(input);
    let hashWarning = '';
    if (next.sourceJson !== null && next.sourceHash) {
      if (globalThis.crypto?.subtle) {
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(next.sourceJson));
        const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
        if (hash !== next.sourceHash.toLowerCase()) throw new Error('The source text does not match its hash. This export may have been changed or mixed with another script.');
      } else hashWarning = 'This browser cannot verify the source-text hash in the current context.';
    }
    if (ticket !== this.ticket || live && this.liveState() !== 'following') return false;
    const current = this.model(), currentSelection = this.selected();
    const keepContext = live && !!current?.sourceHash && current.sourceHash === next.sourceHash && current.script === next.script &&
      current.sourceFile === next.sourceFile && current.rootPath === next.rootPath;
    const sameSelection = keepContext && currentSelection ? next.rows.find(row =>
      row.id === currentSelection.id && row.path === currentSelection.path && row.operation === currentSelection.operation) : undefined;
    const selected = sameSelection ?? next.rows[0] ?? next.diagnostics[0] ?? next.absent[0] ?? null;
    // Prepare source presentation before replacing the usable inspection.
    this.presenter.clear(); this.presenter.present(next, selected, 'fragment', this.formatSource());
    const warnings = [hashWarning];
    if (next.explanation?.truncated) warnings.push('Partial trace: a missing expression may still have been executed.');
    if (next.displayTruncated) warnings.push('The view is limited to 20,000 expressions and a depth of 128.');
    if (next.opaqueProjectInputs) warnings.push('Project-node inputs remain opaque in a standalone trace. Open a complete inspection to explore their expressions.');
    if (next.validation?.truncated || Object.values(next.diagnosticsTruncated).some(Boolean)) warnings.push('The diagnostic list is partial. More errors may be present.');
    this.expandedOutput.set(false); this.detailSide.set('after'); this.comparisonLimit.set(200);
    this.diagnosticLimit.set(50);
    this.model.set(next); this.selected.set(selected); this.documentName.set(name);
    if (!keepContext) {
      this.search.set(''); this.errorsOnly.set(false); this.rowLimit.set(400);
      this.activeTab.set(!next.rows.length && next.diagnostics.length ? 'diagnostics' : 'trace');
      this.sourceTab.set('fragment');
    }
    this.noticeError.set(false); this.notice.set(warnings.filter(Boolean).join(' '));
    return true;
  }
  private fail(error: unknown): void {
    this.notice.set(error instanceof Error ? error.message : 'This export could not be opened.');
    this.noticeError.set(true);
  }
}
