import { useState } from 'react';
import { Bookmark, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { TopicEntry } from '../types/calculus';
import {
  ACCORDION_TRANSITION,
  ACCORDION_VARIANTS,
  EASE_EDITORIAL,
  SPRING_TACTILE,
  STEP_ACCORDION_TRANSITION,
} from '../utils/motion';
import { CalculusDiagram } from './CalculusDiagram';
import { FormulaLookupTable } from './FormulaLookupTable';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

interface TopicRowProps {
  topic: TopicEntry;
  isExpanded: boolean;
  isSaved: boolean;
  isHighlighted: boolean;
  expandedSteps: ReadonlySet<string>;
  savedFormulas: ReadonlySet<string>;
  onToggleExpand: (topicId: string) => void;
  onToggleSave: (topicId: string) => void;
  onToggleSaveFormula: (formulaId: string) => void;
  onToggleStep: (stepId: string) => void;
  onSetExampleSteps: (stepIds: string[], open: boolean) => void;
}

export function TopicRow({
  topic,
  isExpanded,
  isSaved,
  isHighlighted,
  expandedSteps,
  savedFormulas,
  onToggleExpand,
  onToggleSave,
  onToggleSaveFormula,
  onToggleStep,
  onSetExampleSteps,
}: TopicRowProps) {
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const currentExample = topic.examples[activeExampleIdx] ?? topic.examples[0];
  const allCurrentStepsOpen =
    currentExample != null &&
    currentExample.steps.every((st) => expandedSteps.has(st.id));

  return (
    <article
      id={`topic-${topic.id}`}
      data-topic-id={topic.id}
      className={`scroll-mt-20 border-b border-[#E5E5E0] transition-colors duration-200 ${
        isHighlighted ? 'bg-[#ECECE7]' : isExpanded ? 'bg-[#F7F7F4]' : 'bg-transparent'
      }`}
    >
      {/* LEVEL 1: Compact Big-Picture Row */}
      <div className="flex items-stretch">
        <button
          type="button"
          onClick={() => onToggleExpand(topic.id)}
          aria-expanded={isExpanded}
          aria-controls={`panel-${topic.id}`}
          className="flex-1 min-w-0 text-left py-3.5 pr-3 pl-1 sm:px-2 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-6 group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3F3E3A] rounded-sm"
        >
          {/* Left: Index + Title + 1-line Pattern Cue */}
          <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
            <span
              className={`font-mono text-xs tabular-nums pt-0.5 shrink-0 transition-colors ${
                isExpanded ? 'text-[#141413] font-semibold' : 'text-[#76756F]'
              }`}
            >
              {topic.code}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3
                  className={`text-[15px] font-semibold leading-snug transition-colors ${
                    isExpanded
                      ? 'text-[#141413]'
                      : 'text-[#141413] group-hover:text-[#4A4945]'
                  }`}
                >
                  {topic.title}
                </h3>
              </div>
              <p className="text-[13px] text-[#575652] leading-snug mt-0.5 line-clamp-2 lg:line-clamp-1">
                <RichMathText text={topic.patternCue} />
              </p>
            </div>
          </div>

          {/* Right: Compact Canonical Formula */}
          <div className="pl-7 lg:pl-0 lg:w-[320px] xl:w-[360px] shrink-0 lg:text-right overflow-hidden">
            <div className="text-[13px] text-[#2A2927] max-w-full overflow-x-auto whitespace-nowrap math-scroll">
              <MathTex math={topic.canonicalLatex} />
            </div>
          </div>
        </button>

        {/* Sibling Actions: Bookmark + Expand Affordance */}
        <div className="flex items-center gap-0.5 pr-1 shrink-0">
          <motion.button
            type="button"
            onClick={() => onToggleSave(topic.id)}
            whileTap={{ scale: 0.88 }}
            transition={SPRING_TACTILE}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Hapus simpanan ${topic.code} ${topic.title}` : `Simpan ${topic.code} ${topic.title}`}
            title={isSaved ? 'Hapus dari Tersimpan' : 'Simpan untuk diulang'}
            className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
              isSaved
                ? 'text-[#141413] hover:bg-[#E7E6E0]'
                : 'text-[#9B9A93] hover:text-[#141413] hover:bg-[#EFEFEA]'
            }`}
          >
            <motion.span
              animate={isSaved ? { scale: [1, 1.2, 1] } : { scale: 1 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="inline-flex"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={() => onToggleExpand(topic.id)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `Tutup detail ${topic.code} ${topic.title}` : `Buka detail ${topic.code} ${topic.title}`}
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#6B6A64] hover:text-[#141413] hover:bg-[#EFEFEA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A]"
          >
            <motion.span
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={SPRING_TACTILE}
              className="inline-flex"
            >
              <ChevronRight className={`w-4 h-4 ${isExpanded ? 'text-[#141413]' : ''}`} />
            </motion.span>
          </button>
        </div>
      </div>

      {/* LEVEL 2: Structured Method Breakdown & Worked Examples */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="topic-panel"
            id={`panel-${topic.id}`}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={ACCORDION_VARIANTS}
            transition={ACCORDION_TRANSITION}
            className="overflow-hidden border-t border-[#E8E7E2]"
          >
            <div className="pl-4 sm:pl-11 pr-2 sm:pr-5 pb-6 pt-3 space-y-6">
              {/* 2A. Kapan Dipakai — Crisp Indexed Editorial Checklist with Real Inline KaTeX */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="text-xs font-semibold tracking-wide text-[#575652]">
                    Kapan Dipakai
                  </h4>
                  {topic.shortSubtitle && (
                    <span className="text-xs text-[#76756F] hidden sm:inline">
                      {topic.shortSubtitle}
                    </span>
                  )}
                </div>
                <ol className="bg-white border border-[#E2E1DC] rounded-md divide-y divide-[#EFEFEA]">
                  {topic.recognitionCues.map((cue, idx) => (
                    <li
                      key={idx}
                      className="px-4 py-2.5 flex items-baseline gap-3.5 text-[13.5px] text-[#262523] leading-relaxed"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#8A8982] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1 min-w-0">
                        <RichMathText text={cue} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 2A-2. Langkah Pengerjaan Universal (Numbered 2-Column Playbook) */}
              {topic.universalSteps && topic.universalSteps.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-xs font-semibold tracking-wide text-[#575652]">
                      Langkah Pengerjaan Universal
                    </h4>
                    <span className="font-mono text-[11px] text-[#8A8982] tabular-nums">
                      {topic.universalSteps.length} langkah
                    </span>
                  </div>
                  <ol className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E2E1DC] border border-[#E2E1DC] rounded-md overflow-hidden">
                    {topic.universalSteps.map((step, idx) => (
                      <li
                        key={idx}
                        className="bg-white px-4 py-3.5 flex items-start gap-3.5"
                      >
                        <span className="w-6 h-6 rounded-[4px] bg-[#141413] text-[#FCFCFB] font-mono text-[11px] font-semibold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-semibold text-[#141413] leading-snug">
                            <RichMathText text={step.title} />
                          </p>
                          <p className="text-[12.5px] text-[#4A4945] leading-relaxed mt-1">
                            <RichMathText text={step.detail} />
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* 2B. Klasifikasi & Rumus Inti (when not superseded by Lookup Tables) */}
              {topic.classifications.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold tracking-wide text-[#575652]">
                    Klasifikasi & Rumus Inti
                  </h4>
                  <div className="border border-[#E2E1DC] rounded-md bg-white divide-y divide-[#ECECE7] overflow-hidden">
                    {topic.classifications.map((row, idx) => (
                      <div
                        key={idx}
                        className="px-4 py-3 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                      >
                        <div className="md:col-span-3">
                          <span className="text-[13px] font-semibold text-[#141413]">
                            <RichMathText text={row.caseLabel} />
                          </span>
                          {row.conditionLatex && (
                            <div className="text-xs text-[#575652] mt-1 max-w-full overflow-x-auto math-scroll">
                              <MathTex math={row.conditionLatex} />
                            </div>
                          )}
                          {row.conditionText && (
                            <p className="text-xs text-[#575652] mt-0.5">
                              <RichMathText text={row.conditionText} />
                            </p>
                          )}
                        </div>
                        <div className="md:col-span-4 min-w-0">
                          {row.actionLatex && (
                            <div className="text-[13px] text-[#141413] font-medium max-w-full overflow-x-auto math-scroll">
                              <MathTex math={row.actionLatex} />
                            </div>
                          )}
                        </div>
                        <div className="md:col-span-5">
                          <p className="text-[13px] text-[#4A4945] leading-relaxed">
                            <RichMathText text={row.actionText} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2B-alt. Structured Scannable Formula Lookup Tables (Individually Saveable) */}
              {topic.lookupTables && topic.lookupTables.length > 0 && (
                <div className="space-y-5">
                  {topic.lookupTables.map((table) => (
                    <FormulaLookupTable
                      key={table.id}
                      table={table}
                      savedFormulas={savedFormulas}
                      onToggleSaveFormula={onToggleSaveFormula}
                    />
                  ))}
                </div>
              )}

              {/* Optional Minimalist Geometric Diagram */}
              {topic.diagram && <CalculusDiagram kind={topic.diagram} />}

              {/* Optional Exam Pitfall Note (clean hairline container, pure neutral stone) */}
              {topic.examTip && (
                <div className="px-4 py-3 rounded-md bg-[#EFEFEA] border border-[#DDDCD6] text-[13px] text-[#2A2927] leading-relaxed">
                  <span className="font-semibold text-[#141413]">Catatan Ujian · </span>
                  <RichMathText text={topic.examTip} />
                </div>
              )}

              {/* 2C. Worked Examples with Level 3 Clickable Steps */}
              {currentExample && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="text-xs font-semibold tracking-wide text-[#575652]">
                        Contoh Soal & Langkah
                      </h4>
                      {topic.examples.length > 1 && (
                        <div
                          role="tablist"
                          aria-label={`Pilihan contoh soal ${topic.title}`}
                          className="flex flex-wrap items-center gap-1 p-0.5 bg-[#EAEAE4] rounded-md max-w-full"
                        >
                          {topic.examples.map((ex, idx) => {
                            const active = idx === activeExampleIdx;
                            return (
                              <button
                                key={ex.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveExampleIdx(idx)}
                                className={`relative px-2.5 py-1 text-xs font-medium rounded-[4px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                                  active
                                    ? 'text-[#141413]'
                                    : 'text-[#575652] hover:text-[#141413]'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId={`example-tab-${topic.id}`}
                                    transition={SPRING_TACTILE}
                                    className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                                  />
                                )}
                                <span className="relative z-10">
                                  <RichMathText text={ex.label} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSetExampleSteps(
                          currentExample.steps.map((s) => s.id),
                          !allCurrentStepsOpen
                        )
                      }
                      className="text-xs font-medium text-[#3F3E3A] hover:text-[#141413] underline underline-offset-4 decoration-[#B5B4AD] hover:decoration-[#141413] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#3F3E3A] rounded-sm"
                    >
                      {allCurrentStepsOpen ? 'Ringkas semua langkah' : 'Bedah semua langkah'}
                    </button>
                  </div>

                  {/* Problem & Final Answer Strip */}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentExample.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                      className="bg-white border border-[#E2E1DC] rounded-md overflow-hidden"
                    >
                      <div className="px-4 py-3.5 border-b border-[#ECECE7] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs text-[#6B6A64]">
                            <RichMathText text={`${currentExample.label} · ${currentExample.summaryHint}`} />
                          </div>
                          <div className="mt-1.5 text-[15px] text-[#141413] max-w-full overflow-x-auto math-scroll">
                            <MathTex math={currentExample.problemLatex} />
                          </div>
                        </div>
                        <div className="sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F0EFEA] max-w-full overflow-x-auto math-scroll">
                          <span className="block text-[11px] font-mono text-[#76756F]">Hasil Akhir</span>
                          <div className="mt-0.5 text-[14px] font-semibold text-[#141413]">
                            <MathTex math={currentExample.answerLatex} />
                          </div>
                        </div>
                      </div>

                      {/* LEVEL 3: Interactive Step-by-Step Rows */}
                      <div className="divide-y divide-[#EFEFEA]">
                        {currentExample.steps.map((step, sIdx) => {
                          const stepOpen = expandedSteps.has(step.id);
                          const stepNum = String(sIdx + 1).padStart(2, '0');

                          return (
                            <div
                              key={step.id}
                              className={`transition-colors duration-150 ${
                                stepOpen ? 'bg-[#F5F5F1]' : 'bg-white'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onToggleStep(step.id)}
                                aria-expanded={stepOpen}
                                aria-controls={`step-detail-${step.id}`}
                                className="w-full text-left px-4 py-3 flex items-start gap-3 group cursor-pointer hover:bg-[#F5F5F1] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3F3E3A]"
                              >
                                <span className="font-mono text-xs tabular-nums text-[#76756F] pt-0.5 shrink-0">
                                  {stepNum}
                                </span>

                                <div className="flex-1 min-w-0">
                                  <p className="text-[13px] font-medium text-[#141413] group-hover:text-[#4A4945] transition-colors">
                                    <RichMathText text={step.title} />
                                  </p>
                                  <div className="mt-1.5 text-[13.5px] text-[#262523] max-w-full overflow-x-auto math-scroll">
                                    <MathTex math={step.math} />
                                  </div>
                                </div>

                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B6A64] group-hover:text-[#141413] shrink-0 pt-0.5 whitespace-nowrap">
                                  <span>{stepOpen ? 'Tutup' : 'Rincian'}</span>
                                  <motion.span
                                    animate={{ rotate: stepOpen ? 90 : 0 }}
                                    transition={SPRING_TACTILE}
                                    className="inline-flex"
                                  >
                                    <ChevronRight className={`w-3.5 h-3.5 ${stepOpen ? 'text-[#141413]' : ''}`} />
                                  </motion.span>
                                </span>
                              </button>

                              {/* Level 3 Deep Breakdown Panel */}
                              <AnimatePresence initial={false}>
                                {stepOpen && (
                                  <motion.div
                                    key="step-detail"
                                    id={`step-detail-${step.id}`}
                                    initial="collapsed"
                                    animate="expanded"
                                    exit="collapsed"
                                    variants={ACCORDION_VARIANTS}
                                    transition={STEP_ACCORDION_TRANSITION}
                                    className="overflow-hidden border-t border-[#E5E5DF]"
                                  >
                                    <div className="pl-11 pr-4 pb-4 pt-2.5 space-y-2.5 text-[13px]">
                                      <p className="text-[#3A3936] leading-relaxed">
                                        <span className="font-semibold text-[#141413]">Kenapa: </span>
                                        <RichMathText text={step.why} />
                                      </p>

                                      <div className="space-y-1.5 pt-0.5">
                                        {step.breakdown.map((item, bIdx) => (
                                          <div
                                            key={bIdx}
                                            className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 py-1 border-b border-dashed border-[#DFDED8] last:border-b-0"
                                          >
                                            <span className="text-xs font-medium text-[#575652] sm:w-44 shrink-0">
                                              <RichMathText text={item.label} />
                                            </span>
                                            <div className="flex-1 min-w-0 text-[#141413] max-w-full overflow-x-auto math-scroll">
                                              {item.math && <MathTex math={item.math} />}
                                              {item.note && (
                                                <p className="text-xs text-[#4A4945] leading-relaxed">
                                                  <RichMathText text={item.note} />
                                                </p>
                                              )}
                                            </div>
                                          </div>
                                        ))}
                                      </div>

                                      {step.pitfall && (
                                        <p className="text-xs text-[#2A2927] bg-[#EAEAE4] border border-[#D8D7D0] rounded px-3 py-2 leading-relaxed">
                                          <span className="font-semibold text-[#141413]">Perhatian · </span>
                                          <RichMathText text={step.pitfall} />
                                        </p>
                                      )}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
