/**
 * FluentEdge Communication Lab — Assessment Engine (Stage 4)
 *
 * Implements the Two-Layer Evaluation Architecture:
 *   Layer A — Linguistic Analysis (reuses evaluator.js helpers; kept strictly separate)
 *   Layer B — Communicative Performance (5 criteria on 0–5 scale, 0–25 proportional bands)
 *
 * Zero DOM or microphone dependencies: accepts structured scenario + response data
 * and returns deterministic, versioned, evidence-linked assessment reports.
 */

import { analyzeQuickMetrics, checkTargetWordUsage } from './evaluator.js';

export const COMM_RUBRIC_VERSION = '1.0.0';

export const COMM_PERFORMANCE_BANDS = [
  {
    id: 'developing',
    min: 0,
    max: 9.99,
    rangeLabel: '0–9',
    label: 'Developing',
    description: 'Ideas are partially conveyed but lack sufficient elaboration, logical signposting, or direct responsiveness to the communicative task.'
  },
  {
    id: 'competent',
    min: 10,
    max: 14.99,
    rangeLabel: '10–14',
    label: 'Competent',
    description: 'Communicates a recognizable position with basic reasoning, though nuance, audience calibration, or counterargument engagement remains uneven.'
  },
  {
    id: 'advanced',
    min: 15,
    max: 19.99,
    rangeLabel: '15–19',
    label: 'Advanced',
    description: 'Expresses complex ideas clearly and coherently with solid justification, appropriate register, and responsive engagement.'
  },
  {
    id: 'highly-advanced',
    min: 20,
    max: 22.99,
    rangeLabel: '20–22',
    label: 'Highly Advanced',
    description: 'Delivers persuasive, well-structured, audience-aware communication that handles objections and nuances smoothly.'
  },
  {
    id: 'exceptional',
    min: 23,
    max: 25,
    rangeLabel: '23–25',
    label: 'Exceptional',
    description: 'Demonstrates authoritative C1/C2 communicative mastery: crisp precision, balanced synthesis, diplomatic agility, and direct responsiveness.'
  }
];

export const COMM_CRITERIA_META = {
  clarity: {
    key: 'clarity',
    name: 'Clarity & Precision',
    shortName: 'Clarity',
    description: 'Expresses the core message unambiguously with well-controlled sentences and minimal vague filler.'
  },
  coherence: {
    key: 'coherence',
    name: 'Coherence & Logical Progression',
    shortName: 'Coherence',
    description: 'Organizes ideas sequentially with effective transitions, framing, and thematic continuity.'
  },
  argumentation: {
    key: 'argumentation',
    name: 'Argumentation & Critical Reasoning',
    shortName: 'Argumentation',
    description: 'Supports claims with causal reasoning, concrete examples, caveats, and acknowledgment of trade-offs.'
  },
  adaptability: {
    key: 'adaptability',
    name: 'Audience & Register Adaptation',
    shortName: 'Adaptability',
    description: 'Calibrates tone, diplomacy, simplification or technical depth to the target audience and context.'
  },
  interaction: {
    key: 'interaction',
    name: 'Interaction & Responsiveness',
    shortName: 'Interaction',
    description: 'Directly engages with interlocutor prompts, objections, and unexpected follow-up turns.'
  }
};

const STOP_WORDS_COMM = new Set([
  'about', 'above', 'after', 'again', 'against', 'all', 'also', 'although', 'always',
  'among', 'an', 'and', 'another', 'any', 'are', 'around', 'as', 'at', 'be', 'because',
  'been', 'before', 'being', 'between', 'both', 'but', 'by', 'can', 'could', 'did',
  'do', 'does', 'doing', 'done', 'during', 'each', 'either', 'enough', 'even', 'every',
  'for', 'from', 'further', 'had', 'has', 'have', 'having', 'here', 'how', 'however',
  'if', 'in', 'into', 'is', 'it', 'its', 'just', 'less', 'like', 'many', 'may', 'might',
  'more', 'most', 'much', 'must', 'neither', 'never', 'no', 'nor', 'not', 'now', 'of',
  'off', 'often', 'on', 'once', 'one', 'only', 'or', 'other', 'our', 'out', 'over',
  'own', 'perhaps', 'rather', 'really', 'same', 'several', 'should', 'since', 'so',
  'some', 'such', 'than', 'that', 'the', 'their', 'them', 'then', 'there', 'these',
  'they', 'this', 'those', 'though', 'through', 'to', 'too', 'under', 'until', 'up',
  'very', 'was', 'we', 'well', 'were', 'what', 'when', 'where', 'whether', 'which',
  'while', 'who', 'why', 'will', 'with', 'within', 'without', 'would', 'you', 'your'
]);

// ============================================================================
// PATTERN & SIGNAL DICTIONARIES
// ============================================================================

