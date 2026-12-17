import type {
  PracticeFilter,
  PracticeMateri,
  PracticeQuestion,
  SimulationExamModule,
  SimulationSessionState,
} from '../types/practice';

export interface ProgressStats {
  completed: number;
  total: number;
  percent: number;
}

/**
 * Compute completion stats for any list of question IDs.
 */
export function computeProgress(
  questionIds: readonly string[],
  completedIds: ReadonlySet<string>
): ProgressStats {
  const total = questionIds.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  let completed = 0;
  for (const id of questionIds) {
    if (completedIds.has(id)) completed += 1;
  }
  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}

/**
 * Group practice questions by materiId (1..15) preserving PDF order.
 */
export function groupQuestionsByMateri(
  questions: readonly PracticeQuestion[]
): Map<number, PracticeQuestion[]> {
  const map = new Map<number, PracticeQuestion[]>();
  for (const q of questions) {
    const existing = map.get(q.materiId);
    if (existing) {
      existing.push(q);
    } else {
      map.set(q.materiId, [q]);
    }
  }
  return map;
}

/**
 * Filter a list of questions by completion or flagged status.
 */
export function filterQuestionsByStatus(
  questions: readonly PracticeQuestion[],
  completedIds: ReadonlySet<string>,
  filter: PracticeFilter,
  flaggedIds: ReadonlySet<string> = new Set()
): PracticeQuestion[] {
  if (filter === 'all') return [...questions];
  if (filter === 'done') return questions.filter((q) => completedIds.has(q.id));
  if (filter === 'flagged') return questions.filter((q) => flaggedIds.has(q.id));
  return questions.filter((q) => !completedIds.has(q.id));
}

/**
 * Clamp a question index cleanly within [0, length - 1].
 */
export function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(index, length - 1));
}

/**
 * Format seconds into clean MM:SS or H:MM:SS monospace exam timer string.
 */
export function formatExamTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Resolve all questions belonging to a simulation module in exam order,
 * along with their parent Materi metadata so the sidebar can display each question's topic.
 */
export function resolveSimulationQuestions(
  module: SimulationExamModule,
  questionMap: ReadonlyMap<string, PracticeQuestion>,
  materiMap?: ReadonlyMap<number, PracticeMateri>
): { examNumber: string; question: PracticeQuestion; materi?: PracticeMateri }[] {
  const resolved: {
    examNumber: string;
    question: PracticeQuestion;
    materi?: PracticeMateri;
  }[] = [];
  for (const item of module.items) {
    const q = questionMap.get(item.questionId);
    if (q) {
      resolved.push({
        examNumber: item.examNumber,
        question: q,
        materi: materiMap?.get(q.materiId),
      });
    }
  }
  return resolved;
}

/**
 * Build a fresh SimulationSessionState for a given UAS module.
 */
export function createInitialSimulationSession(
  module: SimulationExamModule
): SimulationSessionState {
  return {
    moduleId: module.id,
    currentIndex: 0,
    secondsLeft: module.durationMinutes * 60,
    isRunning: true,
    isReviewMode: false,
    peekedIds: [],
    showTopics: true,
  };
}

/**
 * Safely parse a persisted SimulationSessionState from localStorage JSON.
 */
export function parseSimulationSession(
  raw: string | null,
  modules: readonly SimulationExamModule[],
  validQuestionIds: ReadonlySet<string>
): SimulationSessionState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SimulationSessionState>;
    if (!parsed || typeof parsed.moduleId !== 'string') return null;
    const mod = modules.find((m) => m.id === parsed.moduleId);
    if (!mod) return null;

    const maxSeconds = mod.durationMinutes * 60;
    const secondsLeft =
      typeof parsed.secondsLeft === 'number' && Number.isFinite(parsed.secondsLeft)
        ? Math.max(0, Math.min(Math.floor(parsed.secondsLeft), maxSeconds))
        : maxSeconds;
    const currentIndex =
      typeof parsed.currentIndex === 'number' && Number.isFinite(parsed.currentIndex)
        ? clampIndex(Math.floor(parsed.currentIndex), mod.items.length)
        : 0;
    const isReviewMode = Boolean(parsed.isReviewMode);
    const isRunning = isReviewMode ? false : Boolean(parsed.isRunning);
    const peekedIds = Array.isArray(parsed.peekedIds)
      ? parsed.peekedIds.filter(
          (id): id is string => typeof id === 'string' && validQuestionIds.has(id)
        )
      : [];
    const showTopics = typeof parsed.showTopics === 'boolean' ? parsed.showTopics : true;

    return {
      moduleId: mod.id,
      currentIndex,
      secondsLeft,
      isRunning,
      isReviewMode,
      peekedIds,
      showTopics,
    };
  } catch {
    return null;
  }
}
