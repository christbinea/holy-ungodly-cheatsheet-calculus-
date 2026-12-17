import { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Flag,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PRACTICE_MATERI_MAP,
  PRACTICE_QUESTION_MAP,
  SIMULATION_MODULES,
} from '../data/practiceBank';
import type {
  SimulationExamModule,
  SimulationSessionState,
} from '../types/practice';
import {
  clampIndex,
  createInitialSimulationSession,
  formatExamTimer,
  resolveSimulationQuestions,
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

interface SimulationViewProps {
  /** Persisted active simulation session (lives in App so switching menus never resets it) */
  session: SimulationSessionState | null;
  /** Whether the user explicitly clicked "Daftar Modul" to browse packages while keeping session alive */
  showingPicker: boolean;
  onSetShowingPicker: (show: boolean) => void;
  onUpdateSession: (
    updater:
      | SimulationSessionState
      | null
      | ((prev: SimulationSessionState | null) => SimulationSessionState | null)
  ) => void;
  completedQuestions: ReadonlySet<string>;
  flaggedQuestions: ReadonlySet<string>;
  completedSimulations: ReadonlySet<string>;
  onToggleQuestionDone: (questionId: string) => void;
  onToggleQuestionFlag: (questionId: string) => void;
  onMarkSimulationCompleted: (moduleId: string) => void;
}

export function SimulationView({
  session,
  showingPicker,
  onSetShowingPicker,
  onUpdateSession,
  completedQuestions,
  flaggedQuestions,
  completedSimulations,
  onToggleQuestionDone,
  onToggleQuestionFlag,
  onMarkSimulationCompleted,
}: SimulationViewProps) {
  const activeModule = useMemo(
    () =>
      session
        ? SIMULATION_MODULES.find((m) => m.id === session.moduleId) ?? null
        : null,
    [session]
  );

  const handleOpenModule = (mod: SimulationExamModule) => {
    // If clicking the module that is already in progress, resume without resetting!
    if (session && session.moduleId === mod.id) {
      onSetShowingPicker(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Otherwise start a fresh session for the chosen UAS year
    onUpdateSession(createInitialSimulationSession(mod));
    onSetShowingPicker(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (session && activeModule && !showingPicker) {
    return (
      <ActiveSimulationRunner
        module={activeModule}
        session={session}
        onUpdateSession={onUpdateSession}
        completedQuestions={completedQuestions}
        flaggedQuestions={flaggedQuestions}
        onToggleQuestionDone={onToggleQuestionDone}
        onToggleQuestionFlag={onToggleQuestionFlag}
        onMarkCompleted={() => onMarkSimulationCompleted(activeModule.id)}
        onOpenPicker={() => {
          // Pause timer while browsing module list, without wiping session!
          onUpdateSession((prev) =>
            prev ? { ...prev, isRunning: false } : null
          );
          onSetShowingPicker(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="max-w-[920px] mx-auto">
      {/* Minimalist Module Picker Header */}
      <section className="pb-5 border-b border-[#E5E5E0] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <p className="text-sm text-[#575652]">
          Pilih paket tahun UAS. Soal ditampilkan satu per satu untuk dikerjakan di kertas.
        </p>
        <span className="font-mono text-xs text-[#76756F] tabular-nums whitespace-nowrap shrink-0">
          {completedSimulations.size} / {SIMULATION_MODULES.length} paket selesai
        </span>
      </section>

      {/* Active Session Resume Strip if a simulation was paused via Daftar Modul */}
      {session && activeModule && (
        <div className="mt-5 px-4 py-3.5 bg-[#F7F7F4] border border-[#141413] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#575652]">
              {session.isReviewMode ? 'Mode Koreksi Aktif' : 'Simulasi Sedang Berlangsung'}
            </p>
            <p className="text-sm font-medium text-[#141413] mt-0.5">
              {activeModule.title} · Soal {session.currentIndex + 1}/{activeModule.items.length} · Sisa{' '}
              <span className="font-mono tabular-nums">
                {formatExamTimer(session.secondsLeft)}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onUpdateSession(null)}
              className="px-3 py-1.5 text-xs text-[#575652] hover:text-[#141413] border border-[#DCDCD6] hover:border-[#141413] bg-white rounded-md transition-colors cursor-pointer"
            >
              Akhiri
            </button>
            <motion.button
              type="button"
              onClick={() => {
                onSetShowingPicker(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_TACTILE}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
            >
              <span>Lanjutkan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      )}

      {/* Hairline-Divided 5 UAS Year Modules */}
      <div className="mt-6 border-t border-[#141413]">
        {SIMULATION_MODULES.map((mod) => {
          const isDone = completedSimulations.has(mod.id);
          const isInProgress = session?.moduleId === mod.id;

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleOpenModule(mod)}
              className="w-full text-left py-5 px-2 -mx-2 border-b border-[#E5E5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-[#F5F5F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3F3E3A]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#76756F] tabular-nums shrink-0">
                    {mod.yearLabel}
                  </span>
                  <h2 className="font-serif text-[20px] font-medium text-[#141413] tracking-tight">
                    {mod.title}
                  </h2>
                </div>
                <p className="text-xs text-[#76756F] mt-1 sm:pl-[82px]">
                  {mod.subtitle} · {mod.totalPointsLabel} · {mod.durationMinutes} menit
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 sm:pl-4">
                {isInProgress && (
                  <span className="font-mono text-[11px] text-[#141413] bg-[#EFEFEA] px-2 py-0.5 rounded">
                    Aktif
                  </span>
                )}
                {isDone && !isInProgress && (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#575652]">
                    <Check className="w-3.5 h-3.5 text-[#141413]" />
                    <span>Selesai</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] group-hover:translate-x-0.5 transition-transform">
                  <span>{isInProgress ? 'Lanjutkan' : 'Mulai'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface ActiveSimulationRunnerProps {
  module: SimulationExamModule;
  session: SimulationSessionState;
  onUpdateSession: (
    updater:
      | SimulationSessionState
      | null
      | ((prev: SimulationSessionState | null) => SimulationSessionState | null)
  ) => void;
  completedQuestions: ReadonlySet<string>;
  flaggedQuestions: ReadonlySet<string>;
  onToggleQuestionDone: (questionId: string) => void;
  onToggleQuestionFlag: (questionId: string) => void;
  onMarkCompleted: () => void;
  onOpenPicker: () => void;
}

function ActiveSimulationRunner({
  module,
  session,
  onUpdateSession,
  completedQuestions,
  flaggedQuestions,
  onToggleQuestionDone,
  onToggleQuestionFlag,
  onMarkCompleted,
  onOpenPicker,
}: ActiveSimulationRunnerProps) {
  const resolvedQuestions = useMemo(
    () =>
      resolveSimulationQuestions(
        module,
        PRACTICE_QUESTION_MAP,
        PRACTICE_MATERI_MAP
      ),
    [module]
  );

  const safeIndex = clampIndex(session.currentIndex, resolvedQuestions.length);
  const activeEntry = resolvedQuestions[safeIndex];
  const peekedSet = useMemo(() => new Set(session.peekedIds), [session.peekedIds]);

  const setCurrentIndex = (nextIndex: number) => {
    const clamped = clampIndex(nextIndex, resolvedQuestions.length);
    onUpdateSession((prev) =>
      prev ? { ...prev, currentIndex: clamped } : prev
    );
  };

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        setCurrentIndex(safeIndex - 1);
      } else if (e.key === 'ArrowRight' && safeIndex < resolvedQuestions.length - 1) {
        e.preventDefault();
        setCurrentIndex(safeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, resolvedQuestions.length]);

  const navigatorItems: NavigatorQuestionItem[] = useMemo(
    () =>
      resolvedQuestions.map(({ examNumber, question, materi }) => ({
        id: question.id,
        label: examNumber,
        topicLabel: materi ? `${materi.number} · ${materi.title}` : undefined,
        points: question.points,
        isDone: completedQuestions.has(question.id),
        isFlagged: flaggedQuestions.has(question.id),
      })),
    [resolvedQuestions, completedQuestions, flaggedQuestions]
  );

  if (!activeEntry) return null;

  const { examNumber, question, materi } = activeEntry;
  const isDone = completedQuestions.has(question.id);
  const isFlagged = flaggedQuestions.has(question.id);
  const isSolutionVisible = peekedSet.has(question.id);
  const hasPrev = safeIndex > 0;
  const hasNext = safeIndex < resolvedQuestions.length - 1;

  const handleTogglePeek = (questionId: string) => {
    onUpdateSession((prev) => {
      if (!prev) return prev;
      const exists = prev.peekedIds.includes(questionId);
      const nextPeeked = exists
        ? prev.peekedIds.filter((id) => id !== questionId)
        : [...prev.peekedIds, questionId];
      return { ...prev, peekedIds: nextPeeked };
    });
  };

  const handleFinishAndReview = () => {
    onUpdateSession((prev) =>
      prev
        ? {
            ...prev,
            isRunning: false,
            isReviewMode: true,
            peekedIds: resolvedQuestions.map((r) => r.question.id),
          }
        : prev
    );
    onMarkCompleted();
  };

  const handleRestartExam = () => {
    onUpdateSession(createInitialSimulationSession(module));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleRunning = () => {
    onUpdateSession((prev) =>
      prev && !prev.isReviewMode ? { ...prev, isRunning: !prev.isRunning } : prev
    );
  };

  const handleResetTimer = () => {
    onUpdateSession((prev) =>
      prev
        ? { ...prev, secondsLeft: module.durationMinutes * 60, isRunning: false }
        : prev
    );
  };

  const handleToggleShowTopics = () => {
    onUpdateSession((prev) =>
      prev ? { ...prev, showTopics: !prev.showTopics } : prev
    );
  };

  const handleMarkDoneAndNext = () => {
    if (!isDone) {
      onToggleQuestionDone(question.id);
    }
    if (hasNext) {
      setCurrentIndex(safeIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
    >
      {/* Top Exam Control Bar */}
      <div className="pb-4 border-b border-[#E5E5E0] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenPicker}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#575652] hover:text-[#141413] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Daftar Modul</span>
          </button>
          <span className="text-[#DCDCD6] select-none">/</span>
          <h2 className="font-serif text-[17px] sm:text-lg font-medium text-[#141413] truncate">
            {module.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quiet Monospace Countdown Timer */}
          <div className="inline-flex items-center gap-1.5 px-2.5 h-8 bg-[#F2F1EC] rounded-md">
            <span
              className={`font-mono text-xs tabular-nums ${
                session.secondsLeft === 0
                  ? 'text-[#141413] font-semibold'
                  : 'text-[#262523]'
              }`}
            >
              {formatExamTimer(session.secondsLeft)}
            </span>
            {!session.isReviewMode && (
              <>
                <button
                  type="button"
                  onClick={handleToggleRunning}
                  aria-label={session.isRunning ? 'Jeda timer' : 'Lanjutkan timer'}
                  title={session.isRunning ? 'Jeda' : 'Lanjut'}
                  className="w-5 h-5 flex items-center justify-center text-[#575652] hover:text-[#141413] cursor-pointer"
                >
                  {session.isRunning ? (
                    <Pause className="w-3 h-3" />
                  ) : (
                    <Play className="w-3 h-3" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  aria-label="Reset timer"
                  title="Reset timer"
                  className="w-5 h-5 flex items-center justify-center text-[#575652] hover:text-[#141413] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </>
            )}
          </div>

          {session.isReviewMode ? (
            <motion.button
              type="button"
              onClick={handleRestartExam}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_TACTILE}
              className="h-8 px-3 text-xs font-medium text-[#141413] border border-[#DCDCD6] hover:border-[#141413] bg-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Ulangi Simulasi
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={handleFinishAndReview}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_TACTILE}
              className="h-8 px-3.5 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Selesai &amp; Buka Kunci
            </motion.button>
          )}
        </div>
      </div>

      {/* 2-Column Exam Layout: Single Question + Sidebar Navigator with Materi Topics */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-start gap-8">
        <div className="flex-1 min-w-0">
          {/* Mobile Question Selector */}
          <QuestionNavigator
            variant="mobile"
            title="Daftar Soal UAS"
            items={navigatorItems}
            currentIndex={safeIndex}
            onSelectIndex={(idx) => {
              setCurrentIndex(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            showTopics={session.showTopics}
            onToggleShowTopics={handleToggleShowTopics}
          />

          {/* Attached Exam Reference Formulas (if this UAS sheet includes them) */}
          {module.attachedFormulas && (
            <div className="mb-5 px-4 py-3 bg-[#F7F7F4] border-l-2 border-[#141413]">
              <ContentBlocks blocks={module.attachedFormulas} compact />
            </div>
          )}

          {/* Review Mode Banner */}
          {session.isReviewMode && (
            <div className="mb-4 px-3.5 py-2.5 bg-[#F7F7F4] border border-[#E2E1DC] rounded-md text-xs text-[#575652]">
              Mode koreksi aktif · Cocokkan hasil kertasmu dengan solusi di bawah dan tandai soal yang sudah dikuasai.
            </div>
          )}

          {/* Active Single Exam Question Paper */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={question.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
              className="border-t border-[#141413] pt-5 pb-6"
            >
              {/* Header + Per-Question Flag & Done Controls */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="font-mono text-base font-semibold text-[#141413] tabular-nums">
                      {examNumber}
                    </span>
                    <span className="font-mono text-xs text-[#76756F] tabular-nums">
                      Soal {safeIndex + 1} dari {resolvedQuestions.length}
                    </span>
                    <span className="font-mono text-xs text-[#76756F] tabular-nums">
                      · {question.points} poin
                    </span>
                  </div>
                  <p className="text-xs text-[#76756F] mt-1">
                    {session.showTopics && materi ? (
                      <>
                        Materi {materi.number}: {materi.title}{' '}
                        <span className="text-[#8A8982]">(Bank Soal {question.code})</span>
                      </>
                    ) : (
                      <span>Bank Soal {question.code}</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    onClick={() => onToggleQuestionFlag(question.id)}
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
                    onClick={() => onToggleQuestionDone(question.id)}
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
                <ContentBlocks blocks={question.prompt} />
              </div>

              {/* Solution Disclosure */}
              <div className="mt-6 pt-4 border-t border-[#ECECE7]">
                <button
                  type="button"
                  onClick={() => handleTogglePeek(question.id)}
                  aria-expanded={isSolutionVisible}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#76756F] hover:text-[#141413] transition-colors cursor-pointer"
                >
                  <motion.span
                    animate={{ rotate: isSolutionVisible ? 180 : 0 }}
                    transition={SPRING_TACTILE}
                    className="inline-flex"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </motion.span>
                  <span>
                    {isSolutionVisible
                      ? 'Sembunyikan Solusi'
                      : session.isReviewMode
                      ? 'Lihat Solusi'
                      : 'Intip Solusi'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isSolutionVisible && (
                    <motion.div
                      key={`sim-sol-${question.id}`}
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
                        <ContentBlocks blocks={question.solution} compact />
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
                setCurrentIndex(safeIndex - 1);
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
              {safeIndex + 1} / {resolvedQuestions.length}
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
                    setCurrentIndex(safeIndex + 1);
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
            ) : !session.isReviewMode ? (
              <motion.button
                type="button"
                onClick={handleFinishAndReview}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
              >
                <span>Selesai &amp; Buka Kunci</span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={onOpenPicker}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
              >
                <span>Daftar Modul</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Desktop Sticky Sidebar Question Navigator with Materi Topic Labels */}
        <QuestionNavigator
          variant="desktop"
          title="Daftar Soal UAS"
          items={navigatorItems}
          currentIndex={safeIndex}
          onSelectIndex={(idx) => {
            setCurrentIndex(idx);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          showTopics={session.showTopics}
          onToggleShowTopics={handleToggleShowTopics}
        />
      </div>
    </motion.div>
  );
}