const POSITION_CLARITY_REGEX = /\b(in my view|i believe|i would argue|my position is|the core issue|specifically|to be precise|in essence|put simply|fundamentally|the central point|what matters most|to answer directly|this means that|in short)\b/gi;
const VAGUE_FILLER_REGEX = /\b(stuff|things|kind of|sort of|a lot of|lots of|you know|whatever|and so on|etc\.?)\b/gi;
const COHERENCE_CONNECTORS_REGEX = /\b(firstly|first of all|secondly|moreover|furthermore|in addition|however|nevertheless|nonetheless|conversely|on the other hand|consequently|therefore|as a result|accordingly|ultimately|in conclusion|to summarize|meanwhile|subsequently|by contrast|at the same time)\b/gi;
const REASONING_MARKERS_REGEX = /\b(because|since|given that|due to|owing to|leads to|results in|drives|causes|implies|demonstrates|indicates|if\s+[a-z]+\s+then|unless|provided that|assuming|in order to|so that)\b/gi;
const EXAMPLE_MARKERS_REGEX = /\b(for example|for instance|such as|consider|take the case|in practice|real-world|real world|an illustration|specifically|e\.g\.|imagine|suppose|picture)\b/gi;
const NUANCE_CONCESSION_REGEX = /\b(although|even though|while|whereas|admittedly|granted|to some extent|that said|having said that|however|yet|trade-?off|limitation|drawback|risk|caveat|downside|counterargument|on balance|depends on)\b/gi;
const PROFESSIONAL_DIPLOMACY_REGEX = /\b(acknowledge|appreciate|understand|concern|valid|perspective|collaborate|align|mitigate|contingency|feasible|timeline|scope|stakeholder|propose|alternative|solution|compromise|constructive|prioritize|deliverable)\b/gi;
const RHETORICAL_STRATEGY_REGEX = /\b(i acknowledge|see where you|valid point|to some extent|more relevant question|reframe|look at it differently|both perspectives|common ground|fair concern|granted|albeit|even so|precisely because|the real issue)\b/gi;
const ACCESSIBLE_ANALOGY_REGEX = /\b(think of|imagine|like a|similar to|everyday|in simple terms|put simply|analogy|picture|compare|means that|essentially|in other words|works like)\b/gi;
const DENSE_JARGON_REGEX = /\b(notwithstanding|inasmuch|epistemic|hegemony|ontological|phenomenological|paradigmatic|stochastic|epistemological|teleological|hermeneutic|anachronistic)\b/gi;
const RESPONSIVE_ENGAGEMENT_REGEX = /\b(to your point|regarding|you mentioned|that objection|that concern|fair point|addressing|in response|that depends|what you raise|if we look at|precisely|indeed|actually|even if)\b/gi;

// ============================================================================
// UTILITY HELPERS
// ============================================================================

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function roundHalf(val) {
  return Math.round(val * 2) / 2;
}

function countMatches(text, regex) {
  if (!text) return 0;
  const flags = regex.flags.includes('g') ? regex.flags : `${regex.flags}g`;
  const re = new RegExp(regex.source, flags);
  const m = text.match(re);
  return m ? m.length : 0;
}

function listUniqueMatches(text, regex) {
  if (!text) return [];
  const flags = regex.flags.includes('g') ? regex.flags : `${regex.flags}g`;
  const re = new RegExp(regex.source, flags);
  const matches = text.match(re) || [];
  return Array.from(new Set(matches.map(m => m.trim().toLowerCase())));
}

function splitSentences(text) {
  if (!text || !text.trim()) return [];
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

function extractKeywords(text) {
  if (!text) return [];
  return Array.from(new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 4 && !STOP_WORDS_COMM.has(w))
  ));
}

function truncateQuote(sentence, maxLen = 140) {
  const clean = (sentence || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).trimEnd() + '…';
}

/**
 * Extracts verbatim sentences from the learner's response matching a regex or concept list.
 * Never fabricates text not present in the submitted responses.
 */
export function extractEvidenceSnippets(responses, patternOrTerms, maxSnippets = 2) {
  const turns = Array.isArray(responses)
    ? responses
    : [{ label: 'Response', text: String(responses || '') }];

  const snippets = [];
  const seen = new Set();

  for (const turn of turns) {
    const text = (turn && turn.text ? String(turn.text) : '').trim();
    if (!text) continue;
    const sentences = splitSentences(text);

    for (const sentence of sentences) {
      let matched = false;
      if (patternOrTerms instanceof RegExp) {
        const re = new RegExp(patternOrTerms.source, patternOrTerms.flags.replace('g', ''));
        matched = re.test(sentence);
      } else if (Array.isArray(patternOrTerms) && patternOrTerms.length > 0) {
        const lower = sentence.toLowerCase();
        matched = patternOrTerms.some(term => term && lower.includes(String(term).toLowerCase()));
      }

      if (matched) {
        const quote = truncateQuote(sentence);
        if (quote && !seen.has(quote)) {
          seen.add(quote);
          snippets.push(quote);
          if (snippets.length >= maxSnippets) return snippets;
        }
      }
    }
  }

  return snippets;
}

