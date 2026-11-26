import { SYNTACTIC_PATTERNS } from './js/modules/evaluator.js';

const tests = [
  ['negativeInversion', 'Seldom has humanity faced such an acute ethical conundrum.'],
  ['cleftSentence', 'What remains of paramount concern is the unchecked autonomy of algorithms.'],
  ['cleftSentence', 'It was the rapid proliferation of synthetic media that compromised civic trust.'],
  ['passiveReporting', 'It is widely contended that statutory oversight must be enacted.'],
  ['invertedConditional', 'Were governments to hesitate, irreparable damage would ensue.'],
  ['invertedConditional', 'Had regulators intervened earlier, this crisis could have been mitigated.'],
  ['complexConcession', 'Notwithstanding the economic utility, personal privacy is imperiled.'],
  ['participleClause', 'Having examined the empirical data, researchers concluded that bias was inherent.'],
  ['locativeInversion', 'Central to this debate lies the question of democratic accountability.'],
  ['anticipatoryExtraposition', 'It remains exceedingly difficult to reconcile convenience with privacy.'],
  ['nominalizedSubject', 'The relentless commodification of attention threatens civic deliberation.'],
  ['academicHedging', 'Unregulated automation may well exacerbate regional disparities.'],
  ['mandativeSubjunctive', 'It is imperative that the commission be impartial in its findings.'],
  ['absoluteClause', 'The conference having concluded, the delegates drafted their joint declaration.'],
  ['mixedConditional', 'Had authorities acted a decade ago, contemporary democracy would not now be vulnerable.'],
  ['prepositionalRelative', 'A dilemma the ramifications of which extend far beyond national borders.'],
  ['correlativeComparative', 'The more interconnected platforms become, the greater the potential systemic risk.'],
  ['invertedConcession', 'Arduous though it may be, structural reform cannot be postponed.'],
  ['soSuchInversion', 'So pervasive has algorithmic curation become that public norms are shifting.'],
  ['negativePurposeLest', 'Lawmakers must intervene now lest public trust erode beyond repair.'],
  ['onlyAfterInversion', 'Only by enforcing transparent audits can society safeguard democratic oversight.'],
  ['emphaticDoubleNegation', 'Such outcomes are neither trivial nor easily reversed without reform.']
];

const patternCount = Object.keys(SYNTACTIC_PATTERNS).length;
let allPass = patternCount === 20;
console.log(`Registered Syntactic Patterns: ${patternCount} (Expected: 20)`);

tests.forEach(([key, sentence]) => {
  const passed = SYNTACTIC_PATTERNS[key].regex.test(sentence);
  if (!passed) allPass = false;
  console.log(`${passed ? '✓ PASS' : '✗ FAIL'} [${SYNTACTIC_PATTERNS[key].name}]: "${sentence}"`);
});

console.log('\nFinal Result:', allPass ? `ALL ${tests.length} SAMPLES PASSED (20 PATTERNS)` : 'SOME FAILED');
if (!allPass) process.exit(1);
