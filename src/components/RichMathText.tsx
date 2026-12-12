import { useMemo } from 'react';
import katex from 'katex';
import { parseInlineMathSegments } from '../utils/richMath';

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Indonesian prose with real inline KaTeX mathematical expressions wrapped in `$ ... $`.
 */
export function RichMathText({ text, className = '' }: RichMathTextProps) {
  const segments = useMemo(() => parseInlineMathSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <span key={idx}>{seg.value}</span>;
        }
        let html = seg.value;
        try {
          html = katex.renderToString(seg.value, {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
        } catch {
          html = seg.value;
        }
        return (
          <span
            key={idx}
            className="align-baseline mx-[0.04em] text-[0.98em]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
