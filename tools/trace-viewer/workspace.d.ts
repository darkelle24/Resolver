export interface Draft { id: number; name: string; text: string; savedText: string | null; savedName: string | null; nativeId: string | null; sourceKey: string | null; relativePath?: string; past: string[]; future: string[]; }
export interface TourState { index: number; done: boolean; }
export interface NodeRow { path: string; depth: number; edge: string; operation: string; known: boolean; }
declare const W: {
  MAX_BYTES: number; MAX_DOCUMENTS: number; TOUR_KEY: string;
  MAX_PROJECT_FILES: number; MAX_PROJECT_ENTRIES: number; MAX_PROJECT_DEPTH: number;
  projectDirectoryIgnored(name: string): boolean; previewText(bytes: ArrayBuffer | Uint8Array): string | null;
  TOUR_STEPS: { title: string; text: string; tab: string; action: string | null }[];
  checkText(text: string): string; fileName(name: string): string;
  createDraft(id: number, name: string, text: string, saved?: boolean, nativeId?: string | null, sourceKey?: string | null): Draft;
  dirty(draft: Draft): boolean; edit(draft: Draft, text: string): Draft; undo(draft: Draft): Draft; redo(draft: Draft): Draft; saved(draft: Draft, text: string, name: string, nativeId?: string | null): Draft;
  parse(text: string): { value: any; error: string }; child(pointer: string, key: string | number): string; get(value: any, pointer: string): any; put(document: any, pointer: string, value: any): any;
  patch(text: string, pointer: string, raw: string, model: any): string; arrayEdit(text: string, pointer: string, removeIndex: number | null, appendRaw: string, nullAsEmpty: boolean, model: any): string;
  definition(value: any, catalog: any): any; fieldPath(value: any, pointer: string, name: string, kind?: string): string; targets(value: any, catalog: any): string[]; discoverTargets(value: any, catalog: any): { paths: string[]; truncated: boolean };
  outline(document: any, pointer: string, catalog: any): { rows: NodeRow[]; truncated: boolean }; makeNode(operation: string, catalog: any): any; template(kind: string): string;
  tourNext(state: TourState | null): TourState | null; tourAction(state: TourState | null, action: string): TourState | null;
};
export default W;
