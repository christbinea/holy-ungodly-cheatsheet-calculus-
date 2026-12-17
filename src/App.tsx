import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ALL_TOPICS, HANDBOOK_PARTS } from './data/integralHandbook';
import { ALL_PRACTICE_QUESTIONS, SIMULATION_MODULES } from './data/practiceBank';
import type { PartId } from './types/calculus';
import type {
  AppMode,
  PracticeSessionState,
  SimulationSessionState,
} from './types/practice';
import { SavedFormulasPanel } from './components/FormulaLookupTable';
import { IndexRail } from './components/IndexRail';
import { PracticeView } from './components/PracticeView';
import { QuickFlowSection } from './components/QuickFlowSection';
import { RichMathText } from './components/RichMathText';
import { SimulationView } from './components/SimulationView';
import { TopBar } from './components/TopBar';
import { TopicRow } from './components/TopicRow';
import { TriageDrawer } from './components/TriageDrawer';
import {
  collectAllLookupFormulas,
  filterSavedFormulas,
  filterTopics,
  getDisclosureSummary,
  groupTopicsByPart,
  parseSavedTopicIds,
  toggleSetItem,
  type FilterScope,
} from './utils/cheatsheet';
import { parseSimulationSession } from './utils/practice';
import {
  ACCORDION_TRANSITION,
  ACCORDION_VARIANTS,
  EASE_EDITORIAL,
  SPRING_TACTILE,
} from './utils/motion';

const STORAGE_KEY = 'holy-cheatsheet-calculus:saved-topics:v1';
const FORMULA_STORAGE_KEY = 'holy-cheatsheet-calculus:saved-formulas:v1';
const PRACTICE_STORAGE_KEY = 'holy-cheatsheet-calculus:practice-completed:v1';
const FLAGGED_STORAGE_KEY = 'holy-cheatsheet-calculus:practice-flagged:v1';
const SIM_STORAGE_KEY = 'holy-cheatsheet-calculus:sim-completed:v1';
const SIM_SESSION_STORAGE_KEY = 'holy-cheatsheet-calculus:sim-session:v1';

const PART_IDS = new Set<string>(HANDBOOK_PARTS.map((p) => p.id));

function isPartId(value: string): value is PartId {
  return PART_IDS.has(value);
}

