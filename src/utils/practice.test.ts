import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import {
  ALL_PRACTICE_QUESTIONS,
  PRACTICE_MATERI,
  PRACTICE_MATERI_MAP,
  PRACTICE_QUESTION_MAP,
  SIMULATION_MODULES,
} from '../data/practiceBank';
import type { ContentBlock } from '../types/practice';
import {
  clampIndex,
  computeProgress,
  createInitialSimulationSession,
  filterQuestionsByStatus,
  formatExamTimer,
  groupQuestionsByMateri,
  parseSimulationSession,
  resolveSimulationQuestions,
} from './practice';
import { parseInlineMathSegments } from './richMath';

function collectContentBlocks(blocks: ContentBlock[], context: string): void {
  for (let i = 0; i < blocks.length; i += 1) {
    const block = blocks[i];
    if (block.type === 'math') {
      assert.doesNotThrow(
        () => katex.renderToString(block.latex, { displayMode: true, throwOnError: true, strict: false }),
        `KaTeX display error at ${context}[${i}]: ${block.latex}`
      );
    } else if (block.type === 'text') {
      // Ensure balanced dollar signs (no stray unclosed $)
      const dollarCount = (block.text.match(/\$/g) ?? []).length;
      assert.equal(
        dollarCount % 2,
        0,
        `Unbalanced $ delimiter at ${context}[${i}]: ${block.text}`
      );

      const segments = parseInlineMathSegments(block.text);
      for (const seg of segments) {
        if (seg.type === 'math') {
          assert.doesNotThrow(
            () => katex.renderToString(seg.value, { displayMode: false, throwOnError: true, strict: false }),
            `KaTeX inline error at ${context}[${i}]: ${seg.value}`
          );
        } else {
          assert.equal(
            seg.value.includes('^'),
            false,
            `Raw caret ^ found outside math at ${context}[${i}]: ${seg.value}`
          );
        }
      }
    } else if (block.type === 'parts') {
      assert.ok(block.items.length > 0, `Empty parts block at ${context}[${i}]`);
      for (const item of block.items) {
        collectContentBlocks(item.blocks, `${context}[${i}].${item.label}`);
      }
    }
  }
}

test('Bank Soal contains all 15 materi and exactly 78 unique verbatim questions', () => {
  assert.equal(PRACTICE_MATERI.length, 15);
  assert.equal(ALL_PRACTICE_QUESTIONS.length, 78);

  const ids = new Set(ALL_PRACTICE_QUESTIONS.map((q) => q.id));
  const codes = new Set(ALL_PRACTICE_QUESTIONS.map((q) => q.code));
  assert.equal(ids.size, 78, 'All question IDs must be unique');
  assert.equal(codes.size, 78, 'All question codes must be unique');

  const expectedCounts = [6, 3, 4, 5, 4, 5, 4, 8, 9, 3, 10, 1, 8, 6, 2];
  const grouped = groupQuestionsByMateri(ALL_PRACTICE_QUESTIONS);

  for (let materiId = 1; materiId <= 15; materiId += 1) {
    const questions = grouped.get(materiId) ?? [];
    assert.equal(
      questions.length,
      expectedCounts[materiId - 1],
      `Materi ${materiId} expected ${expectedCounts[materiId - 1]} questions, got ${questions.length}`
    );
  }
});

test('Every single LaTeX expression across all 78 questions and attached formulas compiles cleanly with KaTeX', () => {
  for (const materi of PRACTICE_MATERI) {
    if (materi.attachedFormula) {
      collectContentBlocks(materi.attachedFormula, `materi-${materi.id}.attachedFormula`);
    }
  }

  for (const q of ALL_PRACTICE_QUESTIONS) {
    assert.ok(q.prompt.length > 0, `Question ${q.code} must have a prompt`);
    assert.ok(q.solution.length > 0, `Question ${q.code} must have a solution`);
    assert.ok(q.points > 0, `Question ${q.code} must have positive points`);
    collectContentBlocks(q.prompt, `${q.code}.prompt`);
    collectContentBlocks(q.solution, `${q.code}.solution`);
  }

  for (const mod of SIMULATION_MODULES) {
    if (mod.attachedFormulas) {
      collectContentBlocks(mod.attachedFormulas, `sim-${mod.id}.attachedFormulas`);
    }
  }
});