/**
 * Maps a 0–25 score onto an internal Communication Lab performance band.
 */
export function getPerformanceBand(scaledScore25) {
  const score = clamp(Number(scaledScore25) || 0, 0, 25);
  for (const band of COMM_PERFORMANCE_BANDS) {
    if (score >= band.min && score <= band.max) {
      return band;
    }
  }
  return COMM_PERFORMANCE_BANDS[COMM_PERFORMANCE_BANDS.length - 1];
}

/**
 * Normalizes scenario criterion keys into canonical Communication Lab criterion keys.
 */
export function resolveApplicableCriteria(scenario = {}) {
  const isMonologue = Boolean(scenario.isMonologue) ||
    scenario.category === 'explaining-complex-ideas';

  const aliasMap = {
    clarity: 'clarity',
    coherence: 'coherence',
    argumentation: 'argumentation',
    reasoning: 'argumentation',
    adaptability: 'adaptability',
    audience: 'adaptability',
    register: 'adaptability',
    interaction: 'interaction',
    responsiveness: 'interaction'
  };

  let rawList = Array.isArray(scenario.assessmentCriteria) && scenario.assessmentCriteria.length > 0
    ? scenario.assessmentCriteria
    : ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'];

  const set = new Set();
  for (const item of rawList) {
    const mapped = aliasMap[String(item || '').toLowerCase().trim()];
    if (mapped) set.add(mapped);
  }

  // Ensure the 4 core monologue criteria are evaluated unless explicitly omitted
  if (set.size === 0) {
    ['clarity', 'coherence', 'argumentation', 'adaptability'].forEach(k => set.add(k));
  }

  if (isMonologue) {
    set.delete('interaction');
  }

  return Array.from(set);
}

// ============================================================================
// NORMALIZING INPUTS
// ============================================================================

function normalizeTurnResponses(input, scenario = {}) {
  if (Array.isArray(input)) {
    return input.map((t, idx) => ({
      turnIndex: idx,
      prompt: t.prompt || (idx === 0 ? scenario.prompt : ''),
      label: t.label || (idx === 0 ? 'Initial Response' : `Turn ${idx + 1}`),
      text: String(t.text || t.response || '').trim(),
      elapsedSeconds: Number(t.elapsedSeconds) || 0,
      inputMode: t.inputMode || 'text'
    }));
  }

  if (input && typeof input === 'object' && Array.isArray(input.turns)) {
    return normalizeTurnResponses(input.turns, scenario);
  }

  const singleText = typeof input === 'string'
    ? input
    : (input && typeof input.text === 'string' ? input.text : '');

  return [{
    turnIndex: 0,
    prompt: scenario.prompt || '',
    label: 'Response',
    text: singleText.trim(),
    elapsedSeconds: 0,
    inputMode: 'text'
  }];
}

// ============================================================================
// CRITERION SCORING FUNCTIONS (LAYER B)
// ============================================================================

function scoreClarity({ combinedText, sentences, wordCount, avgSentenceLength, level, turns }) {
  if (wordCount === 0) {
    return {
      score: 0,
      rationale: 'No response text was submitted to assess clarity and precision.',
      evidence: ['Observed response length: 0 words.']
    };
  }

  const minSubstantiveWords = level === 'C2' ? 45 : 35;
  const clarityMarkers = listUniqueMatches(combinedText, POSITION_CLARITY_REGEX);
  const vagueFillers = listUniqueMatches(combinedText, VAGUE_FILLER_REGEX);

  let score = 1.5;

  // Substantive elaboration
  if (wordCount >= minSubstantiveWords) score += 1.2;
  else if (wordCount >= 20) score += 0.6;
  else score -= 0.5;

  // Sentence control (ideal academic/spoken clarity range: 10–28 words avg)
  if (sentences.length >= 2 && avgSentenceLength >= 9 && avgSentenceLength <= 28) {
    score += 1.0;
  } else if (avgSentenceLength > 34 || (sentences.length === 1 && wordCount > 30)) {
    score += 0.3;
  } else if (sentences.length >= 2) {
    score += 0.6;
  }

  // Direct framing / precision markers
  if (clarityMarkers.length >= 2) score += 1.1;
  else if (clarityMarkers.length === 1) score += 0.6;

  // Vague filler penalty
  if (vagueFillers.length >= 3) score -= 1.0;
  else if (vagueFillers.length >= 1) score -= 0.4;

  // Bonus for clear declarative precision across multi-sentence response
  if (wordCount >= 70 && vagueFillers.length === 0 && sentences.length >= 3) {
    score += 0.3;
  }

  score = roundHalf(clamp(score, 0, 5));

  const evidence = extractEvidenceSnippets(turns, POSITION_CLARITY_REGEX, 2);
  if (evidence.length === 0 && sentences.length > 0) {
    evidence.push(truncateQuote(sentences[0]));
  }
  if (vagueFillers.length > 0) {
    evidence.push(`Vague phrasing observed: "${vagueFillers.slice(0, 3).join('", "')}".`);
  }

  let rationale;
  if (score >= 4.5) {
    rationale = 'Communicates ideas with crisp precision, explicit framing, and well-controlled sentence length.';
  } else if (score >= 3.5) {
    rationale = 'Core message is clear and well-paced, with minor room for sharper thesis framing or tighter phrasing.';
  } else if (score >= 2.5) {
    rationale = 'Meaning is understandable, though vague wording, brief answers, or long sentences reduce precision.';
  } else {
    rationale = `Response (${wordCount} words) is too brief or imprecise to establish clear C1/C2 meaning.`;
  }

  return { score, rationale, evidence };
}

