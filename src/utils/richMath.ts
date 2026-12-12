export interface TextSegment {
  type: 'text' | 'math';
  value: string;
}

/**
 * Splits prose containing inline `$ ... $` LaTeX expressions into structured text and math segments.
 * Escaped `\$` is treated as literal `$`. Unclosed `$` degrades gracefully to plain text.
 */
export function parseInlineMathSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let i = 0;
  let buffer = '';

  const flushText = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$') {
      // Find matching closing unescaped '$'
      let end = i + 1;
      while (end < input.length) {
        if (input[end] === '\\' && input[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (input[end] === '$') break;
        end += 1;
      }

      if (end < input.length && end > i + 1) {
        flushText();
        segments.push({ type: 'math', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

/**
 * Strips `$ ... $` delimiters so search indexing works naturally on both prose and math tokens.
 */
export function stripMathDelimiters(input: string): string {
  return input.replace(/\$/g, '');
}
