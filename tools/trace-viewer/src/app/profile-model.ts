export const PROFILE_MAX_BYTES = 8 * 1024 * 1024;
const PROFILE_FORMAT = 'resolver.vm-profile';

export type ProfileMetric = 'instructions' | 'allocation_units' | 'entries';

export interface ProfileNode {
  node_id: number;
  parent_node_id: number | null;
  parent_input: string | null;
  operation: string;
  path: string;
  source: { file: string; path: string; line: number; byte_column: number };
  entries: number;
  instructions: number;
  allocation_units: number;
}

export interface VmProfile {
  format: typeof PROFILE_FORMAT;
  format_version: 1;
  script: string;
  invocation_id: string;
  source_file: string;
  source_hash: string;
  root_path: string;
  metadata_hash: string;
  registry_hash: string;
  max_instructions: number;
  max_allocation_units: number;
  max_nodes: number;
  instructions: number;
  allocation_units: number;
  omitted_instructions: number;
  omitted_allocation_units: number;
  unattributed_instructions: number;
  unattributed_allocation_units: number;
  partial: boolean;
  truncated: boolean;
  identity_truncated?: boolean;
  detail_limited_by_size?: boolean;
  error_code: string | null;
  nodes: ProfileNode[];
}

function record(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined;
}

export function profileCandidate(value: unknown): Record<string, unknown> | undefined {
  const input = record(value);
  const execution = input?.kind === 'resolver_inspection' ? record(input.execution) : input;
  if (execution?.format === PROFILE_FORMAT) return execution;
  const embedded = record(execution?.profile);
  return embedded?.format === PROFILE_FORMAT ? embedded : undefined;
}

function count(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

export function readProfile(value: unknown): VmProfile {
  const input = profileCandidate(value);
  if (!input) throw new Error('Choose a Resolver VM profile or an export that contains one.');
  if (input.format_version !== 1) throw new Error('This VM profile version is unsupported.');
  const strings = ['script', 'source_file', 'invocation_id', 'source_hash', 'root_path', 'metadata_hash', 'registry_hash'];
  const totals = ['max_instructions', 'max_allocation_units', 'instructions', 'allocation_units',
    'omitted_instructions', 'omitted_allocation_units', 'unattributed_instructions', 'unattributed_allocation_units'];
  if (strings.some(key => typeof input[key] !== 'string') || totals.some(key => !count(input[key])) ||
      input.max_instructions === 0 || input.max_allocation_units === 0 ||
      !count(input.max_nodes) || input.max_nodes > 1024 || !Array.isArray(input.nodes) || input.nodes.length > input.max_nodes ||
      typeof input.truncated !== 'boolean' || typeof input.partial !== 'boolean' ||
      (input.identity_truncated !== undefined && typeof input.identity_truncated !== 'boolean') ||
      (input.detail_limited_by_size !== undefined && typeof input.detail_limited_by_size !== 'boolean') ||
      (input.detail_limited_by_size === true && !input.truncated) ||
      (input.error_code !== null && typeof input.error_code !== 'string') ||
      input.truncated !== (Number(input.omitted_instructions) > 0) || input.partial !== (input.truncated || input.identity_truncated === true || input.error_code !== null)) {
    throw new Error('The VM profile has invalid totals or metadata.');
  }

  const ids = new Set<number>();
  for (const item of input.nodes) {
    const node = record(item), source = record(node?.source);
    if (!node || !count(node.node_id) || ids.has(node.node_id) ||
        (node.parent_node_id !== null && (!count(node.parent_node_id) || node.parent_node_id >= node.node_id)) ||
        (node.parent_input !== null && typeof node.parent_input !== 'string') ||
        typeof node.operation !== 'string' || typeof node.path !== 'string' ||
        !count(node.instructions) || !count(node.entries) || node.entries > node.instructions || !count(node.allocation_units) ||
        !source || typeof source.file !== 'string' || typeof source.path !== 'string' || !count(source.line) || !count(source.byte_column)) {
      throw new Error('A measured node has invalid counters, ancestry or source metadata.');
    }
    ids.add(node.node_id);
  }

  const report = input as unknown as VmProfile;
  const instructions = report.nodes.reduce((sum, node) => sum + node.instructions, report.omitted_instructions + report.unattributed_instructions);
  const allocations = report.nodes.reduce((sum, node) => sum + node.allocation_units, report.omitted_allocation_units + report.unattributed_allocation_units);
  if (instructions !== report.instructions || allocations !== report.allocation_units) {
    throw new Error('The node counters do not reconcile with the VM totals.');
  }
  return report;
}

export function profileTree(nodes: readonly ProfileNode[]): { node: ProfileNode; depth: number }[] {
  const ids = new Set(nodes.map(node => node.node_id));
  const children = new Map<number | null, ProfileNode[]>();
  for (const node of [...nodes].sort((a, b) => a.node_id - b.node_id)) {
    const parent = node.parent_node_id !== null && ids.has(node.parent_node_id) ? node.parent_node_id : null;
    const siblings = children.get(parent) ?? [];
    siblings.push(node);
    children.set(parent, siblings);
  }
  const tree: { node: ProfileNode; depth: number }[] = [];
  const pending = (children.get(null) ?? []).map(node => ({ node, depth: 0 })).reverse();
  while (pending.length) {
    const entry = pending.pop()!;
    tree.push(entry);
    const nested = children.get(entry.node.node_id) ?? [];
    for (let index = nested.length - 1; index >= 0; index--) pending.push({ node: nested[index], depth: entry.depth + 1 });
  }
  return tree;
}

export function profileProjectPath(source: string, root: string, indexedPaths: ReadonlySet<string>): string | null {
  const path = source.replaceAll('\\', '/').replace(/^(?:res:\/\/|\.\/)/u, '');
  if (indexedPaths.has(path)) return path;
  if (!root) return null;
  const directory = root.replaceAll('\\', '/').replace(/\/+$/u, '') + '/';
  const windowsPath = /^[a-z]:\/|^\/\//iu.test(directory);
  const compare = (text: string) => windowsPath ? text.toLowerCase() : text;
  if (!compare(path).startsWith(compare(directory))) return null;
  const relative = path.slice(directory.length);
  if (indexedPaths.has(relative)) return relative;
  if (!windowsPath) return null;
  const matches = [...indexedPaths].filter(item => compare(item) === compare(relative));
  return matches.length === 1 ? matches[0] : null;
}
