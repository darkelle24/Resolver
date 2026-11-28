import type { Inspection, Selection, SourceIndex } from './src/app/inspection.types';
declare const model: {
  MAX_BYTES: number;
  normalize(input: unknown): Inspection;
  logicalPath(model: Inspection, selection: Selection): string | null;
  fragmentPointer(model: Inspection, path: string | null): string | null;
  pointerTokens(pointer: string): string[];
  locatedSource(raw: string): SourceIndex;
  formatSource(raw: string): string;
  nearestLocation(index: SourceIndex, pointer: string | null): { start: number; end: number; exact: boolean; pointer: string } | null;
  preview(value: unknown, max?: number, maxItems?: number, maxDepth?: number): string;
  filterRows(rows: Selection[], query: string, failedOnly: boolean): Selection[];
  traceChildren(node: any, programNode?: any): { input: string; edge: string; node: any }[];
  serializeDocument(model: Inspection): string;
  snapshotInspection(model: Inspection): Inspection;
  attachSource(model: Inspection, name: string, content: string): void;
};
export default model;
