import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Flag,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ALL_PRACTICE_QUESTIONS,
  PRACTICE_MATERI,
  PRACTICE_MATERI_MAP,
} from '../data/practiceBank';
import type {
  PracticeDeckTarget,
  PracticeFilter,
  PracticeQuestion,
  PracticeSessionState,
} from '../types/practice';
import {
  clampIndex,
  computeProgress,
  filterQuestionsByStatus,
  groupQuestionsByMateri,
} from '../utils/practice';
import {
  ACCORDION_TRANSITION,
  ACCORDION_VARIANTS,
  EASE_EDITORIAL,
  SPRING_TACTILE,
} from '../utils/motion';
import { ContentBlocks } from './ContentBlocks';
import {
  QuestionNavigator,
  type NavigatorQuestionItem,
} from './QuestionNavigator';

interface PracticeViewProps {
  session: PracticeSessionState;
  onChangeSession: (next: PracticeSessionState) => void;
  completedQuestions: ReadonlySet<string>;
  flaggedQuestions: ReadonlySet<string>;
  onToggleQuestionDone: (questionId: string) => void;
  onToggleQuestionFlag: (questionId: string) => void;
  onResetProgress: () => void;
}

const PICKER_FILTERS: { id: PracticeFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'todo', label: 'Belum' },
  { id: 'done', label: 'Selesai' },
  { id: 'flagged', label: 'Ditandai' },
];