function scoreCoherence({ combinedText, sentences, wordCount, turns }) {
  if (wordCount === 0) {
    return {
      score: 0,
      rationale: 'No response text was submitted to assess coherence and progression.',
      evidence: ['Observed response length: 0 words.']
    };
  }

  const connectors = listUniqueMatches(combinedText, COHERENCE_CONNECTORS_REGEX);
  const nonEmptyTurns = turns.filter(t => t.text.length > 0).length;

  let score = 1.2;

  if (sentences.length >= 4) score += 1.2;
  else if (sentences.length >= 2) score += 0.7;

  if (connectors.length >= 3) score += 1.6;
  else if (connectors.length === 2) score += 1.1;
  else if (connectors.length === 1) score += 0.6;

  // Multi-turn thematic continuity
  if (turns.length > 1 && nonEmptyTurns === turns.length) {
    score += 0.6;
  } else if (wordCount >= 65 && sentences.length >= 3) {
    score += 0.5;
  }

  // Opening + synthesis progression
  if (/\b(first|initially|to begin|at the outset)\b/i.test(combinedText) &&
      /\b(ultimately|consequently|therefore|overall|in summary|on balance)\b/i.test(combinedText)) {
    score += 0.5;
  }

  score = roundHalf(clamp(score, 0, 5));

  const evidence = extractEvidenceSnippets(turns, COHERENCE_CONNECTORS_REGEX, 2);
  if (evidence.length === 0) {
    evidence.push(`Detected ${sentences.length} sentence(s) and ${connectors.length} explicit discourse transition(s).`);
  }

  let rationale;
  if (score >= 4.5) {
    rationale = 'Ideas progress logically across well-signposted stages from premise to synthesis.';
  } else if (score >= 3.5) {
    rationale = 'Logical flow is easy to follow; adding stronger explicit transitions would sharpen progression.';
  } else if (score >= 2.5) {
    rationale = 'Basic sequence is present, but transitions between claims and conclusions are limited.';
  } else {
    rationale = 'Disconnected or underdeveloped structure; add explicit signposting between points.';
  }

  return { score, rationale, evidence };
}

function scoreArgumentation({ combinedText, wordCount, level, scenario, turns }) {
  if (wordCount === 0) {
    return {
      score: 0,
      rationale: 'No response text was submitted to assess argumentation and reasoning.',
      evidence: ['Observed response length: 0 words.']
    };
  }

  const reasons = listUniqueMatches(combinedText, REASONING_MARKERS_REGEX);
  const examples = listUniqueMatches(combinedText, EXAMPLE_MARKERS_REGEX);
  const nuances = listUniqueMatches(combinedText, NUANCE_CONCESSION_REGEX);

  const isExplanation = scenario.category === 'explaining-complex-ideas';

  let score = 1.0;

  // Causal / analytical justification
  if (reasons.length >= 3) score += 1.4;
  else if (reasons.length >= 2) score += 1.0;
  else if (reasons.length === 1) score += 0.5;

  // Concrete illustration or mechanism
  if (examples.length >= 2) score += 1.0;
  else if (examples.length === 1) score += 0.6;

  // Counterpoint / caveat / trade-off awareness (or conceptual boundary conditions for explanations)
  if (nuances.length >= 2) score += 1.2;
  else if (nuances.length === 1) score += 0.7;

  // C2 expects deeper multi-angle nuance and sustained elaboration
  const depthThreshold = level === 'C2' ? 95 : 65;
  if (wordCount >= depthThreshold) score += 0.5;
  else if (wordCount < 30) score -= 0.5;

  if (isExplanation && reasons.length >= 2 && examples.length >= 1) {
    score += 0.3;
  }

  score = roundHalf(clamp(score, 0, 5));

  const evidence = [
    ...extractEvidenceSnippets(turns, REASONING_MARKERS_REGEX, 1),
    ...extractEvidenceSnippets(turns, NUANCE_CONCESSION_REGEX, 1),
    ...extractEvidenceSnippets(turns, EXAMPLE_MARKERS_REGEX, 1)
  ].slice(0, 2);

  if (evidence.length === 0) {
    evidence.push(`Observed ${reasons.length} causal/reasoning marker(s), ${examples.length} example cue(s), and ${nuances.length} qualification/trade-off cue(s).`);
  }

  let rationale;
  if (score >= 4.5) {
    rationale = 'Constructs a nuanced, well-substantiated argument balancing mechanisms, examples, and counter-considerations.';
  } else if (score >= 3.5) {
    rationale = 'Provides clear justification; incorporating concrete examples or explicit caveats would elevate critical depth.';
  } else if (score >= 2.5) {
    rationale = 'Presents a stance, but relies partly on assertion rather than causal backing and counter-considerations.';
  } else {
    rationale = 'Claims lack sufficient supporting reasoning, concrete illustration, or balanced qualification.';
  }

  return { score, rationale, evidence };
}