test('All 5 UAS simulation modules reference exact valid canonical questions without duplicates', () => {
  assert.equal(SIMULATION_MODULES.length, 5);
  const expectedModuleCounts: Record<string, number> = {
    'uas-gasal-25-26': 7,
    'uas-genap-23-24': 5,
    'uas-gasal-23-24': 6,
    'uas-gasal-22-23': 5,
    'uas-genap-20-21': 11,
  };

  for (const mod of SIMULATION_MODULES) {
    assert.equal(
      mod.items.length,
      expectedModuleCounts[mod.id],
      `Module ${mod.id} item count mismatch`
    );

    const resolved = resolveSimulationQuestions(
      mod,
      PRACTICE_QUESTION_MAP,
      PRACTICE_MATERI_MAP
    );
    assert.equal(
      resolved.length,
      mod.items.length,
      `Every item in ${mod.id} must resolve to a valid PracticeQuestion`
    );
    for (const entry of resolved) {
      assert.ok(
        entry.materi && entry.materi.id === entry.question.materiId,
        `Every simulation question (${entry.question.code}) must resolve its parent Materi`
      );
    }

    const uniqueQIds = new Set(resolved.map((r) => r.question.id));
    assert.equal(
      uniqueQIds.size,
      mod.items.length,
      `Module ${mod.id} must not contain duplicate questions`
    );
  }
});

test('Pure progress, status filter, clamping, timer, and simulation session persistence behave correctly', () => {
  assert.deepEqual(computeProgress([], new Set()), { completed: 0, total: 0, percent: 0 });
  assert.deepEqual(computeProgress(['a', 'b', 'c', 'd'], new Set(['a', 'c'])), {
    completed: 2,
    total: 4,
    percent: 50,
  });

  const sample = ALL_PRACTICE_QUESTIONS.slice(0, 4);
  const doneSet = new Set([sample[0].id, sample[2].id]);
  const flagSet = new Set([sample[1].id, sample[2].id]);
  assert.equal(filterQuestionsByStatus(sample, doneSet, 'all', flagSet).length, 4);
  assert.equal(filterQuestionsByStatus(sample, doneSet, 'done', flagSet).length, 2);
  assert.equal(filterQuestionsByStatus(sample, doneSet, 'todo', flagSet).length, 2);
  assert.equal(filterQuestionsByStatus(sample, doneSet, 'flagged', flagSet).length, 2);

  assert.equal(clampIndex(-3, 5), 0);
  assert.equal(clampIndex(2, 5), 2);
  assert.equal(clampIndex(99, 5), 4);
  assert.equal(clampIndex(3, 0), 0);

  assert.equal(formatExamTimer(7200), '2:00:00');
  assert.equal(formatExamTimer(3661), '1:01:01');
  assert.equal(formatExamTimer(599), '09:59');
  assert.equal(formatExamTimer(0), '00:00');
  assert.equal(formatExamTimer(-10), '00:00');

  const validQIds = new Set(ALL_PRACTICE_QUESTIONS.map((q) => q.id));
  const initial = createInitialSimulationSession(SIMULATION_MODULES[0]);
  assert.equal(initial.moduleId, 'uas-gasal-25-26');
  assert.equal(initial.currentIndex, 0);
  assert.equal(initial.secondsLeft, 7200);
  assert.equal(initial.isRunning, true);
  assert.equal(initial.showTopics, true);

  const restored = parseSimulationSession(
    JSON.stringify({
      ...initial,
      currentIndex: 3,
      secondsLeft: 5120,
      peekedIds: ['q-6-3', 'nonexistent-id'],
    }),
    SIMULATION_MODULES,
    validQIds
  );
  assert.ok(restored);
  assert.equal(restored.currentIndex, 3);
  assert.equal(restored.secondsLeft, 5120);
  assert.deepEqual(restored.peekedIds, ['q-6-3']);

  assert.equal(parseSimulationSession('not-json', SIMULATION_MODULES, validQIds), null);
  assert.equal(
    parseSimulationSession(JSON.stringify({ moduleId: 'unknown' }), SIMULATION_MODULES, validQIds),
    null
  );
});