export default function App() {
  const validTopicIds = useMemo(() => new Set(ALL_TOPICS.map((t) => t.id)), []);
  const allLookupFormulas = useMemo(() => collectAllLookupFormulas(ALL_TOPICS), []);
  const validFormulaIds = useMemo(
    () => new Set(allLookupFormulas.map((item) => item.row.id)),
    [allLookupFormulas]
  );
  const topicToPartMap = useMemo(() => {
    const map = new Map<string, PartId>();
    for (const topic of ALL_TOPICS) {
      map.set(topic.id, topic.partId);
    }
    return map;
  }, []);

  const validQuestionIds = useMemo(
    () => new Set(ALL_PRACTICE_QUESTIONS.map((q) => q.id)),
    []
  );
  const validSimulationIds = useMemo(
    () => new Set(SIMULATION_MODULES.map((m) => m.id)),
    []
  );

  const [activeMode, setActiveMode] = useState<AppMode>('materi');
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<FilterScope>('all');
  // Every Bagian starts collapsed so the initial view is maximally compact
  const [expandedParts, setExpandedParts] = useState<Set<PartId>>(() => new Set());
  const [quickFlowOpen, setQuickFlowOpen] = useState(false);
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(() => new Set());
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(() => new Set());
  const [savedTopics, setSavedTopics] = useState<Set<string>>(() => {
    try {
      return parseSavedTopicIds(window.localStorage.getItem(STORAGE_KEY), validTopicIds);
    } catch {
      return new Set();
    }
  });
  const [savedFormulas, setSavedFormulas] = useState<Set<string>>(() => {
    try {
      return parseSavedTopicIds(window.localStorage.getItem(FORMULA_STORAGE_KEY), validFormulaIds);
    } catch {
      return new Set();
    }
  });
  const [completedQuestions, setCompletedQuestions] = useState<Set<string>>(() => {
    try {
      return parseSavedTopicIds(window.localStorage.getItem(PRACTICE_STORAGE_KEY), validQuestionIds);
    } catch {
      return new Set();
    }
  });
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(() => {
    try {
      return parseSavedTopicIds(window.localStorage.getItem(FLAGGED_STORAGE_KEY), validQuestionIds);
    } catch {
      return new Set();
    }
  });
  const [completedSimulations, setCompletedSimulations] = useState<Set<string>>(() => {
    try {
      return parseSavedTopicIds(window.localStorage.getItem(SIM_STORAGE_KEY), validSimulationIds);
    } catch {
      return new Set();
    }
  });
  const [practiceSession, setPracticeSession] = useState<PracticeSessionState>({
    target: null,
    currentIndex: 0,
  });
  const [simulationSession, setSimulationSession] = useState<SimulationSessionState | null>(() => {
    try {
      return parseSimulationSession(
        window.localStorage.getItem(SIM_SESSION_STORAGE_KEY),
        SIMULATION_MODULES,
        validQuestionIds
      );
    } catch {
      return null;
    }
  });
  const [showingSimPicker, setShowingSimPicker] = useState<boolean>(false);
  const [triageOpen, setTriageOpen] = useState(false);
  const [highlightedTopicId, setHighlightedTopicId] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  // Persist bookmarked topics to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedTopics]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedTopics]);

  // Persist bookmarked individual formulas to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(FORMULA_STORAGE_KEY, JSON.stringify([...savedFormulas]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedFormulas]);

  // Persist completed practice questions to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify([...completedQuestions]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [completedQuestions]);

  // Persist flagged practice questions to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(FLAGGED_STORAGE_KEY, JSON.stringify([...flaggedQuestions]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [flaggedQuestions]);

  // Persist completed UAS simulations to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify([...completedSimulations]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [completedSimulations]);

  // Persist active simulation session so switching tabs or reloading never resets it
  useEffect(() => {
    try {
      if (simulationSession) {
        window.localStorage.setItem(SIM_SESSION_STORAGE_KEY, JSON.stringify(simulationSession));
      } else {
        window.localStorage.removeItem(SIM_SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [simulationSession]);

  // Keep simulation timer ticking cleanly in App even if user checks Materi/Latihan
  const isSimTimerActive = Boolean(
    simulationSession && simulationSession.isRunning && !simulationSession.isReviewMode
  );
  useEffect(() => {
    if (!isSimTimerActive) return;
    const id = window.setInterval(() => {
      setSimulationSession((prev) => {
        if (!prev || !prev.isRunning || prev.isReviewMode) return prev;
        if (prev.secondsLeft <= 1) {
          return { ...prev, secondsLeft: 0, isRunning: false };
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isSimTimerActive]);

  // Clear highlight timer on unmount
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const isSearching = query.trim().length > 0;
  const totalSavedCount = savedTopics.size + savedFormulas.size;

  const filteredTopics = useMemo(
    () => filterTopics(ALL_TOPICS, { query, scope, savedIds: savedTopics }),
    [query, scope, savedTopics]
  );

  const filteredSavedFormulas = useMemo(
    () => filterSavedFormulas(allLookupFormulas, savedFormulas, query),
    [allLookupFormulas, savedFormulas, query]
  );

  const groupedAllTopics = useMemo(() => groupTopicsByPart(ALL_TOPICS), []);
  const groupedFilteredTopics = useMemo(() => groupTopicsByPart(filteredTopics), [filteredTopics]);

  const disclosureSummary = useMemo(
    () => getDisclosureSummary(expandedTopics.size, expandedSteps.size, ALL_TOPICS.length),
    [expandedTopics.size, expandedSteps.size]
  );

  const handleTogglePart = (partId: PartId) => {
    setExpandedParts((prev) => {
      const next = new Set(prev);
      if (next.has(partId)) {
        next.delete(partId);
      } else {
        next.add(partId);
      }
      return next;
    });
  };

  const handleSelectScope = (nextScope: FilterScope) => {
    setScope(nextScope);
    if (nextScope === 'saved') {
      const partsWithSaved = new Set<PartId>();
      for (const topic of ALL_TOPICS) {
        if (savedTopics.has(topic.id)) {
          partsWithSaved.add(topic.partId);
        }
      }
      if (partsWithSaved.size > 0) {
        setExpandedParts((prev) => new Set([...prev, ...partsWithSaved]));
      }
    } else if (nextScope !== 'all') {
      setExpandedParts((prev) => {
        const next = new Set(prev);
        next.add(nextScope);
        return next;
      });
    }
  };

  const handleToggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => toggleSetItem(prev, topicId));
  };

  const handleToggleSave = (topicId: string) => {
    setSavedTopics((prev) => toggleSetItem(prev, topicId));
  };

  const handleToggleSaveFormula = (formulaId: string) => {
    setSavedFormulas((prev) => toggleSetItem(prev, formulaId));
  };

  const handleToggleQuestionDone = (questionId: string) => {
    setCompletedQuestions((prev) => toggleSetItem(prev, questionId));
  };

  const handleToggleQuestionFlag = (questionId: string) => {
    setFlaggedQuestions((prev) => toggleSetItem(prev, questionId));
  };

  const handleResetPracticeProgress = () => {
    setCompletedQuestions(new Set());
  };

  const handleMarkSimulationCompleted = (moduleId: string) => {
    setCompletedSimulations((prev) => {
      if (prev.has(moduleId)) return prev;
      const next = new Set(prev);
      next.add(moduleId);
      return next;
    });
  };

  const handleToggleStep = (stepId: string) => {
    setExpandedSteps((prev) => toggleSetItem(prev, stepId));
  };

  const handleSetExampleSteps = (stepIds: string[], open: boolean) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev);
      for (const id of stepIds) {
        if (open) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  };

  const handleExpandAllVisible = () => {
    const visibleParts = HANDBOOK_PARTS.filter(
      (part) => groupedFilteredTopics[part.id].length > 0
    ).map((part) => part.id);
    setExpandedParts(new Set(visibleParts));
    if (scope === 'all' && !isSearching) {
      setQuickFlowOpen(true);
    }
  };

  const handleCollapseAll = () => {
    setExpandedParts(new Set());
    setQuickFlowOpen(false);
    setExpandedTopics(new Set());
    setExpandedSteps(new Set());
  };

  const handleNavigateSection = (sectionId: string) => {
    if (scope !== 'all' && sectionId !== 'alur-cepat' && scope !== sectionId) {
      setScope('all');
    }
    setQuery('');
    if (isPartId(sectionId)) {
      setExpandedParts((prev) => {
        const next = new Set(prev);
        next.add(sectionId);
        return next;
      });
    } else if (sectionId === 'alur-cepat') {
      setScope('all');
      setQuickFlowOpen(true);
    }
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleTogglePartFromRail = (partId: PartId) => {
    if (scope !== 'all' && scope !== partId) {
      setScope('all');
    }
    setQuery('');
    const willOpen = !expandedParts.has(partId);
    handleTogglePart(partId);
    if (willOpen) {
      window.requestAnimationFrame(() => {
        document.getElementById(partId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleJumpToTopic = (topicId: string) => {
    setActiveMode('materi');
    setQuery('');
    setScope('all');
    const parentPart = topicToPartMap.get(topicId);
    if (parentPart) {
      setExpandedParts((prev) => {
        const next = new Set(prev);
        next.add(parentPart);
        return next;
      });
    }
    setExpandedTopics((prev) => {
      const next = new Set(prev);
      next.add(topicId);
      return next;
    });

    setHighlightedTopicId(topicId);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedTopicId(null);
    }, 1800);

    window.requestAnimationFrame(() => {
      document.getElementById(`topic-${topicId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const hasExpandedAny = expandedParts.size > 0 || expandedTopics.size > 0 || quickFlowOpen;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#FCFCFB] text-[#141413]">
        <TopBar
          activeMode={activeMode}
          onSelectMode={setActiveMode}
          onOpenTriage={() => setTriageOpen(true)}
          hasActiveSimulation={Boolean(simulationSession && !simulationSession.isReviewMode)}
        />

        <main className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-20">
          <h1 className="sr-only">Holy Cheatsheet Calculus</h1>

          {activeMode === 'latihan' ? (
            <PracticeView
              session={practiceSession}
              onChangeSession={setPracticeSession}
              completedQuestions={completedQuestions}
              flaggedQuestions={flaggedQuestions}
              onToggleQuestionDone={handleToggleQuestionDone}
              onToggleQuestionFlag={handleToggleQuestionFlag}
              onResetProgress={handleResetPracticeProgress}
            />
          ) : activeMode === 'simulasi' ? (
            <SimulationView
              session={simulationSession}
              showingPicker={showingSimPicker}
              onSetShowingPicker={setShowingSimPicker}
              onUpdateSession={setSimulationSession}
              completedQuestions={completedQuestions}
              flaggedQuestions={flaggedQuestions}
              completedSimulations={completedSimulations}
              onToggleQuestionDone={handleToggleQuestionDone}
              onToggleQuestionFlag={handleToggleQuestionFlag}
              onMarkSimulationCompleted={handleMarkSimulationCompleted}
            />
          ) : (
            <>
              {/* Ultra-Compact Search & Filter Toolbar */}
              <section className="pb-5 border-b border-[#E5E5E0]">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {/* Instant Search */}
              <div className="relative flex-1 max-w-md">
                <label htmlFor="handbook-search" className="sr-only">
                  Cari metode, rumus, atau kata kunci integral
                </label>
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-[#8A8982] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="handbook-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari rumus atau metode (mis. sin x, csc, LIATE)…"
                  className="w-full h-10 pl-9 pr-9 text-sm bg-white border border-[#DCDCD6] rounded-md text-[#141413] placeholder:text-[#8A8982] focus:outline-none focus:border-[#141413] focus:ring-2 focus:ring-[#141413]/10 transition-colors"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded text-[#76756F] hover:text-[#141413] hover:bg-[#F2F1EC] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Minimal Scope Toggle: Semua & Tersimpan (with shared layoutId spring indicator) */}
              <div className="flex items-center justify-between sm:justify-end gap-2 sm:ml-auto">
                <div
                  role="group"
                  aria-label="Filter tampilan materi"
                  className="inline-flex items-center gap-1 p-1 bg-[#F2F1EC] rounded-md"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectScope('all')}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      scope === 'all'
                        ? 'text-[#141413]'
                        : 'text-[#575652] hover:text-[#141413]'
                    }`}
                  >
                    {scope === 'all' && (
                      <motion.span
                        layoutId="scope-active-indicator"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">Semua</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectScope('saved')}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      scope === 'saved'
                        ? 'text-[#141413]'
                        : 'text-[#575652] hover:text-[#141413]'
                    }`}
                  >
                    {scope === 'saved' && (
                      <motion.span
                        layoutId="scope-active-indicator"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Bookmark className="w-3 h-3" />
                      <span>Tersimpan</span>
                      <span className="font-mono text-[11px] tabular-nums opacity-75">
                        ({totalSavedCount})
                      </span>
                    </span>
                  </button>
                </div>

                {/* Global Compact / Expand Control */}
                {hasExpandedAny ? (
                  <motion.button
                    type="button"
                    onClick={handleCollapseAll}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_TACTILE}
                    className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4945] border border-[#DCDCD6] hover:border-[#141413] hover:text-[#141413] bg-white rounded-md transition-colors whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <ChevronsDownUp className="w-3.5 h-3.5" />
                    <span>Ringkas Semua</span>
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    onClick={handleExpandAllVisible}
                    disabled={filteredTopics.length === 0}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_TACTILE}
                    className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4945] border border-[#DCDCD6] hover:border-[#141413] hover:text-[#141413] disabled:opacity-40 bg-white rounded-md transition-colors whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <ChevronsUpDown className="w-3.5 h-3.5" />
                    <span>Buka Semua</span>
                  </motion.button>
                )}
              </div>
            </div>
          </section>

          {/* Main 2-Column Monograph Layout */}
          <div className="mt-6 flex items-start gap-10">
            <IndexRail
              groupedAllTopics={groupedAllTopics}
              expandedParts={expandedParts}
              isSearching={isSearching}
              expandedTopics={expandedTopics}
              savedTopics={savedTopics}
              disclosureSummary={disclosureSummary}
              onTogglePartFromRail={handleTogglePartFromRail}
              onJumpToTopic={handleJumpToTopic}
              onNavigateSection={handleNavigateSection}
            />

            <div className="flex-1 min-w-0">
              {/* Search / Filter Active Info Bar */}
              <AnimatePresence initial={false}>
                {(isSearching || scope !== 'all') && (
                  <motion.div
                    key="filter-info"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                    className="mb-5 pb-3 border-b border-[#ECECE7] flex items-center justify-between gap-4 text-xs text-[#575652]"
                  >
                    <span className="tabular-nums">
                      {scope === 'saved' ? (
                        <>
                          Menampilkan <strong className="text-[#141413]">{filteredSavedFormulas.length}</strong> rumus &{' '}
                          <strong className="text-[#141413]">{filteredTopics.length}</strong> topik tersimpan
                          {query.trim() ? ` untuk "${query.trim()}"` : ''}
                        </>
                      ) : (
                        <>
                          Menampilkan <strong className="text-[#141413]">{filteredTopics.length}</strong> dari {ALL_TOPICS.length} metode
                          {query.trim() ? ` untuk "${query.trim()}"` : ''}
                        </>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setScope('all');
                      }}
                      className="text-[#262523] hover:text-[#141413] font-medium underline underline-offset-4 decoration-[#B5B4AD] hover:decoration-[#141413] cursor-pointer whitespace-nowrap"
                    >
                      Tampilkan semua
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Saved Individual Formulas Lookup Panel (shown inside Tersimpan scope) */}
              {scope === 'saved' && filteredSavedFormulas.length > 0 && (
                <SavedFormulasPanel
                  items={filteredSavedFormulas}
                  onToggleSaveFormula={handleToggleSaveFormula}
                  onJumpToTopic={handleJumpToTopic}
                />
              )}

              {/* Empty State */}
              {filteredTopics.length === 0 && (scope !== 'saved' || filteredSavedFormulas.length === 0) ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="py-16 text-center border-b border-[#E5E5E0]"
                >
                  <p className="font-serif text-xl text-[#141413]">
                    {scope === 'saved' && query.trim() === ''
                      ? 'Belum ada rumus atau metode yang disimpan.'
                      : 'Tidak ada rumus atau metode yang cocok dengan pencarian ini.'}
                  </p>
                  <p className="text-sm text-[#6B6A64] mt-1.5 max-w-md mx-auto">
                    {scope === 'saved' && query.trim() === ''
                      ? 'Klik ikon pita simpan pada baris metode atau pada tiap baris rumus di tabel untuk menyusun lembar hafalan pribadimu.'
                      : 'Coba kata kunci lain seperti "sin", "csc", "parsial", "akar", "simetri", atau gunakan tombol Cek Metode.'}
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setScope('all');
                      }}
                      className="px-4 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] rounded-md transition-colors cursor-pointer"
                    >
                      Lihat Semua Metode
                    </button>
                    <button
                      type="button"
                      onClick={() => setTriageOpen(true)}
                      className="px-4 py-2 text-xs font-medium text-[#141413] border border-[#D4D3CC] hover:border-[#141413] rounded-md transition-colors cursor-pointer"
                    >
                      Buka Cek Metode
                    </button>
                  </div>
                </motion.div>
              ) : filteredTopics.length > 0 ? (
                <div className="border-t border-[#141413]">
                  {HANDBOOK_PARTS.map((part, partIdx) => {
                    const topicsInPart = groupedFilteredTopics[part.id];
                    if (topicsInPart.length === 0) return null;

                    const isPartOpen = isSearching || expandedParts.has(part.id);

                    return (
                      <motion.section
                        key={part.id}
                        id={part.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: partIdx * 0.045,
                          ease: EASE_EDITORIAL,
                        }}
                        className={`scroll-mt-20 border-b border-[#E5E5E0] transition-colors ${
                          isPartOpen ? 'pb-7' : ''
                        }`}
                      >
                        {/* Collapsible Editorial Bagian Header */}
                        <button
                          type="button"
                          onClick={() => handleTogglePart(part.id)}
                          aria-expanded={isPartOpen}
                          aria-controls={`part-panel-${part.id}`}
                          className="w-full text-left py-4 px-2 -mx-2 rounded-sm flex items-start sm:items-center justify-between gap-4 group hover:bg-[#F5F5F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3F3E3A]"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                              <span className="font-mono text-xs text-[#76756F] tabular-nums whitespace-nowrap shrink-0">
                                Bagian {part.number}
                              </span>
                              <h2 className="font-serif text-[21px] sm:text-2xl font-medium text-[#141413] group-hover:text-[#3F3E3A] tracking-tight transition-colors">
                                {part.title}
                              </h2>
                            </div>
                            <p className="text-[13.5px] text-[#575652] leading-relaxed mt-1 sm:pl-[74px]">
                              <RichMathText text={part.subtitle} />
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 pt-1 sm:pt-0">
                            <span className="text-xs font-mono text-[#76756F] tabular-nums whitespace-nowrap">
                              {topicsInPart.length} topik
                            </span>
                            <span className="w-7 h-7 rounded-md flex items-center justify-center text-[#575652] group-hover:text-[#141413] group-hover:bg-[#EAEAE4] transition-colors">
                              <motion.span
                                animate={{ rotate: isPartOpen ? 90 : 0 }}
                                transition={SPRING_TACTILE}
                                className="inline-flex"
                              >
                                <ChevronRight
                                  className={`w-4 h-4 ${isPartOpen ? 'text-[#141413]' : ''}`}
                                />
                              </motion.span>
                            </span>
                          </div>
                        </button>

                        {/* Topics inside Bagian — Smoothly unfolded when Bagian is opened */}
                        <AnimatePresence initial={false}>
                          {isPartOpen && (
                            <motion.div
                              key="part-panel"
                              id={`part-panel-${part.id}`}
                              initial="collapsed"
                              animate="expanded"
                              exit="collapsed"
                              variants={ACCORDION_VARIANTS}
                              transition={ACCORDION_TRANSITION}
                              className="overflow-hidden mt-1 border-t border-[#141413]"
                            >
                              {topicsInPart.map((topic) => (
                                <TopicRow
                                  key={topic.id}
                                  topic={topic}
                                  isExpanded={expandedTopics.has(topic.id)}
                                  isSaved={savedTopics.has(topic.id)}
                                  isHighlighted={highlightedTopicId === topic.id}
                                  expandedSteps={expandedSteps}
                                  savedFormulas={savedFormulas}
                                  onToggleExpand={handleToggleTopic}
                                  onToggleSave={handleToggleSave}
                                  onToggleSaveFormula={handleToggleSaveFormula}
                                  onToggleStep={handleToggleStep}
                                  onSetExampleSteps={handleSetExampleSteps}
                                />
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.section>
                    );
                  })}
                </div>
              ) : null}

              {/* Bagian 5: Alur Berpikir Cepat (collapsible just like Bagian 01-04) */}
              {scope === 'all' && query.trim() === '' && (
                <QuickFlowSection
                  isOpen={quickFlowOpen}
                  onToggle={() => setQuickFlowOpen((prev) => !prev)}
                  onOpenTriage={() => setTriageOpen(true)}
                  onJumpToTopic={handleJumpToTopic}
                />
              )}
            </div>
          </div>
            </>
          )}
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#E5E5E0] py-6">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#76756F]">
            <span>Holy Cheatsheet Calculus · Buku Petunjuk &amp; Bank Soal Kalkulus 1</span>
            <span>
              {activeMode === 'latihan'
                ? '15 Materi · 78 Soal Bank UAS & Kuis dengan Solusi'
                : activeMode === 'simulasi'
                ? '5 Paket UAS (2020/2021–2025/2026) · Latihan di Kertas'
                : 'Klik bagian untuk daftar metode · Klik metode untuk detail · Klik langkah untuk bedah aljabar'}
            </span>
          </div>
        </footer>

        <TriageDrawer
          isOpen={triageOpen}
          onClose={() => setTriageOpen(false)}
          onJumpToTopic={handleJumpToTopic}
        />
      </div>
    </MotionConfig>
  );
}
