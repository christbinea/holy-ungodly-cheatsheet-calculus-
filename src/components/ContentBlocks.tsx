import type { ContentBlock } from '../types/practice';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

interface ContentBlocksProps {
  blocks: ContentBlock[];
  /** When inside a labeled sub-part, align display math flush-left next to the label */
  alignMathLeft?: boolean;
  /** Tighter spacing inside solutions */
  compact?: boolean;
}

export function ContentBlocks({
  blocks,
  alignMathLeft = false,
  compact = false,
}: ContentBlocksProps) {
  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-3'}>
      {blocks.map((block, index) => {
        if (block.type === 'text') {
          return (
            <p
              key={index}
              className={`text-[14.5px] leading-relaxed ${
                block.muted ? 'text-[#76756F] italic text-[13.5px]' : 'text-[#262523]'
              }`}
            >
              <RichMathText text={block.text} />
            </p>
          );
        }

        if (block.type === 'math') {
          return (
            <MathTex
              key={index}
              math={block.latex}
              display
              className={
                alignMathLeft
                  ? '[&_.katex-display]:!text-left [&_.katex-display>.katex]:!text-left [&_.katex-display]:my-1'
                  : '[&_.katex-display]:my-1.5'
              }
            />
          );
        }

        // block.type === 'parts'
        return (
          <div key={index} className={compact ? 'space-y-3 pt-0.5' : 'space-y-3.5 pt-0.5'}>
            {block.items.map((part, pIdx) => {
              const firstIsMath = part.blocks[0]?.type === 'math';
              return (
                <div
                  key={pIdx}
                  className={`flex gap-3 ${firstIsMath ? 'items-center' : 'items-baseline'}`}
                >
                  <span className="font-mono text-xs text-[#575652] shrink-0 w-7 select-none">
                    {part.label}
                  </span>
                  <div className="flex-1 min-w-0">
                    <ContentBlocks
                      blocks={part.blocks}
                      alignMathLeft={firstIsMath && part.blocks.length === 1}
                      compact={compact}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
