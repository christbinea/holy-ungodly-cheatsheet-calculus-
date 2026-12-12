import type { PartId, TopicEntry, TriageOption } from '../types/calculus';
import { stripMathDelimiters } from './richMath';

export type FilterScope = 'all' | PartId | 'saved';

export interface FilterCriteria {
  query: string;
  scope: FilterScope;
  savedIds: ReadonlySet<string>;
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
 * Build searchable plain-text corpus for a single TopicEntry (covers Level 1, 2, and 3 content).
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
    ...topic.classifications.flatMap((c) => [
      c.caseLabel,
      c.conditionText ?? '',
      c.conditionLatex ?? '',
      c.actionText,
      c.actionLatex ?? '',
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
export function parseSavedTopicIds(raw: string | null, validTopicIds: ReadonlySet<string>): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    const cleaned = new Set<string>();
    for (const item of parsed) {
      if (typeof item === 'string' && validTopicIds.has(item)) {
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
