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
  /** Level 2: Core rules, sub-cases, or formula table */
  classifications: ClassificationRow[];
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

