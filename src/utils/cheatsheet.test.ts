import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import {
  ALL_TOPICS,
  HANDBOOK_PARTS,
  TRIAGE_FLOW_STEPS,
  TRIAGE_OPTIONS,
  TRIAGE_WIZARD_STEPS,
} from '../data/integralHandbook';
import {
  collectAllLookupFormulas,
  filterSavedFormulas,
  filterTopics,
  filterTriageOptions,
  getDisclosureSummary,
  groupTopicsByPart,
  parseSavedTopicIds,
  toggleSetItem,
} from './cheatsheet';
import { parseInlineMathSegments } from './richMath';

test('every LaTeX formula and inline math expression compiles cleanly in KaTeX with zero raw carets in prose', () => {
  const formulas: { loc: string; latex: string }[] = [];
  const proseFields: { loc: string; text: string }[] = [];

  for (const t of ALL_TOPICS) {
    formulas.push({ loc: `${t.id}.canonicalLatex`, latex: t.canonicalLatex });
    proseFields.push({ loc: `${t.id}.patternCue`, text: t.patternCue });
    if (t.examTip) proseFields.push({ loc: `${t.id}.examTip`, text: t.examTip });

    t.recognitionCues.forEach((cue, idx) => {
      proseFields.push({ loc: `${t.id}.recognitionCues[${idx}]`, text: cue });
    });

    (t.universalSteps ?? []).forEach((step, idx) => {
      proseFields.push({ loc: `${t.id}.universalSteps[${idx}].title`, text: step.title });
      proseFields.push({ loc: `${t.id}.universalSteps[${idx}].detail`, text: step.detail });
    });

    t.classifications.forEach((c, idx) => {
      proseFields.push({ loc: `${t.id}.class[${idx}].label`, text: c.caseLabel });
      proseFields.push({ loc: `${t.id}.class[${idx}].actionText`, text: c.actionText });
      if (c.conditionLatex) formulas.push({ loc: `${t.id}.class[${idx}].cond`, latex: c.conditionLatex });
      if (c.actionLatex) formulas.push({ loc: `${t.id}.class[${idx}].act`, latex: c.actionLatex });
    });

    if (t.shortSubtitle) {
      assert.equal(t.shortSubtitle.includes('$'), false, `Plain-text shortSubtitle contains '$' at ${t.id}`);
    }
    (t.lookupTables ?? []).forEach((tb) => {
      assert.equal(tb.title.includes('$'), false, `Plain-text table title contains '$' at ${t.id}.${tb.id}`);
      proseFields.push({ loc: `${t.id}.${tb.id}.title`, text: tb.title });
      if (tb.subtitle) proseFields.push({ loc: `${t.id}.${tb.id}.subtitle`, text: tb.subtitle });
      tb.rows.forEach((r) => {
        if (r.group) assert.equal(r.group.includes('$'), false, `Plain-text group contains '$' at ${t.id}.${tb.id}.${r.id}`);
        if (r.label) proseFields.push({ loc: `${t.id}.${tb.id}.${r.id}.label`, text: r.label });
        if (r.note) proseFields.push({ loc: `${t.id}.${tb.id}.${r.id}.note`, text: r.note });
        formulas.push({ loc: `${t.id}.${tb.id}.${r.id}.in`, latex: r.inputLatex });
        formulas.push({ loc: `${t.id}.${tb.id}.${r.id}.out`, latex: r.outputLatex });
      });
    });

    t.examples.forEach((ex) => {
      formulas.push({ loc: `${ex.id}.problem`, latex: ex.problemLatex });
      formulas.push({ loc: `${ex.id}.answer`, latex: ex.answerLatex });
      proseFields.push({ loc: `${ex.id}.label`, text: ex.label });
      proseFields.push({ loc: `${ex.id}.summaryHint`, text: ex.summaryHint });
      ex.steps.forEach((st) => {
        formulas.push({ loc: `${st.id}.math`, latex: st.math });
        proseFields.push({ loc: `${st.id}.title`, text: st.title });
        proseFields.push({ loc: `${st.id}.why`, text: st.why });
        if (st.pitfall) proseFields.push({ loc: `${st.id}.pitfall`, text: st.pitfall });
        st.breakdown.forEach((b, bIdx) => {
          proseFields.push({ loc: `${st.id}.breakdown[${bIdx}].label`, text: b.label });
          if (b.math) formulas.push({ loc: `${st.id}.breakdown[${bIdx}]`, latex: b.math });
          if (b.note) proseFields.push({ loc: `${st.id}.breakdown[${bIdx}].note`, text: b.note });
        });
      });
    });
  }

  for (const opt of TRIAGE_OPTIONS) {
    if (opt.symptomLatex) formulas.push({ loc: `triage.${opt.id}`, latex: opt.symptomLatex });
    proseFields.push({ loc: `triage.${opt.id}.title`, text: opt.symptomTitle });
    proseFields.push({ loc: `triage.${opt.id}.note`, text: opt.recommendationNote });
  }

  for (const part of HANDBOOK_PARTS) {
    proseFields.push({ loc: `part.${part.id}.subtitle`, text: part.subtitle });
  }

  for (const step of TRIAGE_FLOW_STEPS) {
    proseFields.push({ loc: `flow.${step.order}.title`, text: step.title });
    proseFields.push({ loc: `flow.${step.order}.check`, text: step.check });
  }

  for (const wStep of Object.values(TRIAGE_WIZARD_STEPS)) {
    proseFields.push({ loc: `wizard.${wStep.id}.question`, text: wStep.question });
    proseFields.push({ loc: `wizard.${wStep.id}.hint`, text: wStep.hint });
    for (const choice of wStep.choices) {
      proseFields.push({ loc: `wizard.${wStep.id}.${choice.id}.label`, text: choice.label });
      if (choice.exampleLatex) {
        formulas.push({ loc: `wizard.${wStep.id}.${choice.id}.ex`, latex: choice.exampleLatex });
      }
      if (choice.recommendation) {
        proseFields.push({
          loc: `wizard.${wStep.id}.${choice.id}.note`,
          text: choice.recommendation.actionNote,
        });
        proseFields.push({
          loc: `wizard.${wStep.id}.${choice.id}.move`,
          text: choice.recommendation.firstMove,
        });
      }
    }
  }

  for (const field of proseFields) {
    const segments = parseInlineMathSegments(field.text);
    for (const seg of segments) {
      if (seg.type === 'math') {
        formulas.push({ loc: `inline:${field.loc}`, latex: seg.value });
      } else {
        assert.equal(
          seg.value.includes('^'),
          false,
          `Raw caret found outside inline math at ${field.loc}: "${seg.value}"`
        );
      }
    }
  }

  assert.ok(formulas.length >= 250, `Expected 250+ formulas (including inline math), got ${formulas.length}`);
  for (const item of formulas) {
    assert.doesNotThrow(
      () => katex.renderToString(item.latex, { throwOnError: true, strict: false }),
      `KaTeX failed at ${item.loc}: ${item.latex}`
    );
  }
});