export function PracticeView({
  session,
  onChangeSession,
  completedQuestions,
  flaggedQuestions,
  onToggleQuestionDone,
  onToggleQuestionFlag,
  onResetProgress,
}: PracticeViewProps) {
  const [pickerFilter, setPickerFilter] = useState<PracticeFilter>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const groupedByMateri = useMemo(
    () => groupQuestionsByMateri(ALL_PRACTICE_QUESTIONS),
    []
  );

  const overallProgress = useMemo(
    () =>
      computeProgress(
        ALL_PRACTICE_QUESTIONS.map((q) => q.id),
        completedQuestions
      ),
    [completedQuestions]
  );

  const handleOpenDeck = (target: PracticeDeckTarget) => {
    // Jump directly to first unfinished question if starting a Materi deck
    let startIndex = 0;
    if (target.kind === 'materi') {
      const qs = groupedByMateri.get(target.materiId) ?? [];
      const firstTodo = qs.findIndex((q) => !completedQuestions.has(q.id));
      startIndex = firstTodo >= 0 ? firstTodo : 0;
    }
    onChangeSession({ target, currentIndex: startIndex });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (session.target) {
    return (
      <PracticeQuizRunner
        target={session.target}
        currentIndex={session.currentIndex}
        onSelectIndex={(idx) =>
          onChangeSession({ ...session, currentIndex: idx })
        }
        onBack={() => {
          onChangeSession({ target: null, currentIndex: 0 });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        groupedByMateri={groupedByMateri}
        completedQuestions={completedQuestions}
        flaggedQuestions={flaggedQuestions}
        onToggleQuestionDone={onToggleQuestionDone}
        onToggleQuestionFlag={onToggleQuestionFlag}
      />
    );
  }

  const visibleMateriList = PRACTICE_MATERI.map((materi) => {
    const allInMateri = groupedByMateri.get(materi.id) ?? [];
    const matching = filterQuestionsByStatus(
      allInMateri,
      completedQuestions,
      pickerFilter,
      flaggedQuestions
    );
    const stats = computeProgress(
      allInMateri.map((q) => q.id),
      completedQuestions
    );
    const flaggedCount = allInMateri.filter((q) => flaggedQuestions.has(q.id)).length;
    return { materi, allInMateri, matching, stats, flaggedCount };
  }).filter((entry) => pickerFilter === 'all' || entry.matching.length > 0);

  return (
    <div className="max-w-[920px] mx-auto">
      {/* Minimalist Progress & Filter Bar */}
      <section className="pb-5 border-b border-[#E5E5E0]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between sm:justify-start gap-3">
              <span className="font-mono text-xs text-[#141413] tabular-nums">
                {overallProgress.completed} / {overallProgress.total} selesai
              </span>
              <span className="font-mono text-xs text-[#76756F] tabular-nums">
                {overallProgress.percent}%
              </span>
              {flaggedQuestions.size > 0 && (
                <span className="font-mono text-xs text-[#76756F] tabular-nums">
                  · {flaggedQuestions.size} ditandai
                </span>
              )}
            </div>
            <div
              role="progressbar"
              aria-valuenow={overallProgress.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres latihan soal"
              className="mt-2 h-[3px] w-full sm:max-w-[280px] bg-[#E5E5E0] overflow-hidden rounded-full"
            >
              <motion.div
                className="h-full bg-[#141413] rounded-full"
                initial={false}
                animate={{ width: `${overallProgress.percent}%` }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <div
              role="group"
              aria-label="Filter materi latihan"
              className="inline-flex items-center gap-0.5 p-1 bg-[#F2F1EC] rounded-md"
            >
              {PICKER_FILTERS.map((opt) => {
                const isActive = pickerFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPickerFilter(opt.id)}
                    className={`relative px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap transition-colors cursor-pointer ${
                      isActive ? 'text-[#141413]' : 'text-[#575652] hover:text-[#141413]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="practice-picker-filter"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {overallProgress.completed > 0 && (
              <div className="flex items-center gap-1">
                {confirmReset ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="h-8 px-2.5 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
                    >
                      Ya, reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="h-8 px-2 text-xs text-[#575652] hover:text-[#141413] cursor-pointer"
                    >
                      Batal
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    aria-label="Reset progres latihan"
                    title="Reset progres"
                    className="h-8 px-2 inline-flex items-center gap-1.5 text-xs text-[#76756F] hover:text-[#141413] border border-transparent hover:border-[#DCDCD6] rounded-md transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Entry: Drill Flagged Questions Across All Materi */}
      {flaggedQuestions.size > 0 && pickerFilter !== 'done' && (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => handleOpenDeck({ kind: 'flagged' })}
            className="w-full text-left px-4 py-3.5 bg-[#F7F7F4] border border-[#E2E1DC] hover:border-[#141413] rounded-md flex items-center justify-between gap-4 group transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Flag className="w-4 h-4 text-[#141413] fill-[#141413] shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#141413]">
                  Latih Soal Ditandai
                </p>
                <p className="text-xs text-[#6B6A64]">
                  {flaggedQuestions.size} soal ditandai dari berbagai materi · satu soal per halaman
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] shrink-0 group-hover:translate-x-0.5 transition-transform">
              <span>Buka</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      )}

      {/* 15 Materi Selector List */}
      {visibleMateriList.length === 0 ? (
        <div className="py-16 text-center border-b border-[#E5E5E0]">
          <p className="font-serif text-lg text-[#141413]">
            {pickerFilter === 'flagged'
              ? 'Belum ada soal yang ditandai.'
              : pickerFilter === 'done'
              ? 'Belum ada soal yang ditandai selesai.'
              : 'Semua soal telah ditandai selesai.'}
          </p>
          <button
            type="button"
            onClick={() => setPickerFilter('all')}
            className="mt-4 px-4 py-2 text-xs font-medium text-[#141413] border border-[#DCDCD6] hover:border-[#141413] rounded-md transition-colors cursor-pointer"
          >
            Tampilkan semua materi
          </button>
        </div>
      ) : (
        <div className="mt-6 border-t border-[#141413]">
          {visibleMateriList.map(({ materi, stats, flaggedCount }) => {
            const isMateriDone = stats.total > 0 && stats.completed === stats.total;
            const hasStarted = stats.completed > 0 && !isMateriDone;

            return (
              <button
                key={materi.id}
                type="button"
                onClick={() => handleOpenDeck({ kind: 'materi', materiId: materi.id })}
                className="w-full text-left py-4 px-2 -mx-2 border-b border-[#E5E5E0] flex items-center justify-between gap-4 group hover:bg-[#F5F5F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3F3E3A]"
              >
                <div className="flex items-baseline gap-3 min-w-0 flex-1">
                  <span className="font-mono text-xs text-[#76756F] tabular-nums shrink-0">
                    {materi.number}
                  </span>
                  <div className="min-w-0">
                    <h2
                      className={`font-serif text-[17.5px] sm:text-[19px] font-medium leading-snug tracking-tight transition-colors ${
                        isMateriDone ? 'text-[#575652]' : 'text-[#141413]'
                      }`}
                    >
                      {materi.title}
                    </h2>
                    {flaggedCount > 0 && (
                      <p className="font-mono text-[11px] text-[#76756F] mt-0.5 inline-flex items-center gap-1">
                        <Flag className="w-2.5 h-2.5 fill-[#76756F]" />
                        <span>{flaggedCount} ditandai</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3.5 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#76756F] tabular-nums whitespace-nowrap">
                      {stats.completed}/{stats.total}
                    </span>
                    <div className="hidden sm:block w-12 h-[3px] bg-[#E5E5E0] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#141413] rounded-full transition-all duration-200"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] group-hover:translate-x-0.5 transition-transform">
                    <span className="hidden sm:inline">
                      {hasStarted ? 'Lanjut' : isMateriDone ? 'Ulangi' : 'Latihan'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface PracticeQuizRunnerProps {
  target: PracticeDeckTarget;
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  onBack: () => void;
  groupedByMateri: Map<number, PracticeQuestion[]>;
  completedQuestions: ReadonlySet<string>;
  flaggedQuestions: ReadonlySet<string>;
  onToggleQuestionDone: (questionId: string) => void;
  onToggleQuestionFlag: (questionId: string) => void;
}

function PracticeQuizRunner({
  target,
  currentIndex,
  onSelectIndex,
  onBack,
  groupedByMateri,
  completedQuestions,
  flaggedQuestions,
  onToggleQuestionDone,
  onToggleQuestionFlag,
}: PracticeQuizRunnerProps) {
  const [openSolutions, setOpenSolutions] = useState<Set<string>>(() => new Set());

  const deckMateri =
    target.kind === 'materi' ? PRACTICE_MATERI_MAP.get(target.materiId) : undefined;

  // Snapshot the deck of questions for this session target
  const deckQuestions = useMemo(() => {
    if (target.kind === 'materi') {
      return groupedByMateri.get(target.materiId) ?? [];
    }
    return ALL_PRACTICE_QUESTIONS.filter((q) => flaggedQuestions.has(q.id));
  }, [target, groupedByMateri, flaggedQuestions]);

  const safeIndex = clampIndex(currentIndex, deckQuestions.length);
  const activeQuestion = deckQuestions[safeIndex];
  const activeQuestionMateri = activeQuestion
    ? PRACTICE_MATERI_MAP.get(activeQuestion.materiId)
    : undefined;

  const deckProgress = useMemo(
    () =>
      computeProgress(
        deckQuestions.map((q) => q.id),
        completedQuestions
      ),
    [deckQuestions, completedQuestions]
  );

  // Keyboard navigation (Left / Right arrows when not inside an input)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        onSelectIndex(safeIndex - 1);
      } else if (e.key === 'ArrowRight' && safeIndex < deckQuestions.length - 1) {
        e.preventDefault();
        onSelectIndex(safeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, deckQuestions.length, onSelectIndex]);

  const navigatorItems: NavigatorQuestionItem[] = useMemo(
    () =>
      deckQuestions.map((q) => {
        const m = PRACTICE_MATERI_MAP.get(q.materiId);
        return {
          id: q.id,
          label: `Soal ${q.code}`,
          topicLabel:
            target.kind === 'flagged' && m
              ? `${m.number} · ${m.title}`
              : q.source,
          points: q.points,
          isDone: completedQuestions.has(q.id),
          isFlagged: flaggedQuestions.has(q.id),
        };
      }),
    [deckQuestions, target.kind, completedQuestions, flaggedQuestions]
  );

  if (!activeQuestion) {
    return (
      <div className="max-w-[780px] mx-auto py-12 text-center">
        <p className="font-serif text-xl text-[#141413]">
          Tidak ada soal tersisa di daftar ini.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
        >
          Kembali ke Daftar Materi
        </button>
      </div>
    );
  }

  const isDone = completedQuestions.has(activeQuestion.id);
  const isFlagged = flaggedQuestions.has(activeQuestion.id);
  const isSolutionOpen = openSolutions.has(activeQuestion.id);
  const hasPrev = safeIndex > 0;
  const hasNext = safeIndex < deckQuestions.length - 1;

  const toggleSolution = (questionId: string) => {
    setOpenSolutions((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handleMarkDoneAndNext = () => {
    if (!isDone) {
      onToggleQuestionDone(activeQuestion.id);
    }
    if (hasNext) {
      onSelectIndex(safeIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
    >
      {/* Top Runner Control Bar */}
      <div className="pb-4 border-b border-[#E5E5E0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#575652] hover:text-[#141413] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Daftar Materi</span>
          </button>
          <span className="text-[#DCDCD6] select-none">/</span>
          <h2 className="font-serif text-[17px] sm:text-lg font-medium text-[#141413] truncate">
            {deckMateri
              ? `${deckMateri.number} · ${deckMateri.title}`
              : 'Soal Ditandai'}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-xs text-[#575652] tabular-nums">
            {deckProgress.completed}/{deckProgress.total} selesai
          </span>
          <div className="w-16 h-[3px] bg-[#E5E5E0] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#141413] rounded-full"
              initial={false}
              animate={{ width: `${deckProgress.percent}%` }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            />
          </div>
        </div>
      </div>

      {/* 2-Column Quiz Layout: Single Question + Sidebar Navigator */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-start gap-8">
        <div className="flex-1 min-w-0">
          {/* Mobile Question Selector sits at top of main column */}
          <QuestionNavigator
            variant="mobile"
            title="Daftar Soal"
            items={navigatorItems}
            currentIndex={safeIndex}
            onSelectIndex={(idx) => {
              onSelectIndex(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          {/* Attached Formula (for Materi 7 Riemann / Materi 12 Polar) */}
          {activeQuestionMateri?.attachedFormula && (
            <div className="mb-5 px-4 py-3 bg-[#F7F7F4] border-l-2 border-[#141413]">
              <ContentBlocks blocks={activeQuestionMateri.attachedFormula} compact />
            </div>
          )}

          {/* Active Single-Question Paper Sheet */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeQuestion.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
              className="border-t border-[#141413] pt-5 pb-6"
            >
              {/* Question Header + Per-Question Flag & Done Controls */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-mono text-base font-semibold text-[#141413] tabular-nums">
                      {activeQuestion.code}
                    </span>
                    <span className="font-mono text-xs text-[#76756F] tabular-nums">
                      Soal {safeIndex + 1} dari {deckQuestions.length}
                    </span>
                    <span className="font-mono text-xs text-[#76756F] tabular-nums">
                      · {activeQuestion.points} poin
                    </span>
                  </div>
                  <p className="text-xs text-[#76756F] mt-1">
                    [{activeQuestion.source}]
                    {activeQuestionMateri && (
                      <span>
                        {' '}
                        · Materi {activeQuestionMateri.number}: {activeQuestionMateri.title}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    onClick={() => onToggleQuestionFlag(activeQuestion.id)}
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_TACTILE}
                    aria-pressed={isFlagged}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                      isFlagged
                        ? 'bg-[#F2F1EC] text-[#141413] border-[#141413] font-medium'
                        : 'bg-white text-[#575652] border-[#DCDCD6] hover:border-[#141413] hover:text-[#141413]'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-[#141413]' : ''}`} />
                    <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={() => onToggleQuestionDone(activeQuestion.id)}
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_TACTILE}
                    aria-pressed={isDone}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-[#141413] text-white border-[#141413]'
                        : 'bg-white text-[#575652] border-[#DCDCD6] hover:border-[#141413] hover:text-[#141413]'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 ${isDone ? 'opacity-100' : 'opacity-45'}`} />
                    <span>{isDone ? 'Selesai' : 'Tandai selesai'}</span>
                  </motion.button>
                </div>
              </div>

              {/* Verbatim Question Prompt (Zero Answer Inputs) */}
              <div className="py-1">
                <ContentBlocks blocks={activeQuestion.prompt} />
              </div>

              {/* Solution Toggle */}
              <div className="mt-6 pt-4 border-t border-[#ECECE7]">
                <button
                  type="button"
                  onClick={() => toggleSolution(activeQuestion.id)}
                  aria-expanded={isSolutionOpen}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#575652] hover:text-[#141413] transition-colors cursor-pointer"
                >
                  <motion.span
                    animate={{ rotate: isSolutionOpen ? 180 : 0 }}
                    transition={SPRING_TACTILE}
                    className="inline-flex"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </motion.span>
                  <span>{isSolutionOpen ? 'Tutup Solusi' : 'Lihat Solusi'}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isSolutionOpen && (
                    <motion.div
                      key={`practice-sol-${activeQuestion.id}`}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={ACCORDION_VARIANTS}
                      transition={ACCORDION_TRANSITION}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 px-4 py-4 bg-[#F7F7F4] border-l-2 border-[#141413]">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#76756F] mb-2.5">
                          Solusi
                        </p>
                        <ContentBlocks blocks={activeQuestion.solution} compact />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Bottom Prev / Next Bar */}
          <div className="pt-4 border-t border-[#E5E5E0] flex items-center justify-between gap-3">
            <motion.button
              type="button"
              disabled={!hasPrev}
              onClick={() => {
                onSelectIndex(safeIndex - 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              whileTap={hasPrev ? { scale: 0.97 } : undefined}
              transition={SPRING_TACTILE}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141413] border border-[#DCDCD6] hover:border-[#141413] disabled:opacity-35 disabled:pointer-events-none bg-white rounded-md transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </motion.button>

            <span className="font-mono text-xs text-[#76756F] tabular-nums">
              {safeIndex + 1} / {deckQuestions.length}
            </span>

            {hasNext ? (
              <div className="flex items-center gap-2">
                {!isDone && (
                  <motion.button
                    type="button"
                    onClick={handleMarkDoneAndNext}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_TACTILE}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Selesai &amp; Lanjut</span>
                  </motion.button>
                )}
                <motion.button
                  type="button"
                  onClick={() => {
                    onSelectIndex(safeIndex + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_TACTILE}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141413] border border-[#DCDCD6] hover:border-[#141413] bg-white rounded-md transition-colors cursor-pointer"
                >
                  <span>Selanjutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            ) : (
              <motion.button
                type="button"
                onClick={onBack}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
              >
                <span>Kembali ke Materi</span>
              </motion.button>
            )}
          </div>

          {deckMateri?.seeAlso && (
            <p className="mt-5 text-xs text-[#76756F] italic">{deckMateri.seeAlso}</p>
          )}
        </div>

        {/* Desktop Sticky Sidebar Question List */}
        <QuestionNavigator
          variant="desktop"
          title="Daftar Soal"
          items={navigatorItems}
          currentIndex={safeIndex}
          onSelectIndex={(idx) => {
            onSelectIndex(idx);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    </motion.div>
  );
}
