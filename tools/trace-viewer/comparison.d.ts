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
  rows: ComparisonRow[];
  changed: number;
  uncertain: number;
  warnings: string[];
}

declare const comparison: { compare(before: Inspection, after: Inspection): Comparison };
export default comparison;