test('handbook covers all 4 parts with complete 3-level disclosure content', () => {
  assert.equal(HANDBOOK_PARTS.length, 4);
  assert.equal(ALL_TOPICS.length, 19);
  assert.equal(ALL_TOPICS.some((t) => t.id === 'aplikasi-fisika'), false);

  const grouped = groupTopicsByPart(ALL_TOPICS);
  assert.equal(grouped['bagian-1'].length, 2);
  assert.equal(grouped['bagian-2'].length, 6);
  assert.equal(grouped['bagian-3'].length, 7);
  assert.equal(grouped['bagian-4'].length, 4);

  for (const topic of ALL_TOPICS) {
    assert.ok(topic.patternCue.length > 10, `Topic ${topic.id} needs a concise Level 1 pattern cue`);
    assert.ok(topic.canonicalLatex.length > 2, `Topic ${topic.id} needs a canonical formula`);
    const hasLookupTable = Boolean(topic.lookupTables && topic.lookupTables.some((tb) => tb.rows.length >= 2));
    assert.ok(
      topic.classifications.length >= 2 || hasLookupTable,
      `Topic ${topic.id} needs Level 2 classifications or lookupTables`
    );
    assert.ok(topic.examples.length >= 1, `Topic ${topic.id} needs at least one worked example`);
    for (const example of topic.examples) {
      assert.ok(example.steps.length >= 2, `Example ${example.id} needs at least 2 steps`);
      for (const step of example.steps) {
        assert.ok(step.why.length > 10, `Step ${step.id} needs a Level 3 'why' explanation`);
        assert.ok(step.breakdown.length >= 1, `Step ${step.id} needs Level 3 algebraic breakdown`);
      }
    }
  }
});