function scoreAdaptability({ combinedText, wordCount, avgSentenceLength, scenario, audience, turns, linguisticMetrics }) {
  if (wordCount === 0) {
    return {
      score: 0,
      rationale: 'No response text was submitted to assess audience and register adaptation.',
      evidence: ['Observed response length: 0 words.']
    };
  }

  const category = scenario.category || 'structured-discussion';
  const registerProfile = scenario.registerProfile || 'academic';
  const effectiveAudience = audience || scenario.defaultAudience || 'general';

  const informalCount = (linguisticMetrics && linguisticMetrics.informalMatches)
    ? linguisticMetrics.informalMatches.length
    : 0;
  const diplomacyHits = listUniqueMatches(combinedText, PROFESSIONAL_DIPLOMACY_REGEX);
  const rhetoricalHits = listUniqueMatches(combinedText, RHETORICAL_STRATEGY_REGEX);
  const analogyHits = listUniqueMatches(combinedText, ACCESSIBLE_ANALOGY_REGEX);
  const jargonHits = listUniqueMatches(combinedText, DENSE_JARGON_REGEX);

  let score = 2.0;
  const evidence = [];

  // Domain/concept grounding (optional expectedConcepts from scenario)
  const expectedConcepts = Array.isArray(scenario.expectedConcepts) ? scenario.expectedConcepts : [];
  const matchedConcepts = expectedConcepts.filter(c =>
    combinedText.toLowerCase().includes(String(c).toLowerCase())
  );
  if (expectedConcepts.length > 0) {
    const ratio = matchedConcepts.length / expectedConcepts.length;
    if (ratio >= 0.4) score += 0.8;
    else if (matchedConcepts.length >= 1) score += 0.4;
  } else {
    score += 0.4;
  }

  if (category === 'explaining-complex-ideas') {
    if (effectiveAudience === 'general-public') {
      // Do NOT reward dense academic jargon for general public; reward analogies & accessible clarity
      if (analogyHits.length >= 2) score += 1.4;
      else if (analogyHits.length === 1) score += 0.9;
      if (avgSentenceLength <= 22) score += 0.6;
      if (jargonHits.length >= 2) {
        score -= 0.8;
        evidence.push(`Dense academic terms detected for a general audience: "${jargonHits.join('", "')}".`);
      }
      const analogyQuotes = extractEvidenceSnippets(turns, ACCESSIBLE_ANALOGY_REGEX, 1);
      evidence.push(...analogyQuotes);
    } else if (effectiveAudience === 'university-students') {
      if (analogyHits.length >= 1 || countMatches(combinedText, EXAMPLE_MARKERS_REGEX) >= 1) score += 1.0;
      if (countMatches(combinedText, REASONING_MARKERS_REGEX) >= 2) score += 0.8;
      if (informalCount === 0) score += 0.4;
    } else {
      // subject-specialists
      const specDepth = countMatches(combinedText, NUANCE_CONCESSION_REGEX) + countMatches(combinedText, REASONING_MARKERS_REGEX);
      if (specDepth >= 3) score += 1.2;
      else if (specDepth >= 1) score += 0.6;
      if (informalCount === 0) score += 0.6;
    }
  } else if (category === 'professional-communication') {
    if (diplomacyHits.length >= 3) score += 1.6;
    else if (diplomacyHits.length >= 1) score += 0.9;
    if (informalCount === 0) score += 0.6;
    else score -= Math.min(1.2, informalCount * 0.4);
    evidence.push(...extractEvidenceSnippets(turns, PROFESSIONAL_DIPLOMACY_REGEX, 2));
  } else if (category === 'persuasion-rhetoric') {
    if (rhetoricalHits.length >= 2) score += 1.6;
    else if (rhetoricalHits.length === 1) score += 0.9;
    if (diplomacyHits.length >= 1) score += 0.5;
    if (informalCount > 1) score -= 0.5;
    evidence.push(...extractEvidenceSnippets(turns, RHETORICAL_STRATEGY_REGEX, 2));
  } else {
    // structured-discussion or spontaneous-communication
    if (registerProfile === 'diplomatic' && diplomacyHits.length >= 1) score += 0.6;
    if (informalCount === 0) score += 1.0;
    else if (informalCount === 1) score += 0.4;
    else score -= 0.6;

    const c1Markers = linguisticMetrics ? linguisticMetrics.academicMarkerCount : 0;
    if (c1Markers >= 2) score += 0.7;
    else if (c1Markers >= 1 || countMatches(combinedText, NUANCE_CONCESSION_REGEX) >= 1) score += 0.4;
  }

  if (wordCount < 25) score = Math.min(score, 2.5);
  score = roundHalf(clamp(score, 0, 5));

  if (evidence.length === 0) {
    if (matchedConcepts.length > 0) {
      evidence.push(`Engaged domain concepts: ${matchedConcepts.slice(0, 4).join(', ')}.`);
    } else {
      evidence.push(`Register check (${effectiveAudience}): ${informalCount} colloquial/contraction flag(s) across ${wordCount} words.`);
    }
  }

  let rationale;
  if (category === 'explaining-complex-ideas' && effectiveAudience === 'general-public') {
    rationale = score >= 4
      ? 'Effectively translates complex concepts for non-specialists using accessible framing without unnecessary jargon.'
      : 'Consider replacing abstract terminology with everyday analogies and shorter explanatory steps for the general public.';
  } else if (category === 'professional-communication') {
    rationale = score >= 4
      ? 'Maintains a constructive, diplomatic workplace register aligned with stakeholder realities.'
      : 'Strengthen professional diplomacy by explicitly acknowledging constraints and proposing concrete next steps.';
  } else if (category === 'persuasion-rhetoric') {
    rationale = score >= 4
      ? 'Deploys strategic concession, qualification, and reframing appropriate for persuasive discourse.'
      : 'Integrate explicit concessions or reframing before pressing your counter-proposal.';
  } else {
    rationale = score >= 4
      ? 'Tone and register are well-calibrated to the scenario role and communicative context.'
      : 'Register or conceptual alignment with the scenario context could be sharpened.';
  }

  return { score, rationale, evidence: evidence.slice(0, 2) };
}

