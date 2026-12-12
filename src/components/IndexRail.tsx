import { ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HANDBOOK_PARTS } from '../data/integralHandbook';
import type { PartId, TopicEntry } from '../types/calculus';
import { ACCORDION_TRANSITION, ACCORDION_VARIANTS, SPRING_TACTILE } from '../utils/motion';

interface IndexRailProps {
  groupedAllTopics: Record<PartId, TopicEntry[]>;
  expandedParts: ReadonlySet<PartId>;
  isSearching: boolean;
  expandedTopics: ReadonlySet<string>;
  savedTopics: ReadonlySet<string>;
  disclosureSummary: string;
  onTogglePartFromRail: (partId: PartId) => void;
  onJumpToTopic: (topicId: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function IndexRail({
  groupedAllTopics,
  expandedParts,
  isSearching,
  expandedTopics,
  savedTopics,
  disclosureSummary,
  onTogglePartFromRail,
  onJumpToTopic,
  onNavigateSection,
}: IndexRailProps) {
  return (
    <aside
      aria-label="Daftar isi ringkas"
      className="hidden lg:block w-[232px] shrink-0"
    >
      <div className="sticky top-18 max-h-[calc(100vh-5rem)] overflow-y-auto pr-4 pb-6">
        <div className="pb-2.5 mb-3 border-b border-[#E5E5E0]">
          <p className="text-xs font-medium text-[#141413]">Daftar Isi</p>
          <p className="text-[11px] text-[#76756F] mt-0.5 tabular-nums">
            {disclosureSummary}
          </p>
        </div>

        <nav className="space-y-1.5">
          {HANDBOOK_PARTS.map((part) => {
            const topics = groupedAllTopics[part.id];
            const isPartOpen = isSearching || expandedParts.has(part.id);

            return (
              <div key={part.id}>
                <button
                  type="button"
                  onClick={() => onTogglePartFromRail(part.id)}
                  aria-expanded={isPartOpen}
                  className={`w-full text-left py-1.5 px-1.5 rounded flex items-center gap-2 text-[12px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                    isPartOpen
                      ? 'text-[#141413] bg-[#F2F1EC]'
                      : 'text-[#3F3E3A] hover:text-[#141413] hover:bg-[#F5F5F1]'
                  }`}
                >
                  <span className="font-mono text-[10.5px] text-[#76756F] tabular-nums shrink-0">
                    {part.number}
                  </span>
                  <span className="truncate flex-1">{part.shortNavLabel}</span>
                  <span className="font-mono text-[10px] text-[#8A8982] tabular-nums shrink-0">
                    {topics.length}
                  </span>
                  <motion.span
                    animate={{ rotate: isPartOpen ? 90 : 0 }}
                    transition={SPRING_TACTILE}
                    className="inline-flex shrink-0"
                  >
                    <ChevronRight
                      className={`w-3 h-3 ${isPartOpen ? 'text-[#575652]' : 'text-[#8A8982]'}`}
                    />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isPartOpen && (
                    <motion.div
                      key="rail-list"
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={ACCORDION_VARIANTS}
                      transition={ACCORDION_TRANSITION}
                      className="overflow-hidden"
                    >
                      <ul className="mt-1 mb-2 pl-2 space-y-0 border-l border-[#E5E5E0] ml-2.5">
                        {topics.map((topic) => {
                          const isOpen = expandedTopics.has(topic.id);
                          const isSaved = savedTopics.has(topic.id);
                          return (
                            <li key={topic.id}>
                              <button
                                type="button"
                                onClick={() => onJumpToTopic(topic.id)}
                                className={`w-full text-left py-[3px] px-1.5 rounded text-[11.5px] leading-snug flex items-baseline gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                                  isOpen
                                    ? 'text-[#141413] font-medium bg-[#ECECE7]'
                                    : 'text-[#575652] hover:text-[#141413] hover:bg-[#F3F3EE]'
                                }`}
                              >
                                <span className="font-mono text-[10px] text-[#8A8982] tabular-nums shrink-0">
                                  {topic.code}
                                </span>
                                <span className="truncate flex-1">{topic.title}</span>
                                {isSaved && (
                                  <span
                                    className="text-[10px] font-mono text-[#141413] shrink-0"
                                    aria-label="tersimpan"
                                  >
                                    ★
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="pt-2.5 mt-2 border-t border-[#E5E5E0]">
            <button
              type="button"
              onClick={() => onNavigateSection('alur-cepat')}
              className="w-full text-left py-1.5 px-1.5 rounded flex items-baseline gap-2 text-[12px] font-semibold text-[#3F3E3A] hover:text-[#141413] hover:bg-[#F5F5F1] transition-colors cursor-pointer"
            >
              <span className="font-mono text-[10.5px] text-[#76756F] tabular-nums">05</span>
              <span>Alur Berpikir Cepat</span>
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
}
