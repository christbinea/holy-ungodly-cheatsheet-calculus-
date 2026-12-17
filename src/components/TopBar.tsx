import { motion } from 'motion/react';
import type { AppMode } from '../types/practice';
import { SPRING_TACTILE } from '../utils/motion';

interface TopBarProps {
  activeMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  onOpenTriage: () => void;
  hasActiveSimulation?: boolean;
}

const MODE_ITEMS: { id: AppMode; label: string }[] = [
  { id: 'materi', label: 'Materi' },
  { id: 'latihan', label: 'Latihan' },
  { id: 'simulasi', label: 'Simulasi' },
];

export function TopBar({
  activeMode,
  onSelectMode,
  onOpenTriage,
  hasActiveSimulation = false,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FCFCFB]/95 backdrop-blur-sm border-b border-[#E5E5E0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectMode('materi');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-[17px] sm:text-lg font-medium tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F3E3A] rounded-sm"
        >
          Holy Cheatsheet Calculus
        </a>

        {/* Desktop Minimalist Mode Switch */}
        <nav
          aria-label="Navigasi utama"
          className="hidden sm:inline-flex items-center gap-1 p-1 bg-[#F2F1EC] rounded-md"
        >
          {MODE_ITEMS.map((item) => {
            const isActive = activeMode === item.id;
            const showDot = item.id === 'simulasi' && hasActiveSimulation;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectMode(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive ? 'text-[#141413]' : 'text-[#575652] hover:text-[#141413]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="app-mode-indicator-desktop"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{item.label}</span>
                  {showDot && (
                    <span
                      aria-label="Simulasi sedang aktif"
                      className="w-1.5 h-1.5 rounded-full bg-[#141413]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </nav>

        <motion.button
          type="button"
          onClick={onOpenTriage}
          whileTap={{ scale: 0.97 }}
          transition={SPRING_TACTILE}
          className="px-3.5 sm:px-4 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] active:bg-[#141413] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F3E3A]"
        >
          Cek Metode
        </motion.button>
      </div>

      {/* Mobile Minimalist Mode Switch (full-width, zero horizontal overflow) */}
      <nav
        aria-label="Navigasi utama mobile"
        className="sm:hidden border-t border-[#ECECE7] px-4 py-1.5"
      >
        <div className="grid grid-cols-3 gap-1 p-0.5 bg-[#F2F1EC] rounded-md">
          {MODE_ITEMS.map((item) => {
            const isActive = activeMode === item.id;
            const showDot = item.id === 'simulasi' && hasActiveSimulation;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectMode(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-xs font-medium rounded-[4px] text-center transition-colors cursor-pointer ${
                  isActive ? 'text-[#141413]' : 'text-[#575652]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="app-mode-indicator-mobile"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 bg-white rounded-[4px] shadow-xs"
                  />
                )}
                <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                  <span>{item.label}</span>
                  {showDot && (
                    <span
                      aria-label="Simulasi sedang aktif"
                      className="w-1.5 h-1.5 rounded-full bg-[#141413]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
