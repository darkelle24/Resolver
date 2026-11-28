export interface SourceLocation {
  file: string;
  path: string;
  line?: number;
  byte_column?: number;
}

export interface ValueSnapshot {
  type: string;
  value: unknown;
  truncated?: boolean;
}

export interface DiagnosticError {
  code: string;
  message: string;
  source: SourceLocation;
  json_instruction?: { path?: string; inputs?: Record<string, ValueSnapshot> };
}

export interface Selection {
  id: string;
  path: string | null;
  source: SourceLocation;
  operation?: string;
  status?: string;
  depth?: number;
  edge?: string;
  parent?: string | null;
  absent?: boolean;
  stage?: string;
  error?: DiagnosticError;
  node?: any;
}

export interface Inspection {
  input: any;
  bundle: any;
  execution: any;
  explanation: any;
  validation: any;
  program: any;
  programNodes: Map<number, any>;
  metadata: any;
  rootPath: string;
  sourceFile: string;
  sourceJson: string | null;
  sourceHash: string;
  sources: Map<string, string>;
  rows: Selection[];
  absent: Selection[];
  diagnostics: Selection[];
  diagnosticsTruncated: Record<'Validation' | 'Compilation' | 'Execution', boolean>;
  success: boolean;
  displayTruncated: boolean;
  opaqueProjectInputs: boolean;
  script: string;
  output: ValueSnapshot | null;
}

export interface SourceIndex {
  raw: string;
  locations: Map<string, { start: number; end: number }>;
}
