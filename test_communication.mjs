/**
 * Automated Tests for FluentEdge Communication Lab Scenario Banks (85) & Session Manager
 * Run with: node test_communication.mjs
 */

import { COMM_DISCUSSIONS } from './js/data/communication/discussions.js';
import { COMM_PROFESSIONAL } from './js/data/communication/professional.js';
import { COMM_EXPLANATIONS } from './js/data/communication/explanations.js';
import { COMM_SPONTANEOUS } from './js/data/communication/spontaneous.js';
import { COMM_PERSUASION } from './js/data/communication/persuasion.js';
import { CommunicationSession } from './js/modules/communication-session.js';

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

console.log('=== 1. Complete 85-Scenario Bank Integrity ===');
assert('Structured Discussions has 20 scenarios', COMM_DISCUSSIONS.length === 20, `Got ${COMM_DISCUSSIONS.length}`);
assert('Professional Communication has 15 scenarios', COMM_PROFESSIONAL.length === 15, `Got ${COMM_PROFESSIONAL.length}`);
assert('Explaining Complex Ideas has 15 scenarios', COMM_EXPLANATIONS.length === 15, `Got ${COMM_EXPLANATIONS.length}`);
assert('Spontaneous Communication has 20 scenarios', COMM_SPONTANEOUS.length === 20, `Got ${COMM_SPONTANEOUS.length}`);
assert('Persuasion & Rhetoric has 15 scenarios', COMM_PERSUASION.length === 15, `Got ${COMM_PERSUASION.length}`);

const allInteractive = [
  ...COMM_DISCUSSIONS,
  ...COMM_PROFESSIONAL,
  ...COMM_SPONTANEOUS,
  ...COMM_PERSUASION
];
const allScenarios = [...allInteractive, ...COMM_EXPLANATIONS];
assert('Total Communication Lab scenario bank equals 85 scenarios', allScenarios.length === 85, `Got ${allScenarios.length}`);

const uniqueIds = new Set(allScenarios.map(s => s.id));
assert('All 85 scenario IDs are unique', uniqueIds.size === allScenarios.length);

const validInteractiveSchema = allInteractive.every(sc =>
  sc.id &&
  sc.category &&
  (sc.level === 'C1' || sc.level === 'C2') &&
  sc.domain &&
  sc.title &&
  sc.role &&
  sc.context &&
  sc.prompt &&
  Array.isArray(sc.objectives) && sc.objectives.length >= 3 &&
  Array.isArray(sc.turns) && sc.turns.length >= 2 &&
  Array.isArray(sc.assessmentCriteria) && sc.assessmentCriteria.length >= 4 &&
  typeof sc.suggestedDuration === 'number' && sc.suggestedDuration > 0
);
assert('All 70 interactive scenarios conform to multi-turn schema', validInteractiveSchema);

const validExplanationSchema = COMM_EXPLANATIONS.every(sc =>
  sc.id &&
  sc.category === 'explaining-complex-ideas' &&
  sc.isMonologue === true &&
  (sc.level === 'C1' || sc.level === 'C2') &&
  sc.domain &&
  sc.title &&
  sc.role &&
  sc.context &&
  sc.prompt &&
  sc.audiencePrompts &&
  sc.audiencePrompts['general-public'] &&
  sc.audiencePrompts['university-students'] &&
  sc.audiencePrompts['subject-specialists'] &&
  Array.isArray(sc.objectives) && sc.objectives.length >= 3 &&
  Array.isArray(sc.assessmentCriteria) && sc.assessmentCriteria.length === 4 &&
  typeof sc.suggestedDuration === 'number' && sc.suggestedDuration > 0
);
assert('All 15 Explaining Complex Ideas scenarios conform to monologue + 3-audience schema', validExplanationSchema);

const validPersuasionStrategies = COMM_PERSUASION.every(sc =>
  Array.isArray(sc.rhetoricalStrategies) && sc.rhetoricalStrategies.length >= 3
);
assert('All 15 Persuasion & Rhetoric scenarios specify target rhetorical strategies', validPersuasionStrategies);

const c1Disc = COMM_DISCUSSIONS.filter(s => s.level === 'C1').length;
const c2Disc = COMM_DISCUSSIONS.filter(s => s.level === 'C2').length;
assert('Structured Discussions has balanced C1 (10) & C2 (10)', c1Disc === 10 && c2Disc === 10);

console.log('\n=== 2. Practice Mode Session Flow ===');
const sampleDisc = COMM_DISCUSSIONS[0];
const practiceSession = new CommunicationSession({
  scenario: sampleDisc,
  mode: 'practice',
  level: 'C1'
});

assert('Practice session starts active (prepSeconds = 0 by default)', practiceSession.status === 'active');
assert('Practice session exposes all turns on non-spontaneous discussion', practiceSession.getVisibleTurns().length === 3);

const emptyAttempt = practiceSession.submitTurnResponse('   ');
assert('Empty turn submission is rejected cleanly', emptyAttempt.accepted === false);

const turn1Res = practiceSession.submitTurnResponse(
  'In my view, governments should introduce tiered oversight for high-risk AI systems because unchecked deployment in hiring or healthcare creates systemic harm. For example, transparent auditing preserves public trust while allowing startups to innovate safely.',
  { inputMode: 'text', elapsedSeconds: 35 }
);
assert('Turn 1 accepted with immediate Practice coaching', turn1Res.accepted && !turn1Res.completed && turn1Res.turnCoaching.ready);
assert('Session advances to Turn 1 (counterargument)', practiceSession.currentTurnIndex === 1);

