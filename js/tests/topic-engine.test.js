/**
 * FluentEdge — Topic Generation Engine Tests
 *
 * Run with Node.js:
 *   node js/tests/topic-engine.test.js
 *
 * No external test framework needed — uses a minimal inline harness.
 */

import {
  MAIN_SUBJECTS, TENSIONS, SCOPES, STAKEHOLDERS, PROMPT_TYPES,
  validateTopic, generateTopicFromTree, generateRandomTreeTopic,
  TECH_MAIN_SUBJECTS, TECH_TENSIONS, generateRandomTechTreeTopic
} from '../data/topics.js';

let passed = 0;
let failed = 0;
const failures = [];

function expect(label, actual, expected) {
  if (actual === expected) {
    console.log('  PASS: ' + label);
    passed++;
  } else {
    const msg = 'FAIL: ' + label + '\n       expected: ' + JSON.stringify(expected) + '\n       actual:   ' + JSON.stringify(actual);
    console.error('  ' + msg);
    failures.push(msg);
    failed++;
  }
}

function expectTrue(label, value) { expect(label, !!value, true); }
function expectFalse(label, value) { expect(label, !!value, false); }
function section(title) { console.log('\n--- ' + title + ' ---'); }

function makeSeededRng(seed) {
  var s = seed;
  return function() {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// =============================================================================
// 1. Data integrity
// =============================================================================

section('Data integrity');

expectTrue('MAIN_SUBJECTS has >= 20 entries', MAIN_SUBJECTS.length >= 20);
expectTrue('TENSIONS has >= 12 entries', TENSIONS.length >= 12);
expectTrue('SCOPES has 4 entries', SCOPES.length === 4);
expectTrue('STAKEHOLDERS has 7 entries', STAKEHOLDERS.length === 7);
expectTrue('PROMPT_TYPES has 6 entries', PROMPT_TYPES.length === 6);
expectTrue('TECH_MAIN_SUBJECTS has >= 15 entries', TECH_MAIN_SUBJECTS.length >= 15);
expectTrue('TECH_TENSIONS has >= 6 entries', TECH_TENSIONS.length >= 6);

MAIN_SUBJECTS.forEach(function(s) {
  expectTrue('Subject "' + s.id + '" has id, name, domain, keywords',
    s.id && s.name && s.domain && Array.isArray(s.keywords) && s.keywords.length > 0);
});

TENSIONS.forEach(function(t) {
  expectTrue('Tension "' + t.id + '" has pole1 and pole2', t.pole1 && t.pole2);
});

PROMPT_TYPES.forEach(function(pt) {
  expectTrue('PromptType "' + pt.id + '" has a generate function', typeof pt.generate === 'function');
});

// =============================================================================
// 2. generateTopicFromTree (explicit construction)
// =============================================================================

section('generateTopicFromTree — explicit construction');

var aiSubject = MAIN_SUBJECTS.find(function(s) { return s.id === 'artificial-intelligence'; });
var natScope  = SCOPES.find(function(s) { return s.id === 'national'; });
var convTen   = TENSIONS.find(function(t) { return t.id === 'convenience-vs-independence'; });
var toWhatPT  = PROMPT_TYPES.find(function(p) { return p.id === 'to-what-extent'; });

var t1 = generateTopicFromTree(aiSubject, 'C1', {
  tension: convTen,
  scope: natScope,
  stakeholders: [STAKEHOLDERS[0], STAKEHOLDERS[1]],
  promptType: toWhatPT
});

expectTrue('Topic has id', !!t1.id);
expectTrue('Topic has title', !!t1.title);
expectTrue('Topic has directive', !!t1.directive);
expectTrue('Topic has mainSubject', !!t1.mainSubject);
expectTrue('Topic has no subTheme/subTheme1/subTheme2', !t1.subTheme && !t1.subTheme1 && !t1.subTheme2);
expectTrue('Topic has tension', !!t1.tension);
expectTrue('Topic has scope', !!t1.scope);
expectTrue('Topic has seed', !!t1.seed);
expect('Topic mainSubject id is artificial-intelligence', t1.mainSubject.id, 'artificial-intelligence');
expect('Topic targetLevel is C1', t1.targetLevel, 'C1');
expect('Topic cefrTarget is C1 / C2', t1.cefrTarget, 'C1 / C2');
expect('Topic seed.subjectId matches', t1.seed.subjectId, 'artificial-intelligence');

var t2 = generateTopicFromTree(aiSubject, 'C1', {
  customTitle: 'Custom Test Title',
  customDirective: 'This is a custom directive with enough words.',
  tension: convTen,
  scope: natScope,
  stakeholders: [STAKEHOLDERS[0]],
  promptType: toWhatPT
});
expect('Custom title override applied', t2.title, 'Custom Test Title');
expect('Custom directive override applied', t2.directive, 'This is a custom directive with enough words.');

var t3 = generateTopicFromTree('artificial-intelligence', 'C1');
expectTrue('String ID resolution: mainSubject resolved', t3.mainSubject && t3.mainSubject.id === 'artificial-intelligence');

// =============================================================================
// 3. validateTopic
// =============================================================================

section('validateTopic');

var validTopic = generateTopicFromTree(aiSubject, 'C1', {
  tension: convTen, scope: natScope, stakeholders: [STAKEHOLDERS[0]], promptType: toWhatPT
});
var v1 = validateTopic(validTopic);
expectTrue('Valid topic passes validation', v1.valid);
expect('No errors on valid topic', v1.errors.length, 0);

var badTopic = { mainSubject: null, tension: null, promptType: null, scope: null, title: '', directive: '' };
var v2 = validateTopic(badTopic);
expectFalse('Null-field topic fails validation', v2.valid);
expectTrue('Multiple errors reported', v2.errors.length > 3);

// =============================================================================
// 4. generateRandomTreeTopic — deterministic with seeded RNG
// =============================================================================

section('generateRandomTreeTopic — deterministic with seeded RNG');

var rng1 = makeSeededRng(42);
var r1 = generateRandomTreeTopic('C1', null, rng1);

expectTrue('Random C1 topic has title', !!r1.title);
expectTrue('Random C1 topic has directive', !!r1.directive);
expectTrue('Random C1 topic has tension', !!r1.tension);
expectTrue('Random C1 topic has scope', !!r1.scope);
expectTrue('Random C1 topic mainSubject exists', !!r1.mainSubject);
expectTrue('Random C1 topic has no sub-themes', !r1.subTheme && !r1.subTheme1 && !r1.subTheme2);
expect('Random C1 topic cefrTarget is C1 / C2', r1.cefrTarget, 'C1 / C2');

var rng2 = makeSeededRng(99);
var r2 = generateRandomTreeTopic('C2', null, rng2);
expect('Random C2 topic cefrTarget is C2', r2.cefrTarget, 'C2');
expect('Random C2 topic targetLevel is C2', r2.targetLevel, 'C2');
expectTrue('Random C2 type includes C2', r2.type.includes('C2'));

// =============================================================================
// 5. Subject exclusion & Cooldown
// =============================================================================

section('Subject exclusion & Cooldown');

var rng3 = makeSeededRng(123);
var r3 = generateRandomTreeTopic('C1', 'artificial-intelligence', rng3);
expectTrue('Excluded subject is not picked', r3.mainSubject.id !== 'artificial-intelligence');

var rngCool = makeSeededRng(7777);
var drawn = [];
for (var i = 0; i < 8; i++) {
  var t = generateRandomTreeTopic('C1', null, rngCool);
  drawn.push(t.mainSubject.id);
}
expectTrue('8 draws produce unique subjects within 8-draw cooldown', new Set(drawn).size === 8);

// =============================================================================
// 6. Prompt type & Tech generator checks
// =============================================================================

section('Prompt type generation');

var testSubject = MAIN_SUBJECTS.find(function(s) { return s.id === 'workforce-automation'; });
var testTension = TENSIONS.find(function(t) { return t.id === 'efficiency-vs-equity'; });
var testScope   = SCOPES.find(function(s) { return s.id === 'global'; });
var testStks    = [STAKEHOLDERS[0], STAKEHOLDERS[1]];

PROMPT_TYPES.forEach(function(pt) {
  var generated = pt.generate(testSubject, testTension, testScope, testStks);
  expectTrue('Prompt type "' + pt.id + '" generates a non-empty string', typeof generated === 'string' && generated.length > 20);
});

var techSample = generateRandomTechTreeTopic('C2', null, makeSeededRng(55));
expectTrue('Tech topic has isTechTopic and no sub-themes', techSample.isTechTopic && !techSample.subTheme && !techSample.subTheme1);

// =============================================================================
// 7. C1 vs C2 difficulty profiles
// =============================================================================

section('C1 vs C2 difficulty profiles');

var c1Topics = [];
var c2Topics = [];
for (var k = 0; k < 30; k++) {
  c1Topics.push(generateRandomTreeTopic('C1', null, makeSeededRng(k * 13)));
  c2Topics.push(generateRandomTreeTopic('C2', null, makeSeededRng(k * 13)));
}

expectTrue('All C1 topics have correct cefrTarget', c1Topics.every(function(t) { return t.cefrTarget === 'C1 / C2'; }));
expectTrue('All C2 topics have correct cefrTarget', c2Topics.every(function(t) { return t.cefrTarget === 'C2'; }));

var c2Preferred = { 'evaluate': true, 'ethical-evaluation': true, 'comparative-analysis': true };
var c2PreferredCount = c2Topics.filter(function(t) { return t.promptType && c2Preferred[t.promptType.id]; }).length;
var c1PreferredInC2  = c1Topics.filter(function(t) { return t.promptType && c2Preferred[t.promptType.id]; }).length;
expectTrue('C2 topics show higher use of C2-preferred prompt types than C1 topics',
  c2PreferredCount >= c1PreferredInC2);

console.log('\n================================================');
console.log('Results: ' + passed + ' passed, ' + failed + ' failed');
if (failures.length > 0) {
  console.log('\nFailed tests:');
  failures.forEach(function(f) { console.log('  ' + f); });
}
console.log('================================================');

if (failed > 0) process.exit(1);
