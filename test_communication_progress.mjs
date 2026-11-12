/**
 * Automated Tests for FluentEdge Communication Progress Tracker
 * Run with: node test_communication_progress.mjs
 */

import { COMM_DISCUSSIONS } from './js/data/communication/discussions.js';
import { COMM_PROFESSIONAL } from './js/data/communication/professional.js';
import { evaluateCommunication } from './js/modules/communication-evaluator.js';
import { CommunicationProgressTracker } from './js/modules/communication-progress.js';

let passed = 0;
let failed = 0;

function assert(label, condition, detail = '') {
  if (condition) {
    console.log(`  ✓ PASS: ${label}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${label}${detail ? ' — ' + detail : ''}`);
    failed++;
  }
}

function createMemoryStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };
}

console.log('=== 1. Corrupt Storage Resilience & Recording ===');
const corruptTracker = new CommunicationProgressTracker(createMemoryStorage({ fluentedge_comm_progress_v1: '{invalid-json' }));
assert('Corrupt JSON degrades gracefully to empty records', corruptTracker.getHistory().length === 0);

const storage = createMemoryStorage();
const tracker = new CommunicationProgressTracker(storage);

const weakEval = evaluateCommunication({
  scenario: COMM_DISCUSSIONS[0],
  responses: [
    { prompt: COMM_DISCUSSIONS[0].prompt, text: 'I think AI is good stuff and things.' },
    { prompt: COMM_DISCUSSIONS[0].turns[0].prompt, text: 'Maybe.' },
    { prompt: COMM_DISCUSSIONS[0].turns[1].prompt, text: 'Healthcare.' }
  ],
  mode: 'practice'
});

const strongEval = evaluateCommunication({
  scenario: COMM_DISCUSSIONS[0],
  responses: [
    {
      prompt: COMM_DISCUSSIONS[0].prompt,
      text: 'In my view, governments should enact risk-tiered AI oversight because unchecked deployment creates severe accountability gaps. For example, medical diagnostics require rigorous pre-market auditing. However, low-risk creative tools should remain lightly regulated.'
    },
    {
      prompt: COMM_DISCUSSIONS[0].turns[0].prompt,
      text: 'To your point on startups moving offshore, market-access compliance rules ensure any provider operating locally meets identical safeguards, preventing a race to the bottom.'
    },
    {
      prompt: COMM_DISCUSSIONS[0].turns[1].prompt,
      text: 'Specifically, healthcare and employment screening must take priority because errors directly compromise safety and equal opportunity.'
    }
  ],
  mode: 'challenge'
});

const monologueEval = evaluateCommunication({
  scenario: {
    id: 'explain_test_01',
    category: 'explaining-complex-ideas',
    level: 'C1',
    isMonologue: true,
    defaultAudience: 'general-public',
    title: 'Compound Interest',
    prompt: 'Explain compound interest simply.'
  },
  responses: 'Think of compound interest like a snowball rolling downhill. Essentially, you earn interest not only on your initial savings, but also on the interest you already earned last year. For example, saving consistently early produces much larger growth over twenty years, although inflation can offset small returns.'
});

tracker.recordEvaluation(weakEval, { durationSeconds: 90 });
tracker.recordEvaluation(monologueEval, { durationSeconds: 75 });
tracker.recordEvaluation(strongEval, { durationSeconds: 140 });

// Reload from same storage to confirm persistence
const reloaded = new CommunicationProgressTracker(storage);
assert('All 3 evaluations persisted and reloaded', reloaded.getHistory().length === 3);

console.log('\n=== 2. Skill Averages (Excluding N/A Interaction) ===');
const avgs = reloaded.getSkillAverages();
assert('All 5 criteria have numeric averages', ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'].every(k => typeof avgs[k] === 'number'));
// Verify interaction average only averages the 2 interactive sessions (ignoring monologue null)
const expectedInteractionAvg = Number(((weakEval.layerB.criteria.interaction.score + strongEval.layerB.criteria.interaction.score) / 2).toFixed(2));
assert('Interaction average skips N/A monologue cleanly', avgs.interaction === expectedInteractionAvg, `Expected ${expectedInteractionAvg}, got ${avgs.interaction}`);

console.log('\n=== 3. Baseline vs Subsequent & Repeat Tracking ===');
const comparison = reloaded.getProgressComparison();
assert('Comparison detects improvement from baseline to recent', comparison.delta25 > 0, `Delta=${comparison.delta25}`);
assert('Comparison separates unique unfamiliar scenarios (2) and repeat rate (33%)', comparison.uniqueScenarios === 2 && comparison.repeatRate === 33);

const scenarioComp = reloaded.getScenarioComparison(COMM_DISCUSSIONS[0].id);
assert('Scenario comparison shows improvement across repeat attempts', scenarioComp && scenarioComp.attempts === 2 && scenarioComp.improvement25 > 0);

console.log('\n=== 4. Personalized Recommendations ===');
const recs = reloaded.getRecommendations([...COMM_DISCUSSIONS, ...COMM_PROFESSIONAL], 'C1', 3);
assert('Recommendations return 3 unattempted exercises', recs.exercises.length === 3 && recs.exercises.every(e => e.id !== COMM_DISCUSSIONS[0].id));

reloaded.clearAll();
assert('clearAll resets records cleanly', reloaded.getHistory().length === 0);

console.log(`\n========================================`);
console.log(`Communication Progress Tests: ${passed} passed, ${failed} failed`);
console.log(`========================================`);
if (failed > 0) process.exit(1);

