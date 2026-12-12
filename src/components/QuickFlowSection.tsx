import { ArrowRight, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRIAGE_FLOW_STEPS } from '../data/integralHandbook';
import {
  ACCORDION_TRANSITION,
  ACCORDION_VARIANTS,
  EASE_EDITORIAL,
  SPRING_TACTILE,
} from '../utils/motion';
import { RichMathText } from './RichMathText';

interface QuickFlowSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenTriage: () => void;
  onJumpToTopic: (topicId: string) => void;
}

const QUICK_ROUTES: { cue: string; method: string; topicId: string }[] = [
  { cue: 'Perkalian beda jenis / tunggal $\\ln x$ atau $\\arctan x$', method: 'Integral Parsial (LIATE)', topicId: 'integral-parsial' },
  { cue: 'Pangkat atau perkalian trigonometri', method: 'Identitas Trigonometri', topicId: 'integral-trigonometri' },
  { cue: 'Bentuk akar $\\sqrt{a^2 \\pm x^2}$ atau $\\sqrt{x^2 - a^2}$', method: 'Substitusi Trigonometri', topicId: 'substitusi-trigonometri' },
  { cue: 'Pecahan dua polinomial $P(x)/Q(x)$', method: 'Pecahan Parsial', topicId: 'pecahan-parsial' },
  { cue: 'Akar pangkat $n$ dari fungsi linear $\\sqrt[n]{ax+b}$', method: 'Substitusi Merasionalkan', topicId: 'substitusi-merasionalkan' },
];

export function QuickFlowSection({
  isOpen,
  onToggle,
  onOpenTriage,
  onJumpToTopic,
}: QuickFlowSectionProps) {
  return (
    <motion.section
      id="alur-cepat"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: 0.18, ease: EASE_EDITORIAL }}
      className={`scroll-mt-20 border-b border-[#E5E5E0] ${isOpen ? 'pb-7' : ''}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="panel-alur-cepat"
        className="w-full text-left py-4 px-2 -mx-2 rounded-sm flex items-start sm:items-center justify-between gap-4 group hover:bg-[#F5F5F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3F3E3A]"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
            <span className="font-mono text-xs text-[#76756F] tabular-nums whitespace-nowrap shrink-0">
              Bagian 05
            </span>
            <h2 className="font-serif text-[21px] sm:text-2xl font-medium text-[#141413] group-hover:text-[#3F3E3A] tracking-tight transition-colors">
              Alur Berpikir Cepat Saat Melihat Soal Integral
            </h2>
          </div>
          <p className="text-[13.5px] text-[#575652] leading-relaxed mt-1 sm:pl-[74px]">
            Urutan pengecekan 5 langkah saat menghadapi soal integral acak di ujian.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 pt-1 sm:pt-0">
          <span className="text-xs font-mono text-[#76756F] tabular-nums whitespace-nowrap">
            5 langkah
          </span>
          <span className="w-7 h-7 rounded-md flex items-center justify-center text-[#575652] group-hover:text-[#141413] group-hover:bg-[#EAEAE4] transition-colors">
            <motion.span
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={SPRING_TACTILE}
              className="inline-flex"
            >
              <ChevronRight className={`w-4 h-4 ${isOpen ? 'text-[#141413]' : ''}`} />
            </motion.span>
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="panel-alur-cepat"
            id="panel-alur-cepat"
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={ACCORDION_VARIANTS}
            transition={ACCORDION_TRANSITION}
            className="overflow-hidden mt-1 border-t border-[#141413]"
          >
            <div className="pt-2">
              {/* 5-step sequence */}
              <ol className="divide-y divide-[#E5E5E0] border-b border-[#E5E5E0]">
                {TRIAGE_FLOW_STEPS.map((step) => (
                  <li
                    key={step.order}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#575652] tabular-nums shrink-0">
                        {step.order}
                      </span>
                      <span className="text-sm font-semibold text-[#141413]">
                        <RichMathText text={step.title} />
                      </span>
                    </div>
                    <p className="sm:col-span-8 text-[13.5px] text-[#4A4945] leading-relaxed pl-7 sm:pl-0">
                      <RichMathText text={step.check} />
                    </p>
                  </li>
                ))}
              </ol>

              {/* Direct Lookup Matrix for Step 5 */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <p className="text-xs font-semibold text-[#575652]">
                    Pintas Cepat Langkah 05 — Klik untuk langsung membuka metode
                  </p>
                  <motion.button
                    type="button"
                    onClick={onOpenTriage}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_TACTILE}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141413] border border-[#D4D3CC] hover:border-[#141413] hover:bg-[#F2F1EC] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Buka Cek Metode Interaktif</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-[#ECECE7] sm:divide-y-0">
                  {QUICK_ROUTES.map((route) => (
                    <button
                      key={route.topicId}
                      type="button"
                      onClick={() => onJumpToTopic(route.topicId)}
                      className="py-2.5 sm:border-b sm:border-[#ECECE7] text-left flex items-center justify-between gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] rounded-sm"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] text-[#4A4945] truncate">
                          <RichMathText text={route.cue} />
                        </p>
                        <p className="text-[13px] font-semibold text-[#141413] group-hover:text-[#575652] transition-colors">
                          {route.method}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9B9A93] group-hover:text-[#141413] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
