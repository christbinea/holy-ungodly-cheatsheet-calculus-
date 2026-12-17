export type AppMode = 'materi' | 'latihan' | 'simulasi';

export type PracticeFilter = 'all' | 'todo' | 'done' | 'flagged';

export type PracticeDeckTarget =
  | { kind: 'materi'; materiId: number }
  | { kind: 'flagged' };

export interface PracticeSessionState {
  target: PracticeDeckTarget | null;
  currentIndex: number;
}

export interface SimulationSessionState {
  moduleId: string;
  currentIndex: number;
  secondsLeft: number;
  isRunning: boolean;
  isReviewMode: boolean;
  peekedIds: string[];
  showTopics: boolean;
}

export type ContentBlock =
  | { type: 'text'; text: string; muted?: boolean }
  | { type: 'math'; latex: string }
  | {
      type: 'parts';
      items: {
        label: string;
        blocks: ContentBlock[];
      }[];
    };

export interface PracticeQuestion {
  /** Stable ID, e.g. 'q-1-1' */
  id: string;
  /** Exact code from PDF, e.g. '1.1' */
  code: string;
  /** Materi index 1..15 */
  materiId: number;
  /** Exact source string from PDF, e.g. 'UAS Genap 20/21 No. 1A, disesuaikan' */
  source: string;
  /** Exact point value from PDF */
  points: number;
  /** Exact verbatim question content */
  prompt: ContentBlock[];
  /** Exact verbatim solution content */
  solution: ContentBlock[];
}

export interface PracticeMateri {
  id: number;
  number: string;
  title: string;
  attachedFormula?: ContentBlock[];
  seeAlso?: string;
}

export interface SimulationExamItem {
  /** Exact question number in the UAS paper, e.g. 'No. 1', 'No. 3a', 'No. 7 (bonus)' */
  examNumber: string;
  /** References PracticeQuestion.id so Latihan and Simulasi share the exact same question & solution */
  questionId: string;
}

export interface SimulationExamModule {
  id: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalPointsLabel: string;
  attachedFormulas?: ContentBlock[];
  items: SimulationExamItem[];
}