const turn2Res = practiceSession.submitTurnResponse(
  'To your point about startups moving offshore, binding market-access rules—similar to aviation or pharmaceutical standards—ensure any firm serving domestic citizens meets safety thresholds.',
  { inputMode: 'speech', elapsedSeconds: 30, speechMetrics: { wpm: 142 } }
);
assert('Turn 2 advances to Turn 2 (follow-up)', turn2Res.accepted && !turn2Res.completed && practiceSession.currentTurnIndex === 2);

const turn3Res = practiceSession.submitTurnResponse(
  'Regarding priority domains, healthcare and automated hiring must come first because errors directly affect human wellbeing and livelihood. Ultimately, proportionate rules strengthen durable innovation.',
  { inputMode: 'text', elapsedSeconds: 28 }
);
assert('Final turn completes session and runs evaluator', turn3Res.completed === true && practiceSession.status === 'completed');
assert('Final evaluation uses 5-criterion scale (/25)', turn3Res.evaluation.layerB.maxApplicable === 25 && turn3Res.evaluation.layerB.scaledScore25 > 0);
assert('Mixed text+speech input mode aggregated in speechMetrics', turn3Res.evaluation.layerA.speechMetrics.inputMode === 'mixed');

console.log('\n=== 3. Challenge Mode & Spontaneous Hidden Follow-Ups ===');
const sampleSpont = COMM_SPONTANEOUS[0];
const challengeSession = new CommunicationSession({
  scenario: sampleSpont,
  mode: 'challenge',
  level: 'C1',
  prepSeconds: 10,
  responseTimerSeconds: 45
});

assert('Challenge session with prepSeconds starts in prep state', challengeSession.status === 'prep');
assert('Challenge session hides upcoming follow-ups initially (visible = 1)', challengeSession.getVisibleTurns().length === 1 && challengeSession.areUpcomingTurnsHidden());

challengeSession.startActivePhase();
assert('startActivePhase transitions to active', challengeSession.status === 'active');

// Simulate exceeding advisory response timer — must NOT penalize or block submission
const lateRes = challengeSession.submitTurnResponse(
  'AI boosts workplace productivity by automating routine synthesis and drafting, allowing teams to focus on higher-order analysis.',
  { elapsedSeconds: 95, inputMode: 'text' }
);
assert('Submission after advisory timer (95s > 45s) succeeds without error', lateRes.accepted === true && !lateRes.turnCoaching);
assert('After Turn 0 submit, Turn 1 unlocks while Turn 2 stays hidden', challengeSession.getVisibleTurns().length === 2);

challengeSession.submitTurnResponse('To your point on dependency, teams should mandate human verification checkpoints so critical thinking stays sharp.', { elapsedSeconds: 40 });
assert('All 3 turns visible upon reaching final turn', challengeSession.getVisibleTurns().length === 3);

const finalChallenge = challengeSession.submitTurnResponse('Specifically, structured peer code and prose reviews keep junior staff building foundational judgment.', { elapsedSeconds: 35 });
assert('Challenge session completes and produces full report', finalChallenge.completed && finalChallenge.evaluation.layerB.scaledScore25 >= 12);

console.log('\n=== 4. Explaining Complex Ideas (Audience Switching & Monologue Scaling) ===');
const expScenario = COMM_EXPLANATIONS[0];
const expSession = new CommunicationSession({
  scenario: expScenario,
  mode: 'practice',
  level: 'C1',
  audience: 'general-public'
});
const publicPrompt = expSession.getCurrentTurn().prompt;
const switched = expSession.setAudience('subject-specialists');
const specialistPrompt = expSession.getCurrentTurn().prompt;
assert('Audience switching updates opening prompt dynamically', switched && publicPrompt !== specialistPrompt);

expSession.setAudience('general-public');
const expComplete = expSession.submitTurnResponse(
  'Think of an mRNA vaccine like a temporary recipe card handed to your body’s kitchen. First, for instance, cells read that harmless recipe to build one surface protein so your immune system recognizes the virus early. Furthermore, because the temporary card dissolves quickly, it never alters your permanent DNA cookbook—although brief soreness shows defense training works.',
  { elapsedSeconds: 50, inputMode: 'text' }
);
assert('Monologue explanation completes in 1 turn', expComplete.completed === true);
assert('Monologue marks Interaction N/A and scales 4 criteria (/20 -> /25)',
  expComplete.evaluation.layerB.criteria.interaction.applicable === false &&
  expComplete.evaluation.layerB.maxApplicable === 20 &&
  expComplete.evaluation.layerB.scaledScore25 >= 15
);
assert('Audience switching blocked after initial turn is submitted', expSession.setAudience('university-students') === false);

console.log('\n=== 5. Persuasion & Rhetoric Session Flow ===');
const persScenario = COMM_PERSUASION[0];
const persSession = new CommunicationSession({
  scenario: persScenario,
  mode: 'practice',
  level: 'C1'
});
persSession.submitTurnResponse('I acknowledge that continuous client coverage is critical, although a staggered 90-day pilot with measurable response-time benchmarks keeps Friday availability intact while testing productivity gains.');
persSession.submitTurnResponse('To your point about competitor responsiveness, enterprise accounts stay assigned to rotating senior leads every Friday, whereas internal deep-work blocks prevent burnout and improve retention.');
const persResult = persSession.submitTurnResponse('If metrics remain flat after two months, we will revert to standard scheduling unless voluntary retention and client satisfaction measurably improve.');
assert('Persuasion multi-turn session completes with rhetorical adaptation scored',
  persResult.completed === true &&
  persResult.evaluation.layerB.criteria.adaptability.score >= 3.5 &&
  persResult.evaluation.layerB.scaledScore25 >= 15
);

console.log(`\n========================================`);
console.log(`Communication Session & Data Tests: ${passed} passed, ${failed} failed`);
console.log(`========================================`);
if (failed > 0) process.exit(1);