function scoreInteraction({ turns, scenario, wordCount }) {
  if (wordCount === 0) {
    return {
      score: 0,
      rationale: 'No response text was submitted to assess interaction and responsiveness.',
      evidence: ['Observed response length: 0 words.']
    };
  }

  const totalExpectedTurns = Array.isArray(scenario.turns) && scenario.turns.length > 0
    ? scenario.turns.length + 1
    : turns.length;
  const answeredTurns = turns.filter(t => t.text.split(/\s+/).filter(Boolean).length >= 8);
  const completionRatio = totalExpectedTurns > 0
    ? Math.min(1, answeredTurns.length / totalExpectedTurns)
    : (answeredTurns.length > 0 ? 1 : 0);

  let score = 1.0 + (completionRatio * 2.0);

  // Measure direct engagement with interlocutor follow-up prompts
  const followUpTurns = turns.slice(1);
  let turnEngagementHits = 0;
  const evidence = [];

  for (const turn of followUpTurns) {
    if (!turn.text) continue;
    const promptKws = extractKeywords(turn.prompt);
    const lowerResp = turn.text.toLowerCase();
    const sharedKws = promptKws.filter(kw => lowerResp.includes(kw));
    const hasResponsiveMarker = RESPONSIVE_ENGAGEMENT_REGEX.test(turn.text) ||
      NUANCE_CONCESSION_REGEX.test(turn.text);

    if (sharedKws.length >= 1 || hasResponsiveMarker) {
      turnEngagementHits++;
      if (evidence.length < 2) {
        const turnQuotes = extractEvidenceSnippets([turn], RESPONSIVE_ENGAGEMENT_REGEX, 1);
        if (turnQuotes.length > 0) {
          evidence.push(turnQuotes[0]);
        } else {
          const firstSent = splitSentences(turn.text)[0];
          if (firstSent) evidence.push(truncateQuote(firstSent));
        }
      }
    }
  }

  // Also check engagement with initial prompt if single-turn interactive prompt
  if (followUpTurns.length === 0 && turns[0] && turns[0].text) {
    const promptKws = extractKeywords(turns[0].prompt || scenario.prompt);
    const lowerResp = turns[0].text.toLowerCase();
    const shared = promptKws.filter(kw => lowerResp.includes(kw));
    const hasEngMarker = RESPONSIVE_ENGAGEMENT_REGEX.test(turns[0].text) ||
      NUANCE_CONCESSION_REGEX.test(turns[0].text);
    if (shared.length >= 2 || hasEngMarker) score += 1.4;
    else if (shared.length >= 1) score += 0.7;
  } else if (followUpTurns.length > 0) {
    const engRatio = turnEngagementHits / followUpTurns.length;
    score += engRatio * 1.8;
  }

  if (turns.every(t => t.text.split(/\s+/).filter(Boolean).length >= 20)) {
    score += 0.3;
  }

  score = roundHalf(clamp(score, 0, 5));

  if (evidence.length === 0) {
    evidence.push(`Substantively answered ${answeredTurns.length} of ${totalExpectedTurns} expected turn(s).`);
  }

  let rationale;
  if (score >= 4.5) {
    rationale = 'Directly addresses interlocutor objections and follow-up shifts without evading the core challenge.';
  } else if (score >= 3.5) {
    rationale = 'Responds to prompts consistently; referencing the interlocutor’s specific concern earlier in each turn will improve agility.';
  } else if (score >= 2.5) {
    rationale = 'Addresses part of the exchange, though some follow-up points receive brief or tangential replies.';
  } else {
    rationale = 'Limited engagement with follow-up prompts or incomplete turn coverage.';
  }

  return { score, rationale, evidence: evidence.slice(0, 2) };
}

