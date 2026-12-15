import { Fragment } from 'react';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { motion } from 'motion/react';
import type { LookupFormulaRow, LookupTable } from '../types/calculus';
import type { IndexedLookupFormula } from '../utils/cheatsheet';
import { EASE_EDITORIAL, SPRING_TACTILE } from '../utils/motion';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

interface FormulaLookupTableProps {
  table: LookupTable;
  savedFormulas: ReadonlySet<string>;
  onToggleSaveFormula: (formulaId: string) => void;
}

interface GroupedRows {
  group: string | null;
  rows: LookupFormulaRow[];
}

function groupRows(rows: readonly LookupFormulaRow[]): GroupedRows[] {
  const groups: GroupedRows[] = [];
  for (const row of rows) {
    const key = row.group ?? null;
    const last = groups[groups.length - 1];
    if (last && last.group === key) {
      last.rows.push(row);
    } else {
      groups.push({ group: key, rows: [row] });
    }
  }
  return groups;
}

function getFormulaAccessibleName(row: LookupFormulaRow): string {
  if (row.label) return row.label;
  return row.inputLatex
    .replace(/\\int\s*/g, 'integral ')
    .replace(/\\,|\\;|\\!/g, ' ')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function FormulaLookupTable({
  table,
  savedFormulas,
  onToggleSaveFormula,
}: FormulaLookupTableProps) {
  const grouped = groupRows(table.rows);
  const savedInTableCount = table.rows.filter((r) => savedFormulas.has(r.id)).length;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="min-w-0">
          <h4 className="text-xs font-semibold tracking-wide text-[#575652]">
            {table.title}
          </h4>
          {table.subtitle && (
            <p className="text-xs text-[#76756F] mt-0.5 leading-relaxed">
              <RichMathText text={table.subtitle} />
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-[#76756F] tabular-nums shrink-0">
          <span>{table.rows.length} rumus</span>
          {savedInTableCount > 0 && (
            <span className="text-[#141413] font-medium">· {savedInTableCount} tersimpan</span>
          )}
        </div>
      </div>

      {/* Desktop / Tablet: Authentic Multi-Column Swiss-Editorial Lookup Table */}
      <div className="hidden md:block border border-[#E2E1DC] rounded-md bg-white overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#F6F5F0] border-b border-[#E2E1DC]">
              <th
                scope="col"
                className="py-2.5 pl-4 pr-3 text-[11px] font-semibold tracking-wide text-[#575652] w-[30%]"
              >
                {table.headers[0]}
              </th>
              <th
                scope="col"
                className="py-2.5 px-3 text-[11px] font-semibold tracking-wide text-[#575652] w-[33%]"
              >
                {table.headers[1]}
              </th>
              <th
                scope="col"
                className="py-2.5 px-3 text-[11px] font-semibold tracking-wide text-[#575652]"
              >
                {table.headers[2]}
              </th>
              <th
                scope="col"
                className="py-2.5 pl-2 pr-3 text-[11px] font-semibold tracking-wide text-[#575652] text-right w-12"
              >
                <span className="sr-only">Simpan</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#ECECE7]">
            {grouped.map((section, gIdx) => (
              <Fragment key={`${table.id}-g-${gIdx}`}>
                {section.group && (
                  <tr className="bg-[#FAF9F6] border-y border-[#E6E5DF]">
                    <th
                      colSpan={4}
                      scope="colgroup"
                      className="py-2 px-4 text-[11px] font-semibold tracking-wide text-[#3F3E3A]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span>{section.group}</span>
                        <span className="font-mono text-[10px] font-normal text-[#8A8982] tabular-nums">
                          {section.rows.length}
                        </span>
                      </div>
                    </th>
                  </tr>
                )}

                {section.rows.map((row) => {
                  const isSaved = savedFormulas.has(row.id);
                  const readableName = getFormulaAccessibleName(row);

                  return (
                    <tr
                      key={row.id}
                      data-formula-id={row.id}
                      className={`transition-colors duration-150 ${
                        isSaved ? 'bg-[#F8F7F2]' : 'hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <td className="py-3 pl-4 pr-3 align-middle">
                        {row.label && (
                          <div className="text-[11.5px] font-semibold text-[#3F3E3A] mb-1 leading-snug">
                            <RichMathText text={row.label} />
                          </div>
                        )}
                        <div className="text-[13.5px] text-[#262523] max-w-full overflow-x-auto math-scroll">
                          <MathTex math={row.inputLatex} />
                        </div>
                      </td>

                      <td className="py-3 px-3 align-middle">
                        <div className="text-[13.5px] font-medium text-[#141413] max-w-full overflow-x-auto math-scroll">
                          <MathTex math={row.outputLatex} />
                        </div>
                      </td>

                      <td className="py-3 px-3 align-middle">
                        {row.note && (
                          <p className="text-[12.5px] text-[#4A4945] leading-relaxed">
                            <RichMathText text={row.note} />
                          </p>
                        )}
                      </td>

                      <td className="py-2 pl-1 pr-2.5 align-middle text-right">
                        <motion.button
                          type="button"
                          onClick={() => onToggleSaveFormula(row.id)}
                          whileTap={{ scale: 0.86 }}
                          transition={SPRING_TACTILE}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `Hapus simpanan rumus ${readableName}`
                              : `Simpan rumus ${readableName}`
                          }
                          title={isSaved ? 'Hapus dari Tersimpan' : 'Simpan rumus ini'}
                          className={`w-8 h-8 inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                            isSaved
                              ? 'text-[#141413] bg-[#EAE9E3] hover:bg-[#DFDED7]'
                              : 'text-[#9B9A93] hover:text-[#141413] hover:bg-[#EFEFEA]'
                          }`}
                        >
                          <motion.span
                            animate={isSaved ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                            className="inline-flex"
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                          </motion.span>
                        </motion.button>
                      </td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: Stacked Lookup Rows (Zero Horizontal Page Overflow) */}
      <div className="md:hidden border border-[#E2E1DC] rounded-md bg-white overflow-hidden divide-y divide-[#ECECE7]">
        {grouped.map((section, gIdx) => (
          <Fragment key={`${table.id}-m-${gIdx}`}>
            {section.group && (
              <div className="px-3.5 py-2 bg-[#F6F5F0] text-[11px] font-semibold tracking-wide text-[#3F3E3A] flex items-center justify-between">
                <span>{section.group}</span>
                <span className="font-mono text-[10px] font-normal text-[#8A8982] tabular-nums">
                  {section.rows.length}
                </span>
              </div>
            )}

            {section.rows.map((row) => {
              const isSaved = savedFormulas.has(row.id);
              const readableName = getFormulaAccessibleName(row);

              return (
                <div
                  key={row.id}
                  data-formula-id={row.id}
                  className={`px-3.5 py-3 space-y-2 transition-colors ${
                    isSaved ? 'bg-[#F8F7F2]' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      {row.label && (
                        <div className="text-[11.5px] font-semibold text-[#3F3E3A]">
                          <RichMathText text={row.label} />
                        </div>
                      )}
                      <div className="text-[13.5px] text-[#262523] max-w-full overflow-x-auto math-scroll">
                        <MathTex math={row.inputLatex} />
                      </div>
                      <div className="pt-1 border-t border-dashed border-[#E8E7E1]">
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-[#8A8982] mb-0.5">
                          {table.headers[1]}
                        </span>
                        <div className="text-[13.5px] font-medium text-[#141413] max-w-full overflow-x-auto math-scroll">
                          <MathTex math={row.outputLatex} />
                        </div>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      onClick={() => onToggleSaveFormula(row.id)}
                      whileTap={{ scale: 0.86 }}
                      transition={SPRING_TACTILE}
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Hapus simpanan rumus ${readableName}`
                          : `Simpan rumus ${readableName}`
                      }
                      className={`w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3F3E3A] ${
                        isSaved
                          ? 'text-[#141413] bg-[#EAE9E3]'
                          : 'text-[#9B9A93] hover:text-[#141413] hover:bg-[#EFEFEA]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </motion.button>
                  </div>

                  {row.note && (
                    <p className="text-xs text-[#4A4945] leading-relaxed">
                      <RichMathText text={row.note} />
                    </p>
                  )}
                </div>
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

interface SavedFormulasPanelProps {
  items: readonly IndexedLookupFormula[];
  onToggleSaveFormula: (formulaId: string) => void;
  onJumpToTopic: (topicId: string) => void;
}

export function SavedFormulasPanel({
  items,
  onToggleSaveFormula,
  onJumpToTopic,
}: SavedFormulasPanelProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Rumus tersimpan"
      className="mb-8 border-t border-[#141413] pt-4 space-y-3"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-[#76756F]">Catatan Pribadi</span>
          <h2 className="font-serif text-[21px] sm:text-2xl font-medium text-[#141413] tracking-tight">
            Rumus Tersimpan
          </h2>
        </div>
        <span className="font-mono text-xs text-[#76756F] tabular-nums">
          {items.length} rumus
        </span>
      </div>

      {/* Desktop Saved Lookup Table */}
      <div className="hidden md:block border border-[#E2E1DC] rounded-md bg-white overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#F6F5F0] border-b border-[#E2E1DC]">
              <th scope="col" className="py-2.5 pl-4 pr-2 text-[11px] font-semibold tracking-wide text-[#575652] w-20">
                Topik
              </th>
              <th scope="col" className="py-2.5 px-3 text-[11px] font-semibold tracking-wide text-[#575652] w-[28%]">
                Bentuk / Pola
              </th>
              <th scope="col" className="py-2.5 px-3 text-[11px] font-semibold tracking-wide text-[#575652] w-[32%]">
                Hasil / Rumus
              </th>
              <th scope="col" className="py-2.5 px-3 text-[11px] font-semibold tracking-wide text-[#575652]">
                Catatan
              </th>
              <th scope="col" className="py-2.5 pl-2 pr-3 text-[11px] font-semibold tracking-wide text-[#575652] text-right w-12">
                <span className="sr-only">Hapus simpanan</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECECE7]">
            {items.map((item) => {
              const readableName = getFormulaAccessibleName(item.row);
              return (
                <tr key={item.row.id} className="hover:bg-[#FAF9F6] transition-colors">
                  <td className="py-3 pl-4 pr-2 align-middle">
                    <button
                      type="button"
                      onClick={() => onJumpToTopic(item.topicId)}
                      title={`Buka ${item.topicCode} ${item.topicTitle}`}
                      className="inline-flex items-center gap-0.5 font-mono text-xs text-[#575652] hover:text-[#141413] underline underline-offset-4 decoration-[#CFCFC7] hover:decoration-[#141413] cursor-pointer"
                    >
                      <span>{item.topicCode}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </td>
                  <td className="py-3 px-3 align-middle">
                    {item.row.label && (
                      <div className="text-[11.5px] font-semibold text-[#3F3E3A] mb-1">
                        <RichMathText text={item.row.label} />
                      </div>
                    )}
                    <div className="text-[13.5px] text-[#262523] max-w-full overflow-x-auto math-scroll">
                      <MathTex math={item.row.inputLatex} />
                    </div>
                  </td>
                  <td className="py-3 px-3 align-middle">
                    <div className="text-[13.5px] font-medium text-[#141413] max-w-full overflow-x-auto math-scroll">
                      <MathTex math={item.row.outputLatex} />
                    </div>
                  </td>
                  <td className="py-3 px-3 align-middle">
                    {item.row.note && (
                      <p className="text-[12.5px] text-[#4A4945] leading-relaxed">
                        <RichMathText text={item.row.note} />
                      </p>
                    )}
                  </td>
                  <td className="py-2 pl-1 pr-2.5 align-middle text-right">
                    <motion.button
                      type="button"
                      onClick={() => onToggleSaveFormula(item.row.id)}
                      whileTap={{ scale: 0.86 }}
                      transition={SPRING_TACTILE}
                      aria-pressed={true}
                      aria-label={`Hapus simpanan rumus ${readableName}`}
                      title="Hapus dari Tersimpan"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#141413] bg-[#EAE9E3] hover:bg-[#DFDED7] transition-colors cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </motion.button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Saved Lookup Cards */}
      <div className="md:hidden border border-[#E2E1DC] rounded-md bg-white divide-y divide-[#ECECE7] overflow-hidden">
        {items.map((item) => {
          const readableName = getFormulaAccessibleName(item.row);
          return (
            <div key={item.row.id} className="px-3.5 py-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onJumpToTopic(item.topicId)}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#575652] hover:text-[#141413] cursor-pointer"
                >
                  <span>{item.topicCode} · {item.topicTitle}</span>
                  <ArrowUpRight className="w-3 h-3 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSaveFormula(item.row.id)}
                  aria-pressed={true}
                  aria-label={`Hapus simpanan rumus ${readableName}`}
                  className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-md text-[#141413] bg-[#EAE9E3] cursor-pointer"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
              {item.row.label && (
                <div className="text-xs font-semibold text-[#3F3E3A]">
                  <RichMathText text={item.row.label} />
                </div>
              )}
              <div className="text-[13.5px] text-[#262523] max-w-full overflow-x-auto math-scroll">
                <MathTex math={item.row.inputLatex} />
              </div>
              <div className="pt-1 border-t border-dashed border-[#E8E7E1] text-[13.5px] font-medium text-[#141413] max-w-full overflow-x-auto math-scroll">
                <MathTex math={item.row.outputLatex} />
              </div>
              {item.row.note && (
                <p className="text-xs text-[#4A4945] leading-relaxed">
                  <RichMathText text={item.row.note} />
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
