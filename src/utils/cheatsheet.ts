import type { LookupFormulaRow, PartId, TopicEntry, TriageOption } from '../types/calculus';
import { stripMathDelimiters } from './richMath';

export type FilterScope = 'all' | PartId | 'saved';

export interface FilterCriteria {
  query: string;
  scope: FilterScope;
  savedIds: ReadonlySet<string>;
}

export interface IndexedLookupFormula {
  row: LookupFormulaRow;
  tableId: string;
  tableTitle: string;
  headers: [string, string, string];
  topicId: string;
  topicCode: string;
  topicTitle: string;
}

/**
 * Normalize query text for accent/case-insensitive search across Indonesian prose & math terms.
 */
export function normalizeSearchText(input: string): string {
  return stripMathDelimiters(input)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Build searchable plain-text corpus for a single TopicEntry (covers Level 1, 2, lookup tables, and Level 3 content).
 */
export function buildTopicSearchCorpus(topic: TopicEntry): string {
  const parts: string[] = [
    topic.code,
    topic.title,
    topic.shortSubtitle ?? '',
    topic.patternCue,
    topic.canonicalLatex,
    ...topic.keywords,
    ...topic.recognitionCues,
    ...(topic.universalSteps ?? []).flatMap((st) => [st.title, st.detail]),
    ...topic.classifications.flatMap((c) => [
      c.caseLabel,
      c.conditionText ?? '',
      c.conditionLatex ?? '',
      c.actionText,
      c.actionLatex ?? '',
    ]),
    ...(topic.lookupTables ?? []).flatMap((tb) => [
      tb.title,
      tb.subtitle ?? '',
      ...tb.rows.flatMap((r) => [
        r.group ?? '',
        r.label ?? '',
        r.inputLatex,
        r.outputLatex,
        r.note ?? '',
      ]),
    ]),
    topic.examTip ?? '',
    ...topic.examples.flatMap((ex) => [
      ex.label,
      ex.summaryHint,
      ex.problemLatex,
      ...ex.steps.map((s) => `${s.title} ${s.why}`),
    ]),
  ];
  return normalizeSearchText(parts.join(' '));
}

/**
 * Collect every individual lookup table formula across all topics in editorial order.
 */
export function collectAllLookupFormulas(topics: readonly TopicEntry[]): IndexedLookupFormula[] {
  const items: IndexedLookupFormula[] = [];
  for (const topic of topics) {
    if (!topic.lookupTables) continue;
    for (const table of topic.lookupTables) {
      for (const row of table.rows) {
        items.push({
          row,
          tableId: table.id,
          tableTitle: table.title,
          headers: table.headers,
          topicId: topic.id,
          topicCode: topic.code,
          topicTitle: topic.title,
        });
      }
    }
  }
  return items;
}

/**
 * Filter saved individual lookup formulas by search query (empty query returns all saved formulas in order).
 */
export function filterSavedFormulas(
  allFormulas: readonly IndexedLookupFormula[],
  savedFormulaIds: ReadonlySet<string>,
  query: string
): IndexedLookupFormula[] {
  const normalizedQuery = normalizeSearchText(query);
  const tokens = normalizedQuery.length > 0 ? normalizedQuery.split(' ') : [];

  return allFormulas.filter((item) => {
    if (!savedFormulaIds.has(item.row.id)) return false;
    if (tokens.length === 0) return true;
    const corpus = normalizeSearchText(
      [
        item.topicCode,
        item.topicTitle,
        item.tableTitle,
        item.row.group ?? '',
        item.row.label ?? '',
        item.row.inputLatex,
        item.row.outputLatex,
        item.row.note ?? '',
      ].join(' ')
    );
    return tokens.every((token) => corpus.includes(token));
  });
}

/**
 * Filter handbook topics by active scope (all / part / saved) and multi-word search query.
 */
export function filterTopics(topics: readonly TopicEntry[], criteria: FilterCriteria): TopicEntry[] {
  const normalizedQuery = normalizeSearchText(criteria.query);
  const tokens = normalizedQuery.length > 0 ? normalizedQuery.split(' ') : [];

  return topics.filter((topic) => {
    if (criteria.scope === 'saved') {
      if (!criteria.savedIds.has(topic.id)) return false;
    } else if (criteria.scope !== 'all') {
      if (topic.partId !== criteria.scope) return false;
    }

    if (tokens.length === 0) return true;
    const corpus = buildTopicSearchCorpus(topic);
    return tokens.every((token) => corpus.includes(token));
  });
}

/**
 * Group filtered topics cleanly by PartId while preserving editorial order.
 */
export function groupTopicsByPart(topics: readonly TopicEntry[]): Record<PartId, TopicEntry[]> {
  const grouped: Record<PartId, TopicEntry[]> = {
    'bagian-1': [],
    'bagian-2': [],
    'bagian-3': [],
    'bagian-4': [],
  };

  for (const topic of topics) {
    grouped[topic.partId].push(topic);
  }
  return grouped;
}

/**
 * Filter triage options by optional category or query.
 */
export function filterTriageOptions(
  options: readonly TriageOption[],
  category: 'semua' | TriageOption['category']
): TriageOption[] {
  if (category === 'semua') return [...options];
  return options.filter((opt) => opt.category === category);
}

/**
 * Pure toggle helper for immutable Set updates (used for expanded topics, expanded steps, and saved bookmarks).
 */
export function toggleSetItem(current: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(current);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

/**
 * Safe parser for persisted bookmark IDs stored in localStorage.
 */
export function parseSavedTopicIds(raw: string | null, validIds: ReadonlySet<string>): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    const cleaned = new Set<string>();
    for (const item of parsed) {
      if (typeof item === 'string' && validIds.has(item)) {
        cleaned.add(item);
      }
    }
    return cleaned;
  } catch {
    return new Set();
  }
}

/**
 * Compute summary depth label describing current disclosure state.
 */
export function getDisclosureSummary(
  expandedTopicCount: number,
  expandedStepCount: number,
  totalTopics: number
): string {
  if (expandedTopicCount === 0) {
    return `Peta Besar · ${totalTopics} topik ringkas`;
  }
  if (expandedStepCount === 0) {
    return `${expandedTopicCount} topik dibuka · klik langkah untuk rincian aljabar`;
  }
  return `${expandedTopicCount} topik · ${expandedStepCount} langkah dibedah`;
}
