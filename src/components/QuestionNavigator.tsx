import { useState } from 'react';
import { Check, ChevronDown, Flag, List } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACCORDION_TRANSITION, ACCORDION_VARIANTS, SPRING_TACTILE } from '../utils/motion';

export interface NavigatorQuestionItem {
  id: string;
  label: string;
  topicLabel?: string;
  points: number;
  isDone: boolean;
  isFlagged: boolean;
}

interface QuestionNavigatorProps {
  variant: 'mobile' | 'desktop';
  title: string;
  items: NavigatorQuestionItem[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  showTopics?: boolean;
  onToggleShowTopics?: () => void;
}

export function QuestionNavigator({
  variant,
  title,
  items,
  currentIndex,
  onSelectIndex,
  showTopics = true,
  onToggleShowTopics,
}: QuestionNavigatorProps) {
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const doneCount = items.filter((item) => item.isDone).length;
  const flaggedCount = items.filter((item) => item.isFlagged).length;
  const activeItem = items[currentIndex];

  const renderList = (closeOnSelect: boolean) => (
    <ul className="divide-y divide-[#ECECE7] border-t border-[#E5E5E0]">
      {items.map((item, idx) => {
        const isCurrent = idx === currentIndex;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => {
                onSelectIndex(idx);
                if (closeOnSelect) setMobileListOpen(false);
              }}
              aria-current={isCurrent ? 'step' : undefined}
              className={`w-full text-left px-3 py-2.5 flex items-start justify-between gap-2.5 transition-colors cursor-pointer border-l-2 ${
                isCurrent
                  ? 'bg-[#F2F1EC] border-l-[#141413] text-[#141413]'
                  : 'bg-transparent border-l-transparent hover:bg-[#F7F7F4] text-[#4A4945]'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isCurrent ? 'font-semibold text-[#141413]' : 'font-medium text-[#262523]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#8A8982] tabular-nums shrink-0">
                    {item.points}p
                  </span>
                </div>
                {showTopics && item.topicLabel && (
                  <p className="text-[11.5px] leading-snug text-[#6B6A64] mt-0.5 line-clamp-2">
                    {item.topicLabel}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 pt-0.5 shrink-0">
                {item.isFlagged && (
                  <span
                    title="Ditandai"
                    aria-label="Ditandai"
                    className="text-[#141413]"
                  >
                    <Flag className="w-3 h-3 fill-[#141413]" />
                  </span>
                )}
                {item.isDone && (
                  <span
                    title="Selesai"
                    aria-label="Selesai"
                    className="w-4 h-4 rounded-full bg-[#141413] text-white inline-flex items-center justify-center"
                  >
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden mb-5 border border-[#E5E5E0] rounded-md bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileListOpen((o) => !o)}
          aria-expanded={mobileListOpen}
          className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7F7F4] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <List className="w-3.5 h-3.5 text-[#575652] shrink-0" />
            <span className="text-xs font-medium text-[#141413] truncate">
              {title}: <span className="font-mono">{activeItem?.label}</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-mono text-[11px] text-[#76756F] tabular-nums">
              {doneCount}/{items.length}
              {flaggedCount > 0 ? ` · ${flaggedCount} tandai` : ''}
            </span>
            <motion.span
              animate={{ rotate: mobileListOpen ? 180 : 0 }}
              transition={SPRING_TACTILE}
              className="inline-flex text-[#575652]"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.span>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {mobileListOpen && (
            <motion.div
              key="mobile-q-list"
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              variants={ACCORDION_VARIANTS}
              transition={ACCORDION_TRANSITION}
              className="overflow-hidden"
            >
              {onToggleShowTopics && (
                <div className="px-3.5 py-2 border-t border-[#ECECE7] bg-[#FCFCFB] flex justify-end">
                  <button
                    type="button"
                    onClick={onToggleShowTopics}
                    className="text-[11px] text-[#575652] hover:text-[#141413] underline underline-offset-2 cursor-pointer"
                  >
                    {showTopics ? 'Sembunyikan topik' : 'Tampilkan topik'}
                  </button>
                </div>
              )}
              <div className="max-h-[320px] overflow-y-auto">{renderList(true)}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <aside
      aria-label={title}
      className="hidden lg:block w-[276px] shrink-0 sticky top-20 self-start"
    >
      <div className="border border-[#E5E5E0] rounded-md bg-white overflow-hidden">
        <div className="px-3.5 py-3 bg-[#FCFCFB] flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#575652]">
              {title}
            </p>
            <p className="font-mono text-[11px] text-[#8A8982] tabular-nums mt-0.5">
              {doneCount}/{items.length} selesai
              {flaggedCount > 0 ? ` · ${flaggedCount} ditandai` : ''}
            </p>
          </div>
          {onToggleShowTopics && (
            <button
              type="button"
              onClick={onToggleShowTopics}
              className="text-[11px] text-[#575652] hover:text-[#141413] underline underline-offset-2 cursor-pointer whitespace-nowrap"
            >
              {showTopics ? 'Tutup topik' : 'Lihat topik'}
            </button>
          )}
        </div>

        <div className="max-h-[calc(100vh-11rem)] overflow-y-auto">
          {renderList(false)}
        </div>
      </div>
    </aside>
  );
}