test('lookup tables have globally unique formula IDs, complete basic/cot-csc coverage, and support saving + search', () => {
  const allFormulas = collectAllLookupFormulas(ALL_TOPICS);
  assert.ok(allFormulas.length >= 70, `Expected 70+ lookup formulas across handbook, got ${allFormulas.length}`);

  const uniqueIds = new Set(allFormulas.map((f) => f.row.id));
  assert.equal(uniqueIds.size, allFormulas.length, 'Every lookup formula row ID must be globally unique');

  // Verify Bagian 1.1 has complete basic trig (including cot & csc) and hyperbolic formulas
  const dasarTopic = ALL_TOPICS.find((t) => t.id === 'rumus-dasar');
  assert.ok(dasarTopic?.lookupTables?.[0]);
  const dasarIds = new Set(dasarTopic.lookupTables[0].rows.map((r) => r.id));
  for (const requiredId of [
    'f-dasar-sin',
    'f-dasar-cos',
    'f-dasar-tan',
    'f-dasar-cot',
    'f-dasar-sec',
    'f-dasar-csc',
    'f-dasar-arctan',
    'f-dasar-arcsin',
    'f-dasar-sinh',
  ]) {
    assert.equal(dasarIds.has(requiredId), true, `Missing basic formula ${requiredId}`);
  }

  // Verify Bagian 2.3 covers cot-csc strategies (C1, C2, C3) AND worked examples
  const trigTopic = ALL_TOPICS.find((t) => t.id === 'integral-trigonometri');
  assert.ok(trigTopic?.lookupTables?.[0]);
  const trigIds = new Set(trigTopic.lookupTables[0].rows.map((r) => r.id));
  for (const requiredId of ['f-trig-c1-csc', 'f-trig-c2-cot', 'f-trig-c3-siklik']) {
    assert.equal(trigIds.has(requiredId), true, `Missing cot-csc strategy row ${requiredId}`);
  }
  assert.ok(
    trigTopic.examples.some((ex) => ex.problemLatex.includes('\\cot') && ex.problemLatex.includes('\\csc')),
    'Topic 2.3 must include at least one worked example for cot-csc'
  );

  // Verify search matches lookup table entries (e.g. "csc", "sinh")
  const cscTopics = filterTopics(ALL_TOPICS, { query: 'csc', scope: 'all', savedIds: new Set() });
  assert.ok(cscTopics.some((t) => t.id === 'rumus-dasar'));
  assert.ok(cscTopics.some((t) => t.id === 'integral-trigonometri'));

  // Verify per-formula saving & filtering
  const savedSet = new Set(['f-dasar-sin', 'f-trig-c1-csc']);
  const allSaved = filterSavedFormulas(allFormulas, savedSet, '');
  assert.deepEqual(
    allSaved.map((f) => f.row.id),
    ['f-dasar-sin', 'f-trig-c1-csc']
  );
  const filteredSaved = filterSavedFormulas(allFormulas, savedSet, 'cot');
  assert.deepEqual(
    filteredSaved.map((f) => f.row.id),
    ['f-trig-c1-csc']
  );
  // Verify audited coverage: 3.1 Riemann sigmas, 3.7 TNR, 4.1 Polar, 4.2 shifted axes, 4.3 parametric, 4.4 x=g(y) & parametric
  const allIdSet = new Set(allFormulas.map((f) => f.row.id));
  for (const requiredAuditedId of [
    'f-dasar-ivp-1',
    'f-usub-cerdik-kuadrat',
    'f-pp-integrasi-kuadrat',
    'f-sigma-c',
    'f-sigma-i',
    'f-sigma-i2',
    'f-sigma-i3',
    'f-tnr-rata',
    'f-tnr-teorema',
    'f-luas-polar-1',
    'f-vol-washer-dy',
    'f-vol-shell-dy',
    'f-vol-geser-h',
    'f-arc-param',
    'f-arc-polar',
    'f-surf-yx-x',
    'f-surf-yx-y',
    'f-surf-xy-y',
    'f-surf-xy-x',
    'f-surf-param-x',
    'f-surf-param-y',
    'f-surf-geser',
    'f-surf-pappus',
  ]) {
    assert.equal(allIdSet.has(requiredAuditedId), true, `Missing audited formula ${requiredAuditedId}`);
  }

  // Verify every Bagian 04 topic has at least 4 universal solving steps
  const part4Topics = ALL_TOPICS.filter((t) => t.partId === 'bagian-4');
  for (const t of part4Topics) {
    assert.ok(
      t.universalSteps && t.universalSteps.length >= 4,
      `Bagian 04 topic ${t.id} must define at least 4 universal solving steps`
    );
  }
});

