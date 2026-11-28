import type { Inspection, Selection } from './src/app/inspection.types';

export interface ComparisonRow {
  id: string;
  path: string;
  occurrence: number;
  before: Selection | null;
  after: Selection | null;
  status: 'unchanged' | 'changed' | 'before_only' | 'after_only' | 'unknown';
  changes: string[];
}

export interface Comparison {
  error: string;
  traceNotice: string;
  rows: ComparisonRow[];
  changed: number;
  uncertain: number;
  warnings: string[];
  diagnostics: DiagnosticComparison | null;
}

export interface DiagnosticComparisonRow {
  id: string;
  before: Selection | null;
  after: Selection | null;
  status: 'new' | 'resolved' | 'unchanged' | 'unknown';
  reason: string;
  matchedBy: 'logical_path' | 'original_source' | null;
}

export interface DiagnosticComparison {
  rows: DiagnosticComparisonRow[];
  newCount: number;
  resolvedCount: number;
  unchangedCount: number;
  unknownCount: number;
  beforeCoverage: Record<'Validation' | 'Compilation' | 'Execution', 'complete' | 'partial' | 'unavailable'>;
  afterCoverage: Record<'Validation' | 'Compilation' | 'Execution', 'complete' | 'partial' | 'unavailable'>;
  warnings: string[];
}

declare const comparison: { compare(before: Inspection, after: Inspection): Comparison };
export default comparison;
