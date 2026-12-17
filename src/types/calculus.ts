export type PartId = 'bagian-1' | 'bagian-2' | 'bagian-3' | 'bagian-4';

export type DiagramKind =
  | 'trig-triangles'
  | 'area-slices'
  | 'volume-methods'
  | 'arc-length'
  | 'surface-area';

export interface SolutionStep {
  id: string;
  /** Short headline for the step shown at Level 2 */
  title: string;
  /** Resulting math expression for this step (LaTeX) */
  math: string;
  /** Level 3: Why we do this exact move */
  why: string;
  /** Level 3: Explicit algebraic / calculus scratchpad steps (array of LaTeX or text+LaTeX notes) */
  breakdown: {
    label: string;
    math?: string;
    note?: string;
  }[];
  /** Optional watch-out pitfall specific to this step */
  pitfall?: string;
}

export interface WorkedExample {
  id: string;
  label: string;
  problemLatex: string;
  answerLatex: string;
  summaryHint: string;
  steps: SolutionStep[];
}

export interface ClassificationRow {
  caseLabel: string;
  conditionLatex?: string;
  conditionText?: string;
  actionLatex?: string;
  actionText: string;
}

export interface LookupFormulaRow {
  /** Globally unique stable ID used for per-formula bookmarking */
  id: string;
  /** Optional group header label to organize related formulas inside the table */
  group?: string;
  /** Optional short row title (e.g. "Tipe C1 — Pangkat csc Genap") */
  label?: string;
  /** Column 1 math expression in LaTeX */
  inputLatex: string;
  /** Column 2 math result / rule in LaTeX */
  outputLatex: string;
  /** Column 3 concise condition or usage note (supports inline $...$ math) */
  note?: string;
}

export interface LookupTable {
  id: string;
  title: string;
  subtitle?: string;
  headers: [string, string, string];
  rows: LookupFormulaRow[];
}

export interface UniversalStep {
  title: string;
  detail: string;
}

export interface TopicEntry {
  id: string;
  code: string;
  partId: PartId;
  title: string;
  shortSubtitle?: string;
  /** Level 1: Single-line pattern recognition cue */
  patternCue: string;
  /** Level 1: Compact canonical formula in LaTeX */
  canonicalLatex: string;
  /** Search keywords for instant lookup */
  keywords: string[];
  /** Level 2: Concise recognition criteria */
  recognitionCues: string[];
  /** Level 2: Optional universal step-by-step solving playbook (e.g. for Bagian 04 applications) */
  universalSteps?: UniversalStep[];
  /** Level 2: Core rules, sub-cases, or formula list (optional when lookupTables replaces it) */
  classifications: ClassificationRow[];
  /** Level 2: Structured scannable lookup table(s) where each formula row can be saved */
  lookupTables?: LookupTable[];
  /** Level 2: Optional exam trick / trap note */
  examTip?: string;
  /** Optional inline technical diagram rendered inside Level 2 */
  diagram?: DiagramKind;
  /** Level 2 -> Level 3: Worked examples with clickable steps */
  examples: WorkedExample[];
}

export interface HandbookPart {
  id: PartId;
  number: string;
  shortNavLabel: string;
  title: string;
  subtitle: string;
}

export interface TriageOption {
  id: string;
  stepOrder: number;
  category: 'batas' | 'aljabar' | 'bentuk' | 'aplikasi';
  symptomTitle: string;
  symptomLatex?: string;
  recommendationNote: string;
  targetTopicId: string;
  targetMethodLabel: string;
}

export type TriageStepId =
  | 'step-1'
  | 'step-1-aplikasi'
  | 'step-2'
  | 'step-3'
  | 'step-4'
  | 'step-5';

export interface TriageRecommendation {
  targetTopicId: string;
  targetMethodLabel: string;
  actionNote: string;
  firstMove: string;
}

export interface TriageWizardChoice {
  id: string;
  label: string;
  exampleLatex?: string;
  nextStepId?: TriageStepId;
  recommendation?: TriageRecommendation;
}

export interface TriageWizardStep {
  id: TriageStepId;
  stepNumber: number;
  shortLabel: string;
  question: string;
  hint: string;
  choices: TriageWizardChoice[];
  skipLabel?: string;
  skipNextStepId?: TriageStepId;
}