test('every triage option and step-by-step wizard route points to valid topics covering all 19 methods', () => {
  const validIds = new Set(ALL_TOPICS.map((t) => t.id));
  assert.ok(TRIAGE_OPTIONS.length >= 10);
  for (const opt of TRIAGE_OPTIONS) {
    assert.ok(
      validIds.has(opt.targetTopicId),
      `Triage option "${opt.id}" references missing topic "${opt.targetTopicId}"`
    );
  }

  const reachableTopics = new Set<string>();
  for (const wStep of Object.values(TRIAGE_WIZARD_STEPS)) {
    assert.ok(wStep.choices.length >= 2, `Wizard step ${wStep.id} should have at least 2 choices`);
    for (const choice of wStep.choices) {
      assert.ok(
        Boolean(choice.nextStepId) !== Boolean(choice.recommendation),
        `Wizard choice ${choice.id} must have either nextStepId or recommendation`
      );
      if (choice.nextStepId) {
        assert.ok(TRIAGE_WIZARD_STEPS[choice.nextStepId], `Missing next step ${choice.nextStepId}`);
      }
      if (choice.recommendation) {
        assert.ok(
          validIds.has(choice.recommendation.targetTopicId),
          `Wizard choice ${choice.id} references missing topic ${choice.recommendation.targetTopicId}`
        );
        reachableTopics.add(choice.recommendation.targetTopicId);
      }
    }
  }
  assert.equal(reachableTopics.size, ALL_TOPICS.length, 'Wizard should cover all 19 handbook topics');
});

test('filterTopics matches Indonesian and mathematical keywords accurately', () => {
  const emptySaved = new Set<string>();

  const liateMatches = filterTopics(ALL_TOPICS, {
    query: 'LIATE',
    scope: 'all',
    savedIds: emptySaved,
  });
  assert.ok(liateMatches.some((t) => t.id === 'integral-parsial'));

  const weierstrassMatches = filterTopics(ALL_TOPICS, {
    query: 'weierstrass',
    scope: 'all',
    savedIds: emptySaved,
  });
  assert.deepEqual(
    weierstrassMatches.map((t) => t.id),
    ['substitusi-merasionalkan']
  );

  const multiTokenMatches = filterTopics(ALL_TOPICS, {
    query: 'batas simetris',
    scope: 'bagian-3',
    savedIds: emptySaved,
  });
  assert.ok(multiTokenMatches.some((t) => t.id === 'simetri-genap-ganjil'));
  assert.ok(multiTokenMatches.some((t) => t.id === 'nilai-mutlak-piecewise'));

  const noMatches = filterTopics(ALL_TOPICS, {
    query: 'xyzzy-tidak-ada-123',
    scope: 'all',
    savedIds: emptySaved,
  });
  assert.equal(noMatches.length, 0);
});

test('saved bookmark scope filters and parses localStorage safely', () => {
  const validIds = new Set(ALL_TOPICS.map((t) => t.id));
  const saved = parseSavedTopicIds(JSON.stringify(['integral-parsial', 'invalid-id', 42]), validIds);
  assert.deepEqual([...saved], ['integral-parsial']);

  const corrupted = parseSavedTopicIds('{not-valid-json', validIds);
  assert.equal(corrupted.size, 0);

  const filteredSaved = filterTopics(ALL_TOPICS, {
    query: '',
    scope: 'saved',
    savedIds: saved,
  });
  assert.deepEqual(
    filteredSaved.map((t) => t.id),
    ['integral-parsial']
  );
});

test('toggleSetItem and triage category filtering work deterministically', () => {
  const s1 = toggleSetItem(new Set(), 'tdk-1');
  assert.equal(s1.has('tdk-1'), true);
  const s2 = toggleSetItem(s1, 'tdk-1');
  assert.equal(s2.has('tdk-1'), false);

  const batasOpts = filterTriageOptions(TRIAGE_OPTIONS, 'batas');
  assert.ok(batasOpts.length >= 3);
  assert.ok(batasOpts.every((o) => o.category === 'batas'));

  assert.match(getDisclosureSummary(0, 0, 18), /Peta Besar/);
  assert.match(getDisclosureSummary(2, 0, 18), /2 topik dibuka/);
  assert.match(getDisclosureSummary(2, 3, 18), /3 langkah dibedah/);
});