// ============================================================================
// MAIN ASSESSMENT ENTRYPOINT
// ============================================================================

/**
 * Evaluates a completed Communication Lab exercise using the Two-Layer Rubric.
 *
 * @param {Object} params
 * @param {Object} params.scenario - Scenario object from js/data/communication/*.js
 * @param {Array|Object|string} params.responses - Learner turn responses
 * @param {string} [params.level] - 'C1' | 'C2'
 * @param {string} [params.mode] - 'practice' | 'challenge'
 * @param {string} [params.audience] - For explaining-complex-ideas ('general-public'|'university-students'|'subject-specialists')
 * @param {Object} [params.speechMetrics] - Optional { wpm, pronunciationAccuracy, inputMode }
 * @returns {Object} Structured Layer A + Layer B evaluation report
 */
export function evaluateCommunication({
  scenario = {},
  responses = [],
  level = scenario.level || 'C1',
  mode = 'practice',
  audience = null,
  speechMetrics = null
} = {}) {
  const turns = normalizeTurnResponses(responses, scenario);
  const combinedText = turns.map(t => t.text).filter(Boolean).join('\n\n').trim();
  const sentences = splitSentences(combinedText);

  // Layer A: Reuse evaluator.js linguistic metrics (kept strictly separate from communicative score)
  const vocabObjects = Array.isArray(scenario.vocabularySupport)
    ? scenario.vocabularySupport.map(w => (typeof w === 'string' ? { headword: w, stems: [w] } : w))
    : [];

  const quick = analyzeQuickMetrics(combinedText, vocabObjects, level);
  const words = combinedText ? combinedText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const avgSentenceLength = sentences.length > 0 ? Math.round(wordCount / sentences.length) : 0;

  const vocabSupportUsed = vocabObjects
    .filter(v => checkTargetWordUsage(v, combinedText).used)
    .map(v => v.headword || v.word);

  const layerA = {
    linguisticMetrics: {
      wordCount,
      sentenceCount: sentences.length,
      avgSentenceLength,
      typeTokenRatio: quick.typeTokenRatio || 0,
      academicMarkerCount: quick.academicMarkerCount || 0,
      identifiedStructures: quick.identifiedStructures || [],
      informalMatches: quick.informalMatches || []
    },
    vocabularySupportUsed: vocabSupportUsed,
    speechMetrics: speechMetrics ? { ...speechMetrics } : null
  };

  // Layer B: Five Communicative Criteria (0–5 each, N/A excluded proportionally)
  const applicableSet = new Set(resolveApplicableCriteria(scenario));
  const ctx = {
    combinedText,
    sentences,
    wordCount,
    avgSentenceLength,
    level,
    scenario,
    audience,
    turns,
    linguisticMetrics: layerA.linguisticMetrics
  };

  const scorers = {
    clarity: scoreClarity,
    coherence: scoreCoherence,
    argumentation: scoreArgumentation,
    adaptability: scoreAdaptability,
    interaction: scoreInteraction
  };

  const criteria = {};
  let rawTotal = 0;
  let maxApplicable = 0;
  let applicableCount = 0;

  for (const key of ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction']) {
    const meta = COMM_CRITERIA_META[key];
    if (!applicableSet.has(key)) {
      criteria[key] = {
        key,
        name: meta.name,
        shortName: meta.shortName,
        applicable: false,
        status: 'not_applicable',
        score: null,
        max: 0,
        rationale: 'Not applicable to this monologue communication task; total score is scaled proportionally.',
        evidence: []
      };
      continue;
    }

    const res = scorers[key](ctx);
    criteria[key] = {
      key,
      name: meta.name,
      shortName: meta.shortName,
      applicable: true,
      status: 'scored',
      score: res.score,
      max: 5,
      rationale: res.rationale,
      evidence: res.evidence
    };
    rawTotal += res.score;
    maxApplicable += 5;
    applicableCount += 1;
  }

  const scaledScore25 = maxApplicable > 0
    ? Number(((rawTotal / maxApplicable) * 25).toFixed(1))
    : 0;
  const percentage = maxApplicable > 0
    ? Math.round((rawTotal / maxApplicable) * 100)
    : 0;
  const band = getPerformanceBand(scaledScore25);

  // Identify strengths & weaknesses from actual scored criteria
  const scoredList = Object.values(criteria).filter(c => c.applicable);
  const sortedDesc = [...scoredList].sort((a, b) => b.score - a.score);
  const sortedAsc = [...scoredList].sort((a, b) => a.score - b.score);

  const strengths = sortedDesc
    .filter(c => c.score >= 3.5)
    .slice(0, 2)
    .map(c => ({
      criterion: c.key,
      name: c.name,
      score: c.score,
      detail: c.rationale,
      evidence: c.evidence[0] || null
    }));

  const weaknesses = sortedAsc
    .filter(c => c.score < 4.0)
    .slice(0, 2)
    .map(c => ({
      criterion: c.key,
      name: c.name,
      score: c.score,
      detail: c.rationale,
      evidence: c.evidence[0] || null
    }));

  const recommendations = buildRecommendations(weaknesses, scenario);
  const evidenceQuotes = Array.from(new Set(
    scoredList.flatMap(c => c.evidence).filter(Boolean)
  )).slice(0, 5);

  return {
    rubricVersion: COMM_RUBRIC_VERSION,
    evaluatedAt: new Date().toISOString(),
    scenarioId: scenario.id || 'ad-hoc',
    category: scenario.category || 'structured-discussion',
    title: scenario.title || 'Communication Exercise',
    level,
    mode,
    audience: audience || scenario.defaultAudience || null,
    turnCount: turns.length,
    layerA,
    layerB: {
      criteria,
      applicableCount,
      rawTotal: Number(rawTotal.toFixed(1)),
      maxApplicable,
      scaledScore25,
      percentage,
      band,
      strengths,
      weaknesses,
      evidenceQuotes,
      recommendations
    }
  };
}

