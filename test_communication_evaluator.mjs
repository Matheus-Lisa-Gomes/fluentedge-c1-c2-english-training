/**
 * Automated Calibration & Unit Tests for FluentEdge Communication Assessment Engine
 * Run with: node test_communication_evaluator.mjs
 */

import {
  COMM_RUBRIC_VERSION,
  getPerformanceBand,
  resolveApplicableCriteria,
  extractEvidenceSnippets,
  evaluateCommunication,
  evaluateTurnPracticeFeedback
} from './js/modules/communication-evaluator.js';

let passed = 0;
let failed = 0;

function assert(label, condition, details = '') {
  if (condition) {
    console.log(`  ✓ PASS: ${label}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${label}${details ? ' — ' + details : ''}`);
    failed++;
  }
}

console.log('=== 1. Rubric Version & Band Mapping ===');
assert('Rubric version is 1.0.0', COMM_RUBRIC_VERSION === '1.0.0');
assert('Score 5 -> Developing', getPerformanceBand(5).label === 'Developing');
assert('Score 12 -> Competent', getPerformanceBand(12).label === 'Competent');
assert('Score 17 -> Advanced', getPerformanceBand(17).label === 'Advanced');
assert('Score 21 -> Highly Advanced', getPerformanceBand(21).label === 'Highly Advanced');
assert('Score 24 -> Exceptional', getPerformanceBand(24).label === 'Exceptional');

console.log('\n=== 2. Applicable Criteria & Monologue Proportional Scaling ===');
const discussionScenario = {
  id: 'discussion_c1_001',
  category: 'structured-discussion',
  level: 'C1',
  domain: 'technology',
  title: 'AI Governance in Universities',
  prompt: 'Should universities restrict the use of generative AI?',
  turns: [
    { id: 't1', type: 'counterargument', prompt: 'Could outright bans disadvantage students who rely on AI for accessibility?' },
    { id: 't2', type: 'follow-up', prompt: 'How would you verify academic integrity in practice?' }
  ],
  expectedConcepts: ['universities', 'integrity', 'assessment', 'accessibility'],
  assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction']
};

const monologueScenario = {
  id: 'explain_c1_001',
  category: 'explaining-complex-ideas',
  level: 'C1',
  domain: 'economics',
  title: 'Inflation & Purchasing Power',
  isMonologue: true,
  defaultAudience: 'general-public',
  prompt: 'Explain why moderate inflation is targeted by central banks to someone with no economics background.',
  expectedConcepts: ['prices', 'money', 'spending', 'central bank'],
  assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction']
};

const discCriteria = resolveApplicableCriteria(discussionScenario);
const monoCriteria = resolveApplicableCriteria(monologueScenario);
assert('Interactive discussion includes interaction', discCriteria.includes('interaction') && discCriteria.length === 5);
assert('Monologue explanation excludes interaction', !monoCriteria.includes('interaction') && monoCriteria.length === 4);

console.log('\n=== 3. Benchmark Calibration: Strong Interactive C1/C2 Response ===');
const strongTurns = [
  {
    prompt: discussionScenario.prompt,
    text: 'In my view, universities should regulate rather than ban generative AI, because blanket prohibitions ignore how rapidly workplace expectations are shifting. For example, requiring transparent citation of AI tools preserves academic integrity while teaching critical evaluation. However, this approach only works if institutions redesign assessment tasks toward oral defences and process portfolios.'
  },
  {
    prompt: discussionScenario.turns[0].prompt,
    text: 'To your point on accessibility, outright bans would indeed penalize neurodivergent or non-native students who use assistive tools for drafting structure. Therefore, distinguishing between assistive editing and automated authorship is essential, albeit administratively demanding.'
  },
  {
    prompt: discussionScenario.turns[1].prompt,
    text: 'Regarding practical verification, universities can shift away from take-home essays alone. Specifically, combining staged drafts with brief in-class oral check-ins ensures students genuinely understand their submitted arguments.'
  }
];

const strongReport = evaluateCommunication({
  scenario: discussionScenario,
  responses: strongTurns,
  level: 'C1',
  mode: 'challenge'
});

console.log(`  Scaled Score: ${strongReport.layerB.scaledScore25}/25 (${strongReport.layerB.band.label})`);
assert('Strong interactive response scores >= 20/25 (Highly Advanced+)', strongReport.layerB.scaledScore25 >= 20, `Got ${strongReport.layerB.scaledScore25}`);
assert('All 5 criteria scored (maxApplicable = 25)', strongReport.layerB.maxApplicable === 25);
assert('Layer A linguistic metrics kept separate', typeof strongReport.layerA.linguisticMetrics.wordCount === 'number');
assert('Evidence quotes are verbatim substrings of learner text', strongReport.layerB.evidenceQuotes.every(q => {
  const cleanQ = q.replace(/…$/, '');
  const full = strongTurns.map(t => t.text).join(' ');
  return full.includes(cleanQ) || q.startsWith('Engaged domain') || q.startsWith('Substantively') || q.startsWith('Register check');
}));

