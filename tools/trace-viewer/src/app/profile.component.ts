import { ChangeDetectionStrategy, Component, ElementRef, computed, input, output, signal, viewChild } from '@angular/core';
import example from './profile-example.json';
import { PROFILE_MAX_BYTES, profileProjectPath, profileTree, readProfile, type ProfileMetric, type VmProfile } from './profile-model';

const previewCount = 10;

@Component({
  selector: 'resolver-profile',
  standalone: true,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {
  readonly projectFiles = input<readonly { relativePath: string }[]>([]);
  readonly projectRoot = input('');
  readonly showSource = output<string>();
  private readonly picker = viewChild.required<ElementRef<HTMLInputElement>>('picker');
  private readonly paths = computed(() => new Set(this.projectFiles().map(file => file.relativePath)));
  private importTicket = 0;
  private readonly example = readProfile(example);
  readonly report = signal(this.example);
  readonly reportName = signal('Engine sample');
  readonly notice = signal('');
  readonly filter = signal('');
  readonly expanded = signal(false);
  readonly metric = signal<ProfileMetric>('instructions');
  readonly selectedId = signal<number | null>(this.mostExpensive(this.example));
  readonly stage = signal(0);
  readonly number = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
  readonly metrics: readonly { key: ProfileMetric; label: string; unit: string }[] = [
    { key: 'instructions', label: 'Instructions', unit: 'instructions' },
    { key: 'allocation_units', label: 'Allocation', unit: 'VM units' },
    { key: 'entries', label: 'Entries', unit: 'entries' }
  ];

  readonly stages = [
    { title: 'Enable', files: [
      { path: 'src/central/runtime/VmContracts.cs', detail: 'Per-call options and the execution result contract.' },
      { path: 'src/godot/VmExecutionOptionsObject.cs', detail: 'Profile options exposed to GDScript.' }
    ] },
    { title: 'Measure', files: [
      { path: 'src/central/runtime/VM.cs', detail: 'Instruction dispatch and VM allocation charges.' },
      { path: 'src/central/runtime/Program.cs', detail: 'Bytecode-to-expression mapping.' },
      { path: 'src/central/compiler/VmJsonCompiler.cs', detail: 'Associates emitted instructions with their source nodes.' }
    ] },
    { title: 'Export', files: [
      { path: 'src/central/diagnostics/VmExecutionProfile.cs', detail: 'Aggregates counters and defines the versioned report.' },
      { path: 'src/godot/VmExecutionResultObject.cs', detail: 'Dedicated profile JSON export for Godot projects.' },
      { path: 'docs/RUNTIME.md', detail: 'Activation, export and counter semantics.' }
    ] },
    { title: 'Explore and test', files: [
      { path: 'tools/trace-viewer/src/app/profile.component.ts', detail: 'Local import, ranking and expression provenance in Resolver Atelier.' },
      { path: 'tests/ProfileTests.cs', detail: 'Core scenarios, sample export and overhead measurements.' },
      { path: 'tests/godot/smoke.gd', detail: 'Checks profiling and JSON export from GDScript.' },
      { path: 'openspec/changes/archive/2026-11-29-f04-profilage-vm/tasks.md', detail: 'Implementation tasks and acceptance checks.' }
    ] }
  ];

  readonly selected = computed(() => this.report().nodes.find(node => node.node_id === this.selectedId()));
  readonly parent = computed(() => this.report().nodes.find(node => node.node_id === this.selected()?.parent_node_id));
  readonly tree = computed(() => profileTree(this.report().nodes));
  readonly visibleIds = computed(() => {
    const terms = this.filter().trim().toLowerCase().split(/\s+/u);
    return new Set(this.report().nodes.filter(node => {
      const searchable = `${node.operation} ${node.path} ${node.source.file} ${node.source.path} #${node.node_id}`.toLowerCase();
      return terms.every(term => searchable.includes(term));
    }).map(node => node.node_id));
  });
  readonly visibleTree = computed(() => this.tree().filter(({ node }) => this.visibleIds().has(node.node_id)));
  readonly ranked = computed(() => {
    const metric = this.metric();
    return this.report().nodes.filter(node => this.visibleIds().has(node.node_id))
      .sort((left, right) => right[metric] - left[metric] || left.node_id - right.node_id);
  });
  readonly visibleRanking = computed(() => this.expanded() ? this.ranked() : this.ranked().slice(0, previewCount));
  readonly canExpand = computed(() => this.ranked().length > previewCount);
  readonly maxCost = computed(() => this.ranked()[0]?.[this.metric()] ?? 0);
  readonly metricUnit = computed(() => this.metrics.find(item => item.key === this.metric())!.unit);
  readonly coverage = computed(() => {
    const report = this.report(), messages: string[] = [];
    if (report.error_code !== null) messages.push(`Execution stopped with ${report.error_code}.`);
    if (report.identity_truncated) messages.push('Some report identity fields were shortened. The fingerprints still identify the original script.');
    if (report.truncated) messages.push(`${this.number.format(report.omitted_instructions)} instructions and ${this.number.format(report.omitted_allocation_units)} VM units are included only in the totals. ${report.detail_limited_by_size ? 'The node metadata size limit was reached.' : 'The node count limit was reached.'}`);
    if (report.unattributed_instructions || report.unattributed_allocation_units) messages.push(`${this.number.format(report.unattributed_instructions)} instructions and ${this.number.format(report.unattributed_allocation_units)} VM units have no source node.`);
    return messages.join(' ');
  });

  openPicker(): void { this.picker().nativeElement.click(); }

  async importFile(event: Event): Promise<void> {
    const element = event.target as HTMLInputElement;
    const file = element.files?.[0];
    element.value = '';
    if (!file) return;
    const ticket = ++this.importTicket;
    try {
      if (file.size > PROFILE_MAX_BYTES) throw new Error('The VM profile import is limited to 8 MiB.');
      const text = await file.text();
      if (ticket !== this.importTicket) return;
      const contents: unknown = JSON.parse(text);
      this.open(contents, file.name);
    } catch (error) {
      if (ticket === this.importTicket) this.notice.set(error instanceof SyntaxError ? 'This file is not valid JSON.' : 'The file could not be opened. ' + (error instanceof Error ? error.message : ''));
    }
  }

  open(input: unknown, name: string): void {
    this.importTicket++;
    try { this.setReport(readProfile(input), name); }
    catch (error) { this.notice.set(error instanceof Error ? error.message : 'This VM profile could not be opened.'); }
  }

  openExample(): void {
    this.importTicket++;
    this.setReport(this.example, 'Engine sample');
  }

  private setReport(report: VmProfile, name: string): void {
    this.report.set(report);
    this.reportName.set(name);
    this.notice.set('');
    this.filter.set('');
    this.expanded.set(false);
    this.metric.set('instructions');
    this.selectedId.set(this.mostExpensive(report));
  }

  private mostExpensive(report: VmProfile): number | null {
    return report.nodes.reduce<{ id: number | null; instructions: number }>((best, node) =>
      node.instructions > best.instructions ? { id: node.node_id, instructions: node.instructions } : best,
      { id: null, instructions: -1 }).id;
  }

  setFilter(event: Event): void {
    this.filter.set((event.target as HTMLInputElement).value);
    this.expanded.set(false);
  }

  projectPath(source: string): string | null {
    return profileProjectPath(source, this.projectRoot(), this.paths());
  }

  budgetPercent(used: number, limit: number): string {
    const percent = used / limit * 100;
    return percent > 0 && percent < .1 ? '< 0.1%' : `${this.number.format(percent)}%`;
  }

  bar(value: number, max: number): number { return max ? Math.min(value / max * 100, 100) : 0; }
}
