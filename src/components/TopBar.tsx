import { motion } from 'motion/react';
import { SPRING_TACTILE } from '../utils/motion';

interface TopBarProps {
  onOpenTriage: () => void;
}

export function TopBar({ onOpenTriage }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#FCFCFB]/95 backdrop-blur-sm border-b border-[#E5E5E0]">
      <div className="max-w-[1200px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-[17px] sm:text-lg font-medium tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F3E3A] rounded-sm"
        >
          Holy Cheatsheet Calculus
        </a>

        <motion.button
          type="button"
          onClick={onOpenTriage}
          whileTap={{ scale: 0.97 }}
          transition={SPRING_TACTILE}
          className="px-4 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#32312E] active:bg-[#141413] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F3E3A]"
        >
          Cek Metode
        </motion.button>
      </div>
    </header>
  );
}