console.log('\n=== 4. Benchmark Calibration: Weak / Developing Response ===');
const weakTurns = [
  { prompt: discussionScenario.prompt, text: 'I think AI is bad stuff and things. Kids should not use it.' },
  { prompt: discussionScenario.turns[0].prompt, text: 'Maybe.' },
  { prompt: discussionScenario.turns[1].prompt, text: 'Teachers can check.' }
];
const weakReport = evaluateCommunication({
  scenario: discussionScenario,
  responses: weakTurns,
  level: 'C1',
  mode: 'practice'
});
console.log(`  Weak Score: ${weakReport.layerB.scaledScore25}/25 (${weakReport.layerB.band.label})`);
assert('Weak response falls in Developing band (< 10)', weakReport.layerB.scaledScore25 < 10, `Got ${weakReport.layerB.scaledScore25}`);
assert('Weaknesses identified and recommendations populated', weakReport.layerB.weaknesses.length > 0 && weakReport.layerB.recommendations.suggestedComponents.length > 0);

console.log('\n=== 5. Empty Submission Guard (No Fabricated Evidence) ===');
const emptyReport = evaluateCommunication({ scenario: discussionScenario, responses: '', level: 'C1' });
assert('Empty submission scores 0/25', emptyReport.layerB.scaledScore25 === 0);
assert('Empty submission evidence cites 0 words', emptyReport.layerB.criteria.clarity.evidence[0].includes('0 words'));

console.log('\n=== 6. Monologue Proportional Scaling & Audience Calibration ===');
const accessibleExplanation = `
  Think of inflation like the gradual rising of water in a pool. Essentially, when prices creep up slowly each year, your money buys slightly less tomorrow than it does today.
  Why do central banks actually want a small amount of inflation, around two percent, rather than zero? Because if people expect prices to fall, they delay spending, which slows down jobs and businesses.
  For example, imagine waiting months to buy a laptop because it will be cheaper next season. Therefore, moderate inflation keeps money moving through the economy, although it becomes harmful if wages fail to keep pace.
`;
const jargonExplanation = `
  Notwithstanding macroeconomic heterogeneity, central banks target non-zero inflation inasmuch as deflationary expectations engender ontological hysteresis in aggregate demand. Paradigmatic monetary frameworks stipulate stochastic nominal rigidities.
`;

const accessibleReport = evaluateCommunication({
  scenario: monologueScenario,
  responses: accessibleExplanation,
  audience: 'general-public'
});
const jargonReport = evaluateCommunication({
  scenario: monologueScenario,
  responses: jargonExplanation,
  audience: 'general-public'
});

console.log(`  Accessible General Public Score: ${accessibleReport.layerB.scaledScore25}/25 (raw ${accessibleReport.layerB.rawTotal}/${accessibleReport.layerB.maxApplicable})`);
console.log(`  Jargon-Heavy General Public Score: ${jargonReport.layerB.scaledScore25}/25 (adaptability ${jargonReport.layerB.criteria.adaptability.score}/5)`);
assert('Monologue interaction criterion marked not applicable', accessibleReport.layerB.criteria.interaction.applicable === false && accessibleReport.layerB.criteria.interaction.score === null);
assert('Monologue maxApplicable is 20 and proportionally rescaled to 25', accessibleReport.layerB.maxApplicable === 20 && accessibleReport.layerB.scaledScore25 === Number(((accessibleReport.layerB.rawTotal / 20) * 25).toFixed(1)));
assert('Accessible explanation beats jargon-heavy text for general public', accessibleReport.layerB.scaledScore25 > jargonReport.layerB.scaledScore25);
assert('Jargon does not earn higher adaptability than analogies for general public', accessibleReport.layerB.criteria.adaptability.score > jargonReport.layerB.criteria.adaptability.score);

console.log('\n=== 7. Stance Neutrality Verification ===');
const proSide = 'In my view, strict AI restrictions are necessary because early undergraduates still need foundational writing habits. For example, drafting manually builds analytical memory. However, targeted exceptions should exist for disability support, and ultimately assessments must evolve.';
const antiSide = 'In my view, strict AI restrictions are counterproductive because graduates must learn responsible co-editing before entering the workforce. For example, audited AI workflows teach critical verification. However, unassisted exams remain vital for baseline fluency, and ultimately policy must stay balanced.';
const evalPro = evaluateCommunication({ scenario: { ...discussionScenario, turns: [] }, responses: proSide });
const evalAnti = evaluateCommunication({ scenario: { ...discussionScenario, turns: [] }, responses: antiSide });
assert('Opposing stances with equal reasoning quality score within 1.5 points', Math.abs(evalPro.layerB.scaledScore25 - evalAnti.layerB.scaledScore25) <= 1.5, `Pro=${evalPro.layerB.scaledScore25}, Anti=${evalAnti.layerB.scaledScore25}`);

console.log('\n=== 8. Practice Mode Per-Turn Coaching ===');
const briefCoaching = evaluateTurnPracticeFeedback(discussionScenario.prompt, 'Yes I agree.', discussionScenario);
const richCoaching = evaluateTurnPracticeFeedback(discussionScenario.prompt, strongTurns[0].text, discussionScenario);
assert('Brief practice turn receives actionable tips', briefCoaching.ready && briefCoaching.tips.length >= 2);
assert('Rich practice turn recognizes reasoning & nuance', richCoaching.ready && richCoaching.strengths.length >= 2);

console.log(`\n========================================`);
console.log(`Communication Evaluator Tests: ${passed} passed, ${failed} failed`);
console.log(`========================================`);
if (failed > 0) process.exit(1);

