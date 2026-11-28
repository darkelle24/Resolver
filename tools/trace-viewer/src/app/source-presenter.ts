import M from '../../model.js';
import type { Inspection, Selection, SourceIndex } from './inspection.types';

export interface SourceView {
  file: string;
  pointer: string;
  note: string;
  message: string;
  attachTarget: string | null;
  lines: { number: number; text: string; highlight: boolean }[];
}

export class SourcePresenter {
  private cache = new Map<string, { display: string; index: SourceIndex | null; warning: string }>();

  clear(): void { this.cache.clear(); }

  present(model: Inspection | null, selection: Selection | null, tab: 'fragment' | 'origin', format: boolean): SourceView {
    const view: SourceView = { file: '—', pointer: '', note: '', message: '', attachTarget: null, lines: [] };
    if (!model || !selection) return view;
    let logicalPath: string | null = null;
    try { logicalPath = M.logicalPath(model, selection); } catch { /* Keep ambiguous locations unlinked. */ }
    const origin = tab === 'origin';
    view.file = origin ? selection.source?.file ?? '<unknown source>' : model.sourceFile;
    const pointer = origin ? selection.source?.path ?? null : M.fragmentPointer(model, logicalPath);
    view.pointer = pointer === null ? 'Source mapping unavailable' : (origin ? pointer : logicalPath) || '/';
    view.note = origin ? 'Original text supplied with the export or attached on this device.' : 'Fragment supplied to the engine; other item fields are not included.';
    const raw = origin ? model.sources.get(view.file) ?? null : model.sourceJson;
    if (raw === null) {
      view.attachTarget = origin ? view.file : null;
      view.message = origin ? 'The original filename is known, but its text was not included. Attach the file to view its JSON.' : 'This export contains no fragment text. Use ExportInspectionJson in the game to include the source.';
      return view;
    }
    if (raw.length > 16 * 1024 * 1024 || new TextEncoder().encode(raw).length > 16 * 1024 * 1024) {
      view.message = 'This source exceeds the 16 MiB display limit.';
      return view;
    }
    const { display, index, warning } = this.index(raw, format);
    if (warning) view.note += ' ' + warning;
    let range: ReturnType<typeof M.nearestLocation> = null;
    try { range = index ? M.nearestLocation(index, pointer) : null; } catch { /* Never invent a source highlight. */ }
    if (!range && pointer !== null) view.note += ' The location was not found in the supplied text; no highlight is inferred.';
    if (range && !range.exact) view.note += ' The field is missing; its nearest existing parent is highlighted.';
    if (pointer === null) view.note += ' No unique fragment mapping is available.';
    const lines = display.split('\n');
    let offset = 0, start = -1, end = -1;
    for (let line = 0; line < lines.length; line++) {
      if (range && range.start >= offset && range.start <= offset + lines[line].length) start = line;
      if (range && range.end > offset && range.end <= offset + lines[line].length + 1) end = line;
      offset += lines[line].length + 1;
    }
    if (range && end < start) end = start;
    const first = lines.length > 800 && start >= 0 ? Math.max(0, start - 30) : 0;
    const last = Math.min(lines.length, first + 800);
    if (first || last < lines.length) view.note += ` Showing lines ${first + 1}–${last} of ${lines.length}.`;
    for (let line = first; line < last; line++) view.lines.push({
      number: line + 1,
      text: lines[line].slice(0, 12000) + (lines[line].length > 12000 ? ' … [line truncated]' : ''),
      highlight: line >= start && line <= end
    });
    return view;
  }

  private index(raw: string, format: boolean): { display: string; index: SourceIndex | null; warning: string } {
    const key = `${format}\0${raw}`;
    const cached = this.cache.get(key);
    if (cached) return cached;
    let display = raw, index: SourceIndex | null = null, warning = '';
    try { index = M.locatedSource(raw); }
    catch (error) { warning = `Source index unavailable: ${error instanceof Error ? error.message : 'indexing limit reached'}`; }
    if (format && index) {
      let estimate = raw.length;
      for (const path of index.locations.keys()) {
        estimate += (M.pointerTokens(path).length + 1) * 4 + 12;
        if (estimate > 2 * 1024 * 1024) break;
      }
      if (estimate > 2 * 1024 * 1024) warning = 'Formatting would be too large; the raw text and its source mappings are retained.';
      else {
        try { const formatted = M.formatSource(raw); const formattedIndex = M.locatedSource(formatted); display = formatted; index = formattedIndex; }
        catch { warning = 'The raw text is retained because formatted source indexing exceeded its limit.'; }
      }
    }
    const entry = { display, index, warning };
    if (this.cache.size >= 8) this.cache.clear();
    this.cache.set(key, entry);
    return entry;
  }
}
