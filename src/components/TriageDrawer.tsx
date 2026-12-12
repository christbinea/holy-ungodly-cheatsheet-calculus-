import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_TOPICS, TRIAGE_WIZARD_STEPS } from '../data/integralHandbook';
import type { TriageRecommendation, TriageStepId, TriageWizardChoice } from '../types/calculus';
import { EASE_EDITORIAL, SPRING_DRAWER, SPRING_TACTILE } from '../utils/motion';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

interface TriageDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToTopic: (topicId: string) => void;
}

const MAIN_STEP_IDS: TriageStepId[] = ['step-1', 'step-2', 'step-3', 'step-4', 'step-5'];

interface WizardEntry {
  stepId: TriageStepId;
  choiceLabel: string;
}

const STEP_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -14 : 14,
  }),
};

export function TriageDrawer({ isOpen, onClose, onJumpToTopic }: TriageDrawerProps) {
  const [currentStepId, setCurrentStepId] = useState<TriageStepId>('step-1');
  const [history, setHistory] = useState<WizardEntry[]>([]);
  const [recommendation, setRecommendation] = useState<TriageRecommendation | null>(null);
  const [direction, setDirection] = useState<number>(1);

  const topicMap = useMemo(() => {
    const map = new Map(ALL_TOPICS.map((t) => [t.id, t]));
    return map;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const currentStep = TRIAGE_WIZARD_STEPS[currentStepId];
  const activeStepNumber = currentStep.stepNumber;
  const recommendedTopic = recommendation
    ? topicMap.get(recommendation.targetTopicId) ?? null
    : null;

  const handleReset = () => {
    setDirection(-1);
    setCurrentStepId('step-1');
    setHistory([]);
    setRecommendation(null);
  };

  const handleSelectChoice = (choice: TriageWizardChoice) => {
    setDirection(1);
    if (choice.recommendation) {
      setHistory((prev) => [...prev, { stepId: currentStepId, choiceLabel: choice.label }]);
      setRecommendation(choice.recommendation);
      return;
    }
    if (choice.nextStepId) {
      setHistory((prev) => [...prev, { stepId: currentStepId, choiceLabel: choice.label }]);
      setCurrentStepId(choice.nextStepId);
    }
  };

  const handleSkipToNext = () => {
    if (!currentStep.skipNextStepId) {
      handleReset();
      return;
    }
    setDirection(1);
    setHistory((prev) => [
      ...prev,
      { stepId: currentStepId, choiceLabel: `Lewati Langkah ${currentStep.stepNumber}` },
    ]);
    setCurrentStepId(currentStep.skipNextStepId);
  };

  const handleBack = () => {
    setDirection(-1);
    if (recommendation) {
      const last = history[history.length - 1];
      setRecommendation(null);
      setHistory((prev) => prev.slice(0, -1));
      if (last) setCurrentStepId(last.stepId);
      return;
    }
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCurrentStepId(last.stepId);
  };

  const handleJumpDirectStep = (targetStepId: TriageStepId) => {
    const targetNum = TRIAGE_WIZARD_STEPS[targetStepId].stepNumber;
    setDirection(recommendation !== null || targetNum < activeStepNumber ? -1 : 1);
    setRecommendation(null);
    setCurrentStepId(targetStepId);
    const targetIdx = MAIN_STEP_IDS.indexOf(targetStepId);
    if (targetIdx <= 0) {
      setHistory([]);
    } else {
      setHistory(
        MAIN_STEP_IDS.slice(0, targetIdx).map((sid, idx) => ({
          stepId: sid,
          choiceLabel: `Lewati Langkah ${idx + 1}`,
        }))
      );
    }
  };

  const viewKey = recommendation ? `result-${recommendation.targetTopicId}` : currentStepId;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="triage-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex justify-end bg-[#141413]/30 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="triage-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="triage-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0, transition: SPRING_DRAWER }}
            exit={{ x: '100%', transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            className="w-full max-w-xl h-full bg-[#FCFCFB] border-l border-[#E5E5E0] flex flex-col shadow-xl"
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-[#E5E5E0] flex items-center justify-between gap-4">
              <div>
                <h2 id="triage-drawer-title" className="font-serif text-xl font-medium text-[#141413]">
                  Cek Metode Integral
                </h2>
                <p className="text-xs text-[#6B6A64] mt-0.5">
                  Jawab satu per satu sesuai ciri soal yang ada di depanmu.
                </p>
              </div>
              <motion.button
                type="button"
                onClick={onClose}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_TACTILE}
                aria-label="Tutup panel Cek Metode"
                className="w-10 h-10 flex items-center justify-center rounded-md text-[#575652] hover:text-[#141413] hover:bg-[#F0EFEA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A]"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Crisp 5-Step Progress Indicator */}
            <div className="px-6 py-3.5 border-b border-[#ECECE7] bg-[#F8F8F5]">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono text-[11px] text-[#575652] tabular-nums">
                  {recommendation
                    ? 'Hasil Rekomendasi'
                    : `Langkah ${activeStepNumber} dari 5 · ${currentStep.shortLabel}`}
                </span>
                {(history.length > 0 || recommendation) && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B6A64] hover:text-[#141413] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Ulangi</span>
                  </button>
                )}
              </div>

              <div
                className="grid grid-cols-5 gap-1.5"
                role="tablist"
                aria-label="Tahapan Cek Metode"
              >
                {MAIN_STEP_IDS.map((sid, idx) => {
                  const stepNum = idx + 1;
                  const isDone = recommendation !== null || stepNum < activeStepNumber;
                  const isCurrent = recommendation === null && stepNum === activeStepNumber;
                  const stepObj = TRIAGE_WIZARD_STEPS[sid];

                  return (
                    <button
                      key={sid}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => handleJumpDirectStep(sid)}
                      title={`Langkah ${stepNum}: ${stepObj.shortLabel}`}
                      className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] rounded-xs"
                    >
                      <div className="h-1 rounded-full bg-[#E2E1DC] overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{
                            scaleX: isCurrent || isDone ? 1 : 0,
                            backgroundColor: isCurrent ? '#141413' : '#8A8982',
                          }}
                          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                          style={{ transformOrigin: 'left center' }}
                          className="h-full w-full rounded-full"
                        />
                      </div>
                      <span
                        className={`block mt-1 font-mono text-[10px] tabular-nums truncate transition-colors ${
                          isCurrent
                            ? 'text-[#141413] font-semibold'
                            : 'text-[#76756F] group-hover:text-[#141413]'
                        }`}
                      >
                        0{stepNum}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Single-Step / Result Body with Directional Choreography */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-5">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={viewKey}
                  custom={direction}
                  variants={STEP_SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                >
                  {recommendation ? (
                    <div className="space-y-4">
                      {/* Trail breadcrumb */}
                      {history.length > 0 && (
                        <p className="font-mono text-[11px] text-[#76756F]">
                          {history
                            .map((h) => `L${TRIAGE_WIZARD_STEPS[h.stepId].stepNumber}`)
                            .join(' → ')}{' '}
                          → Hasil
                        </p>
                      )}

                      {/* Monochrome Editorial Recommendation Card */}
                      <div className="p-5 rounded-md bg-[#F3F3EE] border border-[#DDDCD6] space-y-4">
                        <div>
                          <p className="font-mono text-[11px] text-[#6B6A64] uppercase tracking-wider">
                            Metode yang Tepat
                          </p>
                          <h3 className="font-serif text-[22px] leading-snug font-medium text-[#141413] mt-1">
                            {recommendation.targetMethodLabel}
                          </h3>
                        </div>

                        {recommendedTopic && (
                          <div className="px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded text-[13.5px] text-[#141413] math-scroll">
                            <MathTex math={recommendedTopic.canonicalLatex} />
                          </div>
                        )}

                        <p className="text-[13.5px] text-[#262523] leading-relaxed">
                          <RichMathText text={recommendation.actionNote} />
                        </p>

                        <div className="pt-3 border-t border-[#E2E1DC] text-xs text-[#4A4945] leading-relaxed">
                          <span className="font-semibold text-[#141413]">Langkah pertama · </span>
                          <RichMathText text={recommendation.firstMove} />
                        </div>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.985 }}
                          transition={SPRING_TACTILE}
                          onClick={() => {
                            onJumpToTopic(recommendation.targetTopicId);
                            handleReset();
                            onClose();
                          }}
                          className="w-full justify-center inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#262523] hover:bg-[#141413] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F3E3A]"
                        >
                          <span>Buka {recommendation.targetMethodLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {/* Current Step Question */}
                      <div className="mb-5">
                        <h3 className="font-serif text-[20px] leading-snug font-medium text-[#141413] text-balance">
                          <RichMathText text={currentStep.question} />
                        </h3>
                        <p className="text-xs text-[#6B6A64] leading-relaxed mt-1.5">
                          <RichMathText text={currentStep.hint} />
                        </p>
                      </div>

                      {/* Clean Clickable Choice Cards */}
                      <div className="space-y-2">
                        {currentStep.choices.map((choice) => (
                          <motion.button
                            key={choice.id}
                            type="button"
                            whileTap={{ scale: 0.99 }}
                            transition={SPRING_TACTILE}
                            onClick={() => handleSelectChoice(choice)}
                            className="w-full text-left px-4 py-3.5 bg-white border border-[#E2E1DC] hover:border-[#141413] hover:bg-[#F7F7F4] rounded-md flex items-center justify-between gap-3 group transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A]"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-[13.5px] font-medium text-[#141413] leading-relaxed">
                                <RichMathText text={choice.label} />
                              </p>
                              {choice.exampleLatex && (
                                <div className="mt-1.5 text-xs text-[#575652]">
                                  <MathTex math={choice.exampleLatex} />
                                </div>
                              )}
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#9B9A93] group-hover:text-[#141413] shrink-0 transition-transform group-hover:translate-x-0.5" />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sticky Bottom Navigation Bar */}
            <div className="px-6 py-3.5 border-t border-[#E5E5E0] bg-[#FCFCFB] flex items-center justify-between gap-3">
              {history.length > 0 || recommendation ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_TACTILE}
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4945] hover:text-[#141413] hover:bg-[#F2F1EC] rounded-md transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Kembali</span>
                </motion.button>
              ) : (
                <span className="text-[11px] text-[#76756F]">
                  Pilih salah satu atau lanjut
                </span>
              )}

              {recommendation ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_TACTILE}
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141413] border border-[#D4D3CC] hover:border-[#141413] rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Cek Soal Lain</span>
                </motion.button>
              ) : currentStep.skipNextStepId ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  onClick={handleSkipToNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#262523] hover:bg-[#141413] rounded-md transition-colors cursor-pointer"
                >
                  <span>{currentStep.skipLabel ?? 'Lanjut'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_TACTILE}
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141413] border border-[#D4D3CC] hover:border-[#141413] rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulangi dari Langkah 1</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