/**
 * Generates lightweight immediate per-turn coaching for Practice Mode.
 */
export function evaluateTurnPracticeFeedback(turnPrompt, responseText, scenario = {}, options = {}) {
  const text = String(responseText || '').trim();
  const words = text ? text.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  if (wordCount === 0) {
    return {
      ready: false,
      wordCount: 0,
      tips: ['Provide a spoken or typed response before requesting coaching.']
    };
  }

  const tips = [];
  const strengths = [];

  if (wordCount < 20) {
    tips.push(`Brief turn (${wordCount} words). Aim to support your point with at least one explicit reason or example.`);
  } else {
    strengths.push(`Substantive turn (${wordCount} words).`);
  }

  if (countMatches(text, REASONING_MARKERS_REGEX) > 0) {
    strengths.push('Includes causal reasoning.');
  } else {
    tips.push('Add a causal connector ("because", "given that", "consequently") to justify your claim.');
  }

  if (countMatches(text, NUANCE_CONCESSION_REGEX) > 0 || countMatches(text, RESPONSIVE_ENGAGEMENT_REGEX) > 0) {
    strengths.push('Shows nuance or direct interlocutor engagement.');
  } else if (scenario.category !== 'explaining-complex-ideas') {
    tips.push('Consider acknowledging a trade-off or addressing the prompt’s implied objection directly.');
  }

  if (scenario.category === 'explaining-complex-ideas' && options.audience === 'general-public') {
    if (countMatches(text, ACCESSIBLE_ANALOGY_REGEX) > 0) {
      strengths.push('Uses accessible framing or analogy for a non-specialist audience.');
    } else {
      tips.push('For the general public, anchor the concept with an everyday analogy or plain-language comparison.');
    }
  }

  return {
    ready: true,
    wordCount,
    strengths,
    tips
  };
}

function buildRecommendations(weaknesses, scenario) {
  const map = {
    clarity: { component: 'explaining-complex-ideas', action: 'Practice stating your core thesis in one crisp sentence before elaborating.' },
    coherence: { component: 'structured-discussion', action: 'Use explicit signposting ("First…", "Conversely…", "Ultimately…") across turns.' },
    argumentation: { component: 'persuasion-rhetoric', action: 'Pair every claim with a concrete mechanism/example and at least one caveat.' },
    adaptability: { component: 'professional-communication', action: 'Calibrate tone and terminology explicitly to the listener’s role and expertise.' },
    interaction: { component: 'spontaneous-communication', action: 'Open follow-up turns by directly addressing the interlocutor’s specific objection.' }
  };

  if (!weaknesses || weaknesses.length === 0) {
    return {
      summary: 'Balanced communicative performance across all criteria. Try Challenge Mode at C2 difficulty to stretch agility.',
      suggestedComponents: ['spontaneous-communication', 'persuasion-rhetoric'],
      focusCriteria: []
    };
  }

  const focusCriteria = weaknesses.map(w => w.key || w.criterion);
  const actions = focusCriteria.map(k => map[k]?.action).filter(Boolean);
  const suggestedComponents = Array.from(new Set(
    focusCriteria.map(k => map[k]?.component).filter(Boolean)
  ));

  return {
    summary: actions.join(' '),
    suggestedComponents: suggestedComponents.length > 0 ? suggestedComponents : [scenario.category || 'structured-discussion'],
    focusCriteria
  };
}
