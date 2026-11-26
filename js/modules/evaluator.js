/**
 * FluentEdge C1/C2 Text Assessment Engine
 * Evaluates written submissions according to CEFR C1 Advanced
 * and C2 Proficiency assessment scales:
 * 1. Content (0-5)
 * 2. Communicative Achievement (0-5)
 * 3. Organisation (0-5)
 * 4. Language (0-5)
 */

import { CEFR_DESCRIPTORS } from '../data/topics.js';

// Advanced CEFR C1/C2 Academic Markers & Collocations
const ACADEMIC_C1_MARKERS = [
  "furthermore", "consequently", "nevertheless", "notwithstanding", "conversely",
  "inasmuch", "albeit", "predominantly", "manifestly", "unequivocally",
  "compelling", "scrutiny", "ramifications", "paradigm", "delineate",
  "substantiate", "corroborate", "imperative", "pivotal", "catalyst",
  "concomitant", "ubiquitous", "salient", "paramount", "myopic",
  "unprecedented", "inexorable", "disconcerting", "ameliorate", "tenable"
];

// Informal expressions penalized in formal C1/C2 essays
const INFORMAL_PATTERNS = [
  /\b(gonna|wanna|kinda|sorta|dunno)\b/i,
  /\b(a lot of|lots of|tons of|heaps of)\b/i,
  /\b(kids|guys|cops|stuff|things)\b/i,
  /\b(can't|don't|won't|isn't|aren't|didn't|doesn't|haven't|hasn't|hadn't)\b/i // Contractions discouraged in formal essays
];

// Complex C1/C2 Syntactic Patterns (20 Comprehensive Structures: 10 C1 Core + 10 C2 Mastery)
export const SYNTACTIC_PATTERNS = {
  negativeInversion: {
    name: "Negative / Limiting Inversion",
    level: "C1",
    description: "Seldom / Rarely / Under no circumstances / Not only... inversion",
    example: "Seldom has society faced... / Under no circumstances should...",
    formula: "[Negative / Limiting Adverbial] + [Auxiliary Verb] + [Subject] + [Main Verb]",
    explanation: "Placing a negative or restrictive adverbial (such as Seldom, Rarely, Under no circumstances, or Not only) at the start of a clause triggers subject–auxiliary inversion. In academic C1/C2 writing, this lends strong rhetorical authority and signals unmistakable command of formal emphasis.",
    examples: [
      "Seldom has technological innovation provoked such profound ethical debate.",
      "Under no circumstances should commercial expediency override public transparency.",
      "Not only did the reform fail to curb inequality, but it also deepened regional disparities."
    ],
    commonPitfalls: "Always invert the auxiliary and subject ('Seldom has society...', not 'Seldom society has...'). When no auxiliary exists in the simple present or past, insert do/does/did ('Rarely do policymakers acknowledge...').",
    detectorTriggers: "Triggers on: seldom, rarely, scarcely, hardly, under no circumstances, on no account, in no way, at no time, little did, not only + auxiliary verb.",
    regex: /\b(seldom|rarely|scarcely|hardly|under no circumstances|on no account|in no way|at no time|little did|not only)\s+(did|does|do|had|have|has|is|was|were|can|could|should|will|would)\s+[a-z]+/i,
    weight: 1.2
  },
  cleftSentence: {
    name: "Cleft / Focus Structure",
    level: "C1",
    description: "What [clause] is/was/remains... or It is/was [focus] that/who...",
    example: "What remains paramount is... / It is this shift that...",
    formula: "It is/was [Focused Element] that/who...  |  What [Subordinate Clause] is/remains [Focus]",
    explanation: "Cleft sentences divide a single message into two clauses to spotlight the crucial causal factor or central thesis. It-clefts highlight a specific agent or cause, whereas Wh-clefts ('What remains...') frame the key issue before delivering your analytical conclusion.",
    examples: [
      "What remains of paramount concern is the unchecked erosion of civic accountability.",
      "It is precisely this asymmetry of information that undermines fair market competition.",
      "What evidence consistently demonstrates is that early intervention yields lasting returns."
    ],
    commonPitfalls: "Keep the focused noun phrase and verb tight—avoid sprawling multi-clause subjects inside 'What...' before reaching 'is/remains'.",
    detectorTriggers: "Triggers on: What [clause] is / was / remains / proves ... OR It is / was [phrase] that / who / which ...",
    regex: /\b(what\s+[a-z\s]{1,50}\s+(is|was|remains|proves)|it\s+(is|was)\s+[a-z\s]{1,60}\s+(that|who|which))\b/i,
    weight: 1.0
  },
  passiveReporting: {
    name: "Passive Reporting Clause",
    level: "C1",
    description: "It is widely contended / maintained / believed / postulated that...",
    example: "It is widely contended that...",
    formula: "It is + [Adverb of Consensus] + [Past-Participle Reporting Verb] + that + [Clause]",
    explanation: "Impersonal passive reporting allows you to attribute prevalent scholarly, policy, or public consensus objectively without resorting to vague first-person generalizations like 'Many people think'.",
    examples: [
      "It is widely contended that statutory oversight must evolve alongside autonomous AI.",
      "It is frequently argued that short-term fiscal austerity impedes long-term productivity.",
      "It is generally acknowledged that preventative public health policies reduce systemic strain."
    ],
    commonPitfalls: "Vary reporting verbs (contended, maintained, postulated, asserted) rather than overusing 'It is said that'.",
    detectorTriggers: "Triggers on: It is [widely/frequently/commonly/generally/often] contended / maintained / argued / asserted / held / claimed / believed / acknowledged / postulated / purported / surmised + that.",
    regex: /\bit\s+is\s+(widely|frequently|commonly|generally|often)?\s*(contended|maintained|argued|asserted|held|claimed|believed|acknowledged|postulated|purported|surmised)\s+that\b/i,
    weight: 1.0
  },
  invertedConditional: {
    name: "Inverted / Conditional without 'If'",
    level: "C1",
    description: "Were [subject] to... / Had [subject] [participle]... / Should [subject]...",
    example: "Were governments to act... / Had authorities intervened...",
    formula: "Were + [Subject] + to [Base Verb]...  |  Had + [Subject] + [Past Participle]...  |  Should + [Subject] + [Verb]...",
    explanation: "Omitting 'if' and inverting the modal/auxiliary verb elevates conditional reasoning into formal C1/C2 academic register: 'Were + to' expresses hypothetical future/present policies, 'Had + participle' expresses unrealized past scenarios, and 'Should + verb' signals formal contingency.",
    examples: [
      "Were governments to enforce transparent auditing, public confidence would recover swiftly.",
      "Had regulators intervened a decade earlier, systemic market concentration could have been curbed.",
      "Should empirical evidence confirm these risks, immediate statutory revisions will prove unavoidable."
    ],
    commonPitfalls: "Never keep 'if' alongside inversion ('Were governments to act...', NOT 'If were governments...'). Negation places 'not' after the subject ('Were authorities not to act...'), never 'weren't'.",
    detectorTriggers: "Triggers on: Were [subject] to [verb] / Had [subject] [past participle] / Should [subject] [verb].",
    regex: /\b(were\s+[a-z\s]{2,20}\s+to\s+[a-z]+|had\s+[a-z\s]{2,20}\s+[a-z]+(ed|en|t)|should\s+[a-z\s]{2,20}\s+[a-z]+)\b/i,
    weight: 1.1
  },
  complexConcession: {
    name: "Advanced Concession / Contrast Marker",
    level: "C1",
    description: "Notwithstanding, Albeit, Inasmuch as, Be that as it may",
    example: "Notwithstanding the risks,... / Albeit costly,... / Inasmuch as...",
    formula: "Notwithstanding + [Noun Phrase], ...  |  [Adjective/Phrase], albeit + [Qualification]  |  Inasmuch as + [Clause]",
    explanation: "Sophisticated concessive markers move beyond basic 'Although' and 'However'. 'Notwithstanding' introduces counter-factors before an assertive main claim; 'albeit' embeds compact mid-sentence qualification; 'inasmuch as' specifies precise scope or causal limits.",
    examples: [
      "Notwithstanding the considerable upfront expenditure, grid modernization remains indispensable.",
      "Automated diagnostics offer unprecedented speed, albeit at the expense of contextual judgment.",
      "Inasmuch as digital access shapes civic participation, broadband equity warrants public funding."
    ],
    commonPitfalls: "Never follow 'notwithstanding' with 'of' ('Notwithstanding the cost...', NOT 'Notwithstanding of...'), and use 'albeit' before adjectives, adverbs, or prepositional phrases rather than full finite clauses.",
    detectorTriggers: "Triggers on: notwithstanding, albeit, inasmuch as, be that as it may, for all that, much as [noun/pronoun].",
    regex: /\b(notwithstanding(\s+[a-z]+)?|albeit\s+|inasmuch\s+as|be\s+that\s+as\s+it\s+may|for\s+all\s+that|much\s+as\s+[a-z]+)\b/i,
    weight: 0.9
  },
  participleClause: {
    name: "Fronted Participle / Gerund Clause",
    level: "C1",
    description: "Having considered... / Confronted with... / Bearing in mind...",
    example: "Having examined the evidence,... / Confronted with...",
    formula: "Having + [Past Participle] / Confronted with / Bearing in mind + [Object], [Matching Subject] + [Verb]",
    explanation: "Sentence-initial participle clauses compress cause, sequence, or circumstance into a tight opening modifier. They tighten prose economy while establishing clear logical continuity with the main clause subject.",
    examples: [
      "Having evaluated longitudinal employment data, economists revised their initial projections.",
      "Confronted with mounting fiscal deficits, municipalities have curtailed discretionary spending.",
      "Bearing in mind the irreversibility of biodiversity loss, precautionary rules remain paramount."
    ],
    commonPitfalls: "Avoid dangling participles: the grammatical subject immediately after the comma must be the actor who performed the participle action.",
    detectorTriggers: "Triggers at sentence start on: Having [past participle], Confronted with, Bearing in mind, Given the, Judging by.",
    regex: /(^|[.!?]\s+)(having\s+[a-z]+(ed|en|t)|confronted\s+with|bearing\s+in\s+mind|given\s+the|judging\s+by)\s+[a-z\s,]+/i,
    weight: 0.8
  },
  locativeInversion: {
    name: "Fronted Adverbial / Locative Inversion",
    level: "C1",
    description: "Central to this debate lies... / Among these factors stands...",
    example: "Central to this debate lies... / Among these variables stands...",
    formula: "[Prepositional / Adjectival Phrase] + [Intransitive Verb: lies / stands / remains / is] + [Subject]",
    explanation: "Fronting a spatial or analytical phrase ('Central to...', 'Among these...') and inverting the verb and subject allows you to anchor a new paragraph in the preceding idea while introducing the key concept at the emphatic end of the sentence.",
    examples: [
      "Central to this debate lies the tension between individual privacy and collective security.",
      "Among these structural pressures stands the rapid aging of urban workforces.",
      "Inherent in unregulated platforms is a tendency toward winner-take-all concentration."
    ],
    commonPitfalls: "Verb agreement follows the postponed subject after the verb ('Among these variables stand three challenges', singular 'lies' with singular subject).",
    detectorTriggers: "Triggers at sentence start on: Central to / Critical to / Crucial to / Inherent in / Among these|such|the [noun] / Beneath [phrase] + is|are|lie(s)|stand(s)|remain(s)|exist(s).",
    regex: /(^|[.!?]\s+)(central\s+to|critical\s+to|crucial\s+to|inherent\s+in|among\s+(these|such|the)\s+[a-z]+|beneath\s+[a-z\s]+)\s+[a-z\s]{0,30}\b(is|are|lies?|stands?|remains?|exists?)\b/i,
    weight: 1.0
  },
  anticipatoryExtraposition: {
    name: "Anticipatory 'It' Extraposition",
    level: "C1",
    description: "It remains difficult / proves counterproductive / is essential to...",
    example: "It remains exceedingly difficult to reconcile...",
    formula: "It + [Linking Verb: remains/proves/becomes/appears] + [Adjective] + (for [Agent]) + to [Infinitive]",
    explanation: "Rather than opening with an unwieldy infinitive subject ('To reconcile privacy with real-time personalization remains difficult'), anticipatory 'It' lets you front-load your evaluative stance while shifting the heavy infinitive clause smoothly rightward.",
    examples: [
      "It remains exceedingly difficult to reconcile personalized convenience with data minimization.",
      "It proves counterproductive for regulators to mandate technical standards that age within months.",
      "It becomes increasingly imperative to distinguish correlation from institutional causation."
    ],
    commonPitfalls: "Pair linking verbs accurately with adjectives ('It proves counterproductive to...', rather than clumsy adverbs alone).",
    detectorTriggers: "Triggers on: It remains / proves / becomes / appears / seems + [optional intensifier] + difficult / challenging / evident / clear / apparent / essential / counterproductive / implausible / imperative / crucial + to [verb].",
    regex: /\bit\s+(remains|proves|becomes|appears|seems)\s+(increasingly\s+|exceedingly\s+|manifestly\s+|paradoxically\s+)?(difficult|challenging|evident|clear|apparent|essential|counterproductive|implausible|imperative|crucial)\s+(for\s+[a-z\s]{2,25}\s+)?to\s+[a-z]+/i,
    weight: 0.9
  },
  nominalizedSubject: {
    name: "Nominalised Rhetorical Subject",
    level: "C1",
    description: "The relentless proliferation / systemic erosion of [noun]...",
    example: "The relentless commodification of knowledge...",
    formula: "The + [Evaluative Modifier] + [Abstract Deverbal Noun: -tion/-sion/-ment/-ance/-ity] + of + [Noun Phrase]",
    explanation: "Academic discourse packs processes and actions into dense abstract noun phrases (nominalizations) so the rest of the sentence can evaluate causes, effects, or policy implications concisely without conversational clauses.",
    examples: [
      "The relentless commodification of attention threatens reasoned civic deliberation.",
      "The systemic erosion of institutional trust cannot be reversed through slogans alone.",
      "The rapid proliferation of synthetic media complicates forensic verification."
    ],
    commonPitfalls: "Pair strong active verbs after a nominalized subject ('threatens', 'erodes', 'necessitates') so sentences remain energetic rather than bogged down in weak 'is' constructions.",
    detectorTriggers: "Triggers at sentence start on: The [unchecked/relentless/rapid/systemic/gradual/widespread/unprecedented/inexorable/growing] + [-tion/-sion/-ment/-ance/-ence/-ity/-ism noun] of [noun].",
    regex: /(^|[.!?]\s+)the\s+(unchecked|relentless|rapid|systemic|gradual|widespread|unprecedented|inexorable|growing)\s+[a-z]+(tion|sion|ment|ance|ence|ity|ism)\s+of\s+[a-z]+/i,
    weight: 0.9
  },
  academicHedging: {
    name: "Epistemic Hedging & Modality",
    level: "C1",
    description: "arguably, plausibly, tends to, might well, may serve to...",
    example: "Regulation may well mitigate... / ...arguably warrants scrutiny",
    formula: "[Subject] + arguably / plausibly / tends to / might well / may well [mitigate / exacerbate / prove...]",
    explanation: "Advanced C1/C2 argumentation avoids dogmatic absolutes ('always', 'proves 100%'). Epistemic hedging calibrates your degree of certainty precisely, showing scholarly nuance and insulating claims against trivial counterexamples.",
    examples: [
      "Unchecked automation may well exacerbate regional income disparities over the next decade.",
      "Such incentive structures arguably warrant independent external scrutiny.",
      "Short-term subsidies tend to mask underlying competitiveness deficits."
    ],
    commonPitfalls: "Avoid stacking too many hedges together ('might arguably possibly tend to...')—use one crisp modal or adverb per claim.",
    detectorTriggers: "Triggers on: arguably, plausibly, conceivably, ostensibly, tend(s) to, appear(s) to be, might well, may [well] prove/serve/exacerbate/undermine/yield/mitigate/warrant.",
    regex: /\b(arguably|plausibly|conceivably|ostensibly|tends?\s+to|appear(s)?\s+to\s+be|might\s+well|may\s+(well\s+)?(prove|serve|exacerbate|undermine|yield|mitigate|warrant))\b/i,
    weight: 0.8
  },
  mandativeSubjunctive: {
    name: "Mandative / Formulaic Subjunctive",
    level: "C2",
    description: "It is imperative / vital / crucial that [subject] be / remain...",
    example: "It is imperative that authorities remain / be...",
    formula: "It is imperative / vital / crucial / [Subject] demands that + [Target] + [Bare Infinitive: be / remain / adopt...]",
    explanation: "In formal C2 policy and philosophical prose, triggers of urgency or necessity select the bare subjunctive verb form ('that the board remain', 'that oversight be enforced') regardless of third-person singular tense—conveying authoritative normative force.",
    examples: [
      "It is imperative that the oversight commission remain independent of partisan interference.",
      "Democratic legitimacy demands that automated decisions undergo transparent human review.",
      "It is vital that educational curricula adapt before legacy skills become obsolete."
    ],
    commonPitfalls: "Do not conjugate the verb with '-s' or 'is' after 'that' ('vital that it remain', NOT 'remains'; 'imperative that safeguards be', NOT 'are').",
    detectorTriggers: "Triggers on: imperative/vital/crucial/essential/paramount/mandatory/critical/demands/insists/stipulates that [subject] + be/remain/adopt/curtail/undergo/scrutinize/implement.",
    regex: /\b(imperative|vital|crucial|essential|paramount|mandatory|critical|prerequisite|demands?|insists?|stipulates?)\s+that\s+[a-z\s]{2,25}\s+(be|remain|adopt|curtail|undergo|scrutinize|implement)\b/i,
    weight: 1.1
  },
  absoluteClause: {
    name: "Nominative Absolute Clause",
    level: "C2",
    description: "The deliberation having concluded... / All things considered...",
    example: "The deliberation having concluded,... / All factors considered,...",
    formula: "[Noun Phrase] + [Participle / Adjective] (having concluded / considered / permitting), [Independent Main Clause]",
    explanation: "Unlike a standard participle clause, a nominative absolute carries its own distinct noun subject ('The deliberation having concluded,...') independent of the main clause's subject. It condenses entire background circumstances into an incisive C2 opening frame.",
    examples: [
      "The regulatory deliberation having concluded, delegates issued a binding compliance framework.",
      "All factors considered, incremental reform carries fewer systemic hazards than abrupt deregulation.",
      "Funding permitting, longitudinal studies could track these cohorts over two decades."
    ],
    commonPitfalls: "Include an explicit noun subject inside the opening phrase ('The inquiry having ended, reporters...') so it does not turn into a dangling modifier.",
    detectorTriggers: "Triggers at sentence start on: The [noun] having [been] [verb]/concluded/exhausted/settled, All things/factors/arguments/options considered, Circumstances permitting.",
    regex: /(^|[.!?]\s+)(the\s+[a-z\s]{2,30}\s+(having\s+(been\s+)?[a-z]+|concluded|exhausted|settled)|all\s+(things|factors|arguments|options)\s+considered|circumstances\s+permitting)/i,
    weight: 1.2
  },
  mixedConditional: {
    name: "Mixed Unreal Conditional",
    level: "C2",
    description: "Had [past action]... [present result would be]...",
    example: "Had regulators acted earlier, society would not now be...",
    formula: "Had [Subject] + [Past Participle] / If [Subject] had..., [Subject] + would/could/might (not) + [be/remain/now...]",
    explanation: "Mixed conditionals connect a counterfactual past decision ('Had authorities acted a decade ago') directly to its ongoing present consequence ('institutions would not now be vulnerable'), showcasing mastery of cross-temporal grammatical reasoning.",
    examples: [
      "Had authorities acted a decade ago, contemporary democracy would not now be so vulnerable.",
      "If urban planners had invested in rail earlier, outer suburbs would remain far less car-dependent.",
      "Had those safeguards been codified at launch, user trust might well appear stronger today."
    ],
    commonPitfalls: "Avoid slipping back into 'would have been' when describing a state still true in the present—use 'would (not) be / remain / appear [now]' to show continuing present relevance.",
    detectorTriggers: "Triggers on: Had [subject] [participle] / If [subject] had [participle] ... followed in the sentence by would / could / might [not] be / remain / appear / exist / now / currently.",
    regex: /\b(had\s+[a-z\s]{2,20}\s+[a-z]+(ed|en|t)|if\s+[a-z\s]{2,20}\s+had\s+[a-z]+(ed|en|t))\b.*?\b(would|could|might)\s+(not\s+)?(be|remain|appear|exist|now|currently)\b/i,
    weight: 1.1
  },
  prepositionalRelative: {
    name: "Prepositional / Formal Relative Clause",
    level: "C2",
    description: "the ramifications of which, by virtue of which, the extent to which",
    example: "...a dilemma the ramifications of which... / the extent to which...",
    formula: "[Noun], + [Preposition / 'the [noun] of'] + which + [Clause]  |  ...whereby...",
    explanation: "Pied-piping a preposition before 'which' ('by virtue of which', 'the extent to which', 'the ramifications of which') eliminates stranded end-prepositions and links complex subordinate concepts with crisp C2 precision.",
    examples: [
      "Algorithmic scoring creates a dilemma the ramifications of which extend far beyond hiring.",
      "Auditors examine the extent to which legacy infrastructure amplifies carbon intensity.",
      "Carbon border adjustments establish a mechanism whereby domestic firms compete fairly."
    ],
    commonPitfalls: "Never use 'that' directly after a preposition ('by virtue of which', NOT 'by virtue of that'; 'in light of which', NOT 'in light of that').",
    detectorTriggers: "Triggers on: by virtue of which, in light of which, the [noun] of which, the extent to which, against which, upon which, under which, whereby.",
    regex: /\b(by\s+virtue\s+of\s+which|in\s+light\s+of\s+which|the\s+[a-z]+\s+of\s+which|the\s+extent\s+to\s+which|against\s+which|upon\s+which|under\s+which|whereby)\b/i,
    weight: 0.9
  },
  correlativeComparative: {
    name: "Correlative / Proportional Comparative",
    level: "C2",
    description: "The more..., the greater... / The higher..., the more...",
    example: "The more interconnected systems become, the greater...",
    formula: "The + [Comparative Adjective/Adverb] + [Clause 1], + the + [Comparative Adjective/Adverb] + [Clause 2]",
    explanation: "Proportional correlative clauses express direct covariation between two trends concisely and memorably—an ideal syntactic frame for summarizing systemic trade-offs or compounding dynamics.",
    examples: [
      "The more interconnected digital platforms become, the greater the systemic contagion risk.",
      "The higher barriers to entry climb, the fewer viable challengers survive in mature markets.",
      "The longer structural deficits persist, the deeper public cynicism grows."
    ],
    commonPitfalls: "Separate both balanced halves clearly with a comma, and ensure both halves open with comparative forms ('the more..., the greater...', not 'the more..., it becomes big').",
    detectorTriggers: "Triggers at sentence start on: The [more/greater/higher/less/fewer/deeper/further/-er] ..., the [more/greater/higher/less/fewer/deeper/further/-er]...",
    regex: /(^|[.!?]\s+)the\s+(more|greater|higher|less|fewer|deeper|further|[a-z]+er)\s+[a-z\s,]{3,35},\s+the\s+(more|greater|higher|less|fewer|deeper|further|[a-z]+er)\b/i,
    weight: 1.0
  },
  invertedConcession: {
    name: "Inverted Concession with Though / As",
    level: "C2",
    description: "Arduous though it may be... / Compelling as it seems...",
    example: "Arduous though it may be,... / Compelling as it seems,...",
    formula: "[Fronted Adjective / Adverb] + though / as + [Subject] + [may / might / seems / is], [Main Clause]",
    explanation: "Fronting a predicative adjective before 'though' or 'as' ('Arduous though it may be', 'Compelling as the premise seems') is a hallmark C2 stylistic move that concedes a counter-quality briskly before pivoting to your main claim.",
    examples: [
      "Arduous though statutory reform may be, delaying action carries far steeper costs.",
      "Compelling as short-term efficiency appears, resilient supply chains demand deliberate slack.",
      "Ubiquitous though smartphones are, classroom bans can still restore sustained focus."
    ],
    commonPitfalls: "Keep a comma cleanly at the end of the inverted concession clause, and never insert 'although' in place of 'though' ('Arduous although...' is ungrammatical).",
    detectorTriggers: "Triggers on: [adjective/adverb] + though/as + [it/they/this/he/she/one] + may/might/is/are/was/were/seems/appears [be],",
    regex: /\b([a-z]+)\s+(though|as)\s+(it|they|this|he|she|one)\s+(may|might|is|are|was|were|seems?|appears?)(\s+be)?\s*,/i,
    weight: 1.0
  },
  soSuchInversion: {
    name: "Fronted 'So / Such' Inversion",
    level: "C2",
    description: "So pervasive has [X] become that... / Such is the scale that...",
    example: "So pervasive has automation become that... / Such is the risk that...",
    formula: "So + [Adjective] + [Auxiliary] + [Subject] + [Verb] + that...  |  Such + [be] + [Noun Phrase] + that...",
    explanation: "Fronting 'So + adjective' or 'Such + be' triggers crisp verb inversion to underscore extraordinary degree or scale, building strong momentum into a 'that'-result clause.",
    examples: [
      "So pervasive has algorithmic curation become that collective cultural norms are rapidly shifting.",
      "Such is the complexity of sovereign debt restructuring that bilateral talks routinely stall.",
      "So acute did housing shortages grow that municipal zoning laws required emergency overhaul."
    ],
    commonPitfalls: "Remember auxiliary inversion after 'So + adjective' ('So pervasive HAS curation become...', NOT 'So pervasive curation has become...'). Use 'Such' before noun phrases and 'So' before adjectives/adverbs.",
    detectorTriggers: "Triggers at sentence start on: So [adj] + has/have/had/is/was/were/are/did/does ... that  OR  Such + is/was/are/were/has been ... that.",
    regex: /(^|[.!?]\s+)(so\s+[a-z]+\s+(has|have|had|is|was|were|are|did|does)\s+[a-z\s]{2,35}\s+that|such\s+(is|was|are|were|has\s+been)\s+[a-z\s]{2,45}\s+that)\b/i,
    weight: 1.1
  },
  negativePurposeLest: {
    name: "Negative Purpose ('Lest' + Subjunctive)",
    level: "C2",
    description: "...lest public trust erode / ...lest oversight weaken...",
    example: "...lest civic trust erode further / ...lest disparities widen",
    formula: "[Main Action / Recommendation] + , lest + [Subject] + (should) + [Bare Subjunctive Verb]",
    explanation: "'Lest' means 'for fear that / in order to prevent that' and selects the bare subjunctive verb (or formal 'should + verb'). In C2 essays, it replaces wordier negative purpose clauses ('in order that ... does not') with classic precision.",
    examples: [
      "Lawmakers must enact enforceable guardrails now lest civic trust erode beyond repair.",
      "Universities must preserve open inquiry, lest ideological conformity stifle original scholarship.",
      "Central banks tighten policy preemptively lest inflation expectations become unanchored."
    ],
    commonPitfalls: "Never add a second negative inside a 'lest' clause ('lest trust erode', NOT 'lest trust does not erode'), because 'lest' already carries the negative meaning.",
    detectorTriggers: "Triggers on: lest + [subject] + [optional should] + [verb].",
    regex: /\blest\s+[a-z\s]{2,25}\s+(should\s+)?[a-z]+\b/i,
    weight: 1.1
  },
  onlyAfterInversion: {
    name: "Fronted 'Only By / After' Inversion",
    level: "C2",
    description: "Only by reforming... can society... / Only after... did...",
    example: "Only by enforcing transparent audits can society...",
    formula: "Only by / after / when / through + [Condition Clause/Phrase] + [Auxiliary Verb] + [Subject] + [Main Verb]",
    explanation: "When 'Only by / after / when / through' opens a sentence, subject–auxiliary inversion is delayed until the start of the MAIN clause right after the qualifying condition—a signature structural hallmark of C2 mastery.",
    examples: [
      "Only by enforcing independent audits can societies safeguard democratic oversight.",
      "Only after sustained public backlash did platform executives disclose those ranking metrics.",
      "Only through coordinated cross-border standards will tax evasion be meaningfully curtailed."
    ],
    commonPitfalls: "Do NOT invert inside the 'only after...' subordinate clause itself; invert the main clause verb and subject immediately following it ('Only after X happened DID Y change', NOT '...did X happen, Y changed').",
    detectorTriggers: "Triggers at sentence start on: Only by / after / when / through / if / once ... + can/could/will/would/did/does/do/has/have/had/is/are/may + [subject].",
    regex: /(^|[.!?]\s+)only\s+(by|after|when|through|if|once)\s+[^.!?]{4,60}\b(can|could|will|would|did|does|do|has|have|had|is|are|may)\s+[a-z]+/i,
    weight: 1.1
  },
  emphaticDoubleNegation: {
    name: "Emphatic Litotes / Balanced Negation",
    level: "C2",
    description: "far from being..., not without precedent, neither trivial nor...",
    example: "far from being neutral... / neither trivial nor easily resolved",
    formula: "far from (being) [Adjective/Noun]  |  not without [Noun]  |  neither [Adj/Noun] nor [Adj/Noun]",
    explanation: "Balanced negation and litotes allow C2 writers to dismantle oversimplified claims subtly—replacing blunt assertions with poised, authoritative qualification ('far from being neutral', 'not altogether without merit').",
    examples: [
      "Such regulatory trade-offs are neither trivial nor easily resolved through market self-policing.",
      "Historical evidence confirms that such technological shocks are not altogether without precedent.",
      "Algorithmic curation is far from neutral when engagement drives commercial valuation."
    ],
    commonPitfalls: "Keep grammatical categories strictly parallel after 'neither' and 'nor' (adjective + adjective, or verb phrase + verb phrase).",
    detectorTriggers: "Triggers on: far from [being] [word], not [altogether/entirely] without [word], neither [word] nor [easily/merely] [word].",
    regex: /\b(far\s+from\s+(being\s+)?[a-z]+|not\s+(altogether\s+|entirely\s+)?without\s+[a-z]+|neither\s+[a-z]+\s+nor\s+(easily\s+|merely\s+)?[a-z]+)\b/i,
    weight: 1.0
  }
};

/**
 * Check if a target word or any of its stems/variants exists in the text
 */
export function checkTargetWordUsage(wordObj, text) {
  const normalizedText = text.toLowerCase();
  const rawWord = wordObj.headword || wordObj.word || "";
  const stems = wordObj.stems && wordObj.stems.length > 0 ? wordObj.stems : [rawWord];
  
  for (const stem of stems) {
    if (!stem) continue;
    const regex = new RegExp(`\\b${escapeRegExp(stem.toLowerCase())}\\b`, 'i');
    const match = normalizedText.match(regex);
    if (match) {
      return {
        used: true,
        matchedStem: stem,
        index: match.index
      };
    }
  }
  
  return { used: false, matchedStem: null, index: -1 };
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Real-time quick metrics for the editor
 */
export function analyzeQuickMetrics(text, targetVocabulary = [], targetLevel = 'C1') {
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = words.length;
  
  // Paragraphs
  const paragraphs = text
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(p => p.length > 0);

  // Target vocabulary status
  const vocabStatus = targetVocabulary.map(v => {
    const res = checkTargetWordUsage(v, text);
    const word = v.headword || v.word;
    return {
      word: word,
      headword: word,
      pos: v.pos || '',
      cefr: v.cefr || '',
      used: res.used,
      matchedStem: res.matchedStem,
      collocation: v.collocation || '',
      ipa: v.ipa || ''
    };
  });

  const targetWordsUsed = vocabStatus.filter(v => v.used).length;
  const targetWordsTotal = targetVocabulary.length;

  // Grammar detection + full checklist status
  const detectedGrammar = [];
  const syntaxChecklist = [];
  for (const [key, struct] of Object.entries(SYNTACTIC_PATTERNS)) {
    const matched = struct.regex.test(text);
    const entry = {
      id: key,
      name: struct.name,
      level: struct.level || 'C1',
      description: struct.description,
      example: struct.example || struct.description,
      matched
    };
    syntaxChecklist.push(entry);
    if (matched) {
      detectedGrammar.push(entry);
    }
  }

  // Informal checks
  const informalFindings = [];
  INFORMAL_PATTERNS.forEach(pattern => {
    const match = text.match(pattern);
    if (match) {
      informalFindings.push(match[0]);
    }
  });

  const isC2 = targetLevel === 'C2';
  const targetMin = isC2 ? 280 : 220;
  const targetMax = isC2 ? 320 : 260;
  const leniency = 5;
  const allowedMinWords = targetMin - leniency; // 215 for C1, 275 for C2
  const allowedMaxWords = targetMax + leniency; // 265 for C1, 325 for C2
  const minParagraphs = isC2 ? 4 : 3;
  const maxParagraphs = isC2 ? 5 : 4;
  const minRequiredStructures = isC2 ? 6 : 4;
  const structuresMet = detectedGrammar.length >= minRequiredStructures;
  const wordsMet = wordCount >= allowedMinWords && wordCount <= allowedMaxWords;
  const paragraphsMet = paragraphs.length >= minParagraphs && paragraphs.length <= maxParagraphs;

  return {
    wordCount,
    paragraphCount: paragraphs.length,
    targetWordsUsed,
    targetWordsTotal,
    vocabStatus,
    detectedGrammar,
    syntaxChecklist,
    informalFindings,
    targetLevel,
    targetMin,
    targetMax,
    allowedMinWords,
    allowedMaxWords,
    minParagraphs,
    maxParagraphs,
    wordsMet,
    paragraphsMet,
    minRequiredStructures,
    structuresMet
  };
}

/**
 * Full FluentEdge C1/C2 Assessment Algorithm
 */
export function evaluateEssay(text, currentTopic, targetLevel = 'C1', activeVocabulary = null) {
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = words.length;
  const isC2 = targetLevel === 'C2';

  const paragraphs = text
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(p => p.length > 0);

  const sentences = text
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  // 1. Target Vocabulary Analysis
  const targetVocabulary = (activeVocabulary && activeVocabulary.length > 0)
    ? activeVocabulary
    : ((currentTopic && currentTopic.targetVocabulary) || []);
  const targetUsageResults = targetVocabulary.map(v => {
    const usage = checkTargetWordUsage(v, text);
    return {
      ...v,
      used: usage.used,
      matchedStem: usage.matchedStem
    };
  });
  const usedTargetCount = targetUsageResults.filter(v => v.used).length;
  const targetCoveragePct = targetVocabulary.length > 0 ? (usedTargetCount / targetVocabulary.length) * 100 : 100;

  // 2. Lexical Sophistication & Academic Marker Density
  let academicMarkerCount = 0;
  const lowerText = text.toLowerCase();
  ACADEMIC_C1_MARKERS.forEach(marker => {
    const regex = new RegExp(`\\b${marker}\\b`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) academicMarkerCount += matches.length;
  });

  // Type-Token Ratio (Lexical Diversity)
  const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z]/g, ''))).size;
  const typeTokenRatio = wordCount > 0 ? (uniqueWords / wordCount) : 0;

  // Average Sentence Length (C1/C2 target: 18 - 28 words per sentence)
  const avgSentenceLength = sentences.length > 0 ? (wordCount / sentences.length) : 0;

  // 3. Syntactic Structure Detection
  const identifiedStructures = [];
  let syntacticScoreBoost = 0;
  for (const [key, struct] of Object.entries(SYNTACTIC_PATTERNS)) {
    const match = text.match(struct.regex);
    if (match) {
      identifiedStructures.push({
        id: key,
        name: struct.name,
        snippet: match[0],
        description: struct.description
      });
      syntacticScoreBoost += struct.weight;
    }
  }

  // 4. Informalisms and Contractions Check
  const informalMatches = [];
  INFORMAL_PATTERNS.forEach(pat => {
    const found = text.match(new RegExp(pat.source, 'gi'));
    if (found) {
      informalMatches.push(...found);
    }
  });

  // ==========================================
  // SCORING ACCORDING TO CEFR SCALES (0-5)
  // ==========================================

  // Scale 1: CONTENT
  let contentScore = 5.0;
  const feedbackContent = [];

  const allowedMinWords = isC2 ? 275 : 215;
  const allowedMaxWords = isC2 ? 325 : 265;
  const minParagraphs = isC2 ? 4 : 3;
  const maxParagraphs = isC2 ? 5 : 4;

  const wordsGateMet = wordCount >= allowedMinWords && wordCount <= allowedMaxWords;
  const paragraphsGateMet = paragraphs.length >= minParagraphs && paragraphs.length <= maxParagraphs;

  if (isC2) {
    // C2 Target: 280-320 words (±5 leniency: 275-325 words)
    if (wordCount < allowedMinWords) {
      const penalty = wordCount < 240 ? 2.5 : 1.5;
      contentScore -= penalty;
      feedbackContent.push(`Essay length (${wordCount} words) is below the obligatory C2 range of 275–325 words (280–320 ± 5 leniency). C2 discourse demands thorough multi-angle elaboration.`);
    } else if (wordCount > allowedMaxWords) {
      contentScore -= 1.5;
      feedbackContent.push(`Essay length (${wordCount} words) exceeds the obligatory C2 maximum of 325 words (280–320 ± 5 leniency). Advanced academic writing strictly penalizes circumlocution and lack of concision.`);
    } else {
      feedbackContent.push(`Optimal word length (${wordCount} words) adhering strictly to obligatory C2 standards (275–325 words).`);
    }

    if (paragraphs.length < minParagraphs) {
      contentScore -= 1.2;
      feedbackContent.push(`Essay contains only ${paragraphs.length} paragraph(s). C2 Proficiency obligatorily requires at least 4 paragraphs (discursive architecture: Introduction, 2 Opposing/Analytical Arguments, and Synthesis).`);
    } else if (paragraphs.length > maxParagraphs) {
      contentScore -= 1.0;
      feedbackContent.push(`Essay contains ${paragraphs.length} paragraphs, exceeding the C2 maximum of 5 paragraphs. Consolidate your arguments into 4–5 paragraphs.`);
    } else {
      feedbackContent.push(`Flawless essay architecture with ${paragraphs.length} balanced paragraphs adhering to C2 requirements (4–5 paragraphs).`);
    }
  } else {
    // C1 Target: 220-260 words (±5 leniency: 215-265 words)
    if (wordCount < allowedMinWords) {
      const penalty = wordCount < 180 ? 2.5 : 1.5;
      contentScore -= penalty;
      feedbackContent.push(`Essay length (${wordCount} words) is below the obligatory C1 range of 215–265 words (220–260 ± 5 leniency). Insufficient development of analytical arguments.`);
    } else if (wordCount > allowedMaxWords) {
      contentScore -= 1.5;
      feedbackContent.push(`Essay length (${wordCount} words) exceeds the obligatory C1 maximum of 265 words (220–260 ± 5 leniency). Advanced writing demands concise synthesis.`);
    } else {
      feedbackContent.push(`Optimal word length (${wordCount} words) adhering strictly to obligatory C1 standards (215–265 words).`);
    }

    if (paragraphs.length < minParagraphs) {
      contentScore -= 1.2;
      feedbackContent.push(`Essay contains only ${paragraphs.length} paragraph(s). C1 Advanced obligatorily requires at least 3 paragraphs (clear separation into Introduction, Body Arguments, and Conclusion).`);
    } else if (paragraphs.length > maxParagraphs) {
      contentScore -= 1.0;
      feedbackContent.push(`Essay contains ${paragraphs.length} paragraphs, exceeding the C1 maximum of 4 paragraphs. Consolidate your discourse into 3–4 cohesive paragraphs.`);
    } else {
      feedbackContent.push(`Strong essay architecture with ${paragraphs.length} structured paragraphs adhering to C1 requirements (3–4 paragraphs).`);
    }
  }
  contentScore = Math.max(1, Math.min(5, contentScore));

  // Scale 2: COMMUNICATIVE ACHIEVEMENT (Academic tone, register, objective stance)
  let commScore = 4.0;
  const feedbackComm = [];
  if (informalMatches.length > 0) {
    const penalty = Math.min(2.5, informalMatches.length * (isC2 ? 0.7 : 0.5));
    commScore -= penalty;
    feedbackComm.push(`Detected informal colloquialisms or contractions: "${informalMatches.slice(0, 4).join(', ')}". In formal ${isC2 ? 'C2 Proficiency' : 'C1 Advanced'} essays, eliminate contractions ("don't", "can't") and sustain an objective scholarly register.`);
  } else {
    commScore += 0.5;
    feedbackComm.push("Flawless formal academic register maintained with no conversational contractions or colloquialisms.");
  }

  if (identifiedStructures.some(s => s.id === 'passiveReporting' || s.id === 'cleftSentence')) {
    commScore += 0.5;
    feedbackComm.push("Masterful use of objective hedging and cleft framing typical of Band 5 essays.");
  }
  commScore = Math.max(1, Math.min(5, commScore));

  // Scale 3: ORGANISATION (Linking devices, cohesion, discourse markers)
  let orgScore = 3.5;
  const feedbackOrg = [];
  if (paragraphs.length >= 4) orgScore += 0.5;
  
  const minMarkers = isC2 ? 5 : 4;
  if (academicMarkerCount >= minMarkers) {
    orgScore += 0.8;
    feedbackOrg.push(`Exceptional deployment of cohesive devices (${academicMarkerCount} advanced discourse markers detected).`);
  } else if (academicMarkerCount >= 2) {
    orgScore += 0.3;
    feedbackOrg.push(`Adequate transitional markers (${academicMarkerCount} detected), but ${isC2 ? 'C2 Proficiency' : 'C1'} requires more nuanced logical connectors (e.g., 'notwithstanding', 'inasmuch as', 'concomitantly').`);
  } else {
    orgScore -= 0.8;
    feedbackOrg.push("Discourse cohesion is underdeveloped. Integrate formal academic cohesive markers to link paragraphs smoothly.");
  }
  orgScore = Math.max(1, Math.min(5, orgScore));

  // Scale 4: LANGUAGE (Lexical range, target vocabulary, complex syntax)
  let langScore = 2.5;
  const feedbackLang = [];

  // Target vocabulary weight (calibrated for 9-word challenge: 3 verbs, 2 nouns, 2 adj, 2 adv)
  const targetRequired = isC2 ? 6 : 4;

  if (targetVocabulary.length === 0) {
    langScore += 0.8;
  } else if (usedTargetCount >= targetRequired) {
    langScore += 1.5;
    feedbackLang.push(`Outstanding command of required ${targetLevel} target vocabulary (${usedTargetCount}/${targetVocabulary.length} words seamlessly integrated).`);
  } else if (usedTargetCount >= (isC2 ? 4 : 2)) {
    langScore += 0.8;
    feedbackLang.push(`Good integration of target vocabulary (${usedTargetCount}/${targetVocabulary.length} words used), but ${isC2 ? 'C2 mode demands at least 6 items' : 'aim for at least 4 to secure top band'}.`);
  } else {
    langScore -= 0.5;
    feedbackLang.push(`Target vocabulary underutilized: only ${usedTargetCount}/${targetVocabulary.length} required words incorporated. ${targetLevel} demands high lexical precision.`);
  }

  // Syntactic complexity
  const minRequiredStructs = isC2 ? 6 : 4;
  const structsGateMetC2 = identifiedStructures.length >= 6;
  const structsGateMetC1 = identifiedStructures.length >= 4;
  const structsGateMet = isC2 ? structsGateMetC2 : structsGateMetC1;

  if (identifiedStructures.length >= minRequiredStructs) {
    langScore += 1.0;
    feedbackLang.push(`High grammatical ambition demonstrated: successfully incorporated ${identifiedStructures.length} advanced syntactic structures (${identifiedStructures.map(s => s.name).join(', ')}). Fulfills ${targetLevel} requirement (minimum ${minRequiredStructs} required).`);
  } else if (identifiedStructures.length >= 2) {
    langScore += 0.4;
    feedbackLang.push(`Adequate syntactic variety (${identifiedStructures.length}/${minRequiredStructs} structures used: ${identifiedStructures.map(s => s.name).join(', ')}). ${targetLevel} standard requires at least ${minRequiredStructs} distinct complex structures.`);
  } else {
    langScore -= 0.6;
    feedbackLang.push(`Syntax relies on basic structures (${identifiedStructures.length}/${minRequiredStructs} detected). ${targetLevel} requires at least ${minRequiredStructs} complex patterns (inversions, clefts, or participle clauses).`);
  }

  // Lexical diversity
  if (typeTokenRatio > 0.55 && wordCount > 150) {
    langScore += 0.3;
  }
  langScore = Math.max(1, Math.min(5, langScore));

  // Total CEFR Score out of 20 (standard 4 scales * 5)
  const rawTotal = contentScore + commScore + orgScore + langScore; // max 20
  const normalizedPercentage = Math.round((rawTotal / 20) * 100);

  // CEFR Determination
  let cefrResult;
  let meetsC1 = false;
  let meetsC2 = false;

  const targetThresholdMetC2 = targetVocabulary.length > 0
    ? (usedTargetCount >= Math.min(5, Math.ceil(targetVocabulary.length * 0.5)))
    : true;
  const targetThresholdMetC1 = targetVocabulary.length > 0
    ? (usedTargetCount >= Math.min(4, Math.ceil(targetVocabulary.length * 0.4)))
    : true;

  if (normalizedPercentage >= CEFR_DESCRIPTORS.C2.minScore && targetThresholdMetC2 && structsGateMetC2) {
    cefrResult = CEFR_DESCRIPTORS.C2;
    meetsC1 = true;
    meetsC2 = true;
  } else if (normalizedPercentage >= CEFR_DESCRIPTORS.C1.minScore && targetThresholdMetC1 && structsGateMetC1) {
    cefrResult = CEFR_DESCRIPTORS.C1;
    meetsC1 = true;
    meetsC2 = false;
  } else if (normalizedPercentage >= CEFR_DESCRIPTORS.B2.minScore) {
    cefrResult = CEFR_DESCRIPTORS.B2;
    meetsC1 = false;
    meetsC2 = false;
  } else {
    cefrResult = CEFR_DESCRIPTORS.B1;
    meetsC1 = false;
    meetsC2 = false;
  }

  // Determine gatekeeper success based on active targetLevel
  const targetGateMet = targetVocabulary.length > 0
    ? (usedTargetCount >= Math.min(6, Math.ceil(targetVocabulary.length * 0.6)))
    : true;

  const meetsThreshold = isC2
    ? (meetsC2 && normalizedPercentage >= 85 && targetGateMet && structsGateMetC2 && wordsGateMet && paragraphsGateMet)
    : (meetsC1 && normalizedPercentage >= 75 && structsGateMetC1 && wordsGateMet && paragraphsGateMet);

  return {
    rawTotal: Number(rawTotal.toFixed(1)),
    percentage: normalizedPercentage,
    cefr: cefrResult,
    targetLevel,
    meetsThreshold,
    meetsC1,
    meetsC2,
    scales: {
      content: { score: Number(contentScore.toFixed(1)), max: 5, feedback: feedbackContent },
      communicative: { score: Number(commScore.toFixed(1)), max: 5, feedback: feedbackComm },
      organisation: { score: Number(orgScore.toFixed(1)), max: 5, feedback: feedbackOrg },
      language: { score: Number(langScore.toFixed(1)), max: 5, feedback: feedbackLang }
    },
    metrics: {
      wordCount,
      paragraphsCount: paragraphs.length,
      sentencesCount: sentences.length,
      avgSentenceLength: Math.round(avgSentenceLength),
      typeTokenRatio: Math.round(typeTokenRatio * 100),
      usedTargetCount,
      totalTargetCount: targetVocabulary.length,
      targetUsageResults,
      identifiedStructures,
      informalMatches,
      wordsGateMet,
      paragraphsGateMet,
      allowedMinWords,
      allowedMaxWords,
      minParagraphs,
      maxParagraphs
    }
  };
}

/**
 * Generates an optimized prompt for external LLMs (ChatGPT, Claude, Gemini, etc.)
 * to craft an authentic essay strictly conforming to FluentEdge's CEFR C1/C2 standards,
 * obligatory tree topic adherence (Root Subject + 2 Sub-Themes), all 10 compulsory target lexis,
 * and minimum syntactic radar complexity.
 */
export function generateAiEssayPrompt(topic, targetVocabulary = [], targetLevel = 'C1') {
  const isC2 = targetLevel === 'C2';
  const levelStandard = isC2 ? 'CEFR C2 Proficiency (Mastery)' : 'CEFR C1 Advanced';
  const minWords = isC2 ? 280 : 220;
  const maxWords = isC2 ? 320 : 260;
  const minStructures = isC2 ? 6 : 4;
  const topicTitle = topic ? topic.title : 'Contemporary Issues & Ethics';
  const topicCategory = topic ? topic.category : 'General Academic';
  const topicType = topic ? topic.type : (isC2 ? 'C2 Proficiency Discursive Essay' : 'C1/C2 Academic Essay');
  const topicDirective = (topic && topic.directive)
    ? topic.directive
    : 'Write an academic essay examining the implications of this subject for contemporary society.';

  const rootSubjectName = topic?.mainSubject?.name || 'Academic Core';
  const subTheme1Name = topic?.subTheme1?.name || 'Theme 1';
  const subTheme2Name = topic?.subTheme2?.name || 'Theme 2';
  const subTheme1Lens = topic?.subTheme1?.lens ? ` (Analytical Lens: "${topic.subTheme1.lens}")` : '';
  const subTheme2Lens = topic?.subTheme2?.lens ? ` (Analytical Lens: "${topic.subTheme2.lens}")` : '';
  const tensionInfo = topic?.tension
    ? `\n- Core Dialectical Tension: "${topic.tension.name}" (${topic.tension.pole1} vs ${topic.tension.pole2})`
    : '';
  const scopeInfo = topic?.scope?.label
    ? `\n- Societal Scope: ${topic.scope.label}${topic.scope.framing ? ` (${topic.scope.framing})` : ''}`
    : '';
  const stakeholdersInfo = (topic?.stakeholders && topic.stakeholders.length > 0)
    ? `\n- Key Stakeholders to Address: ${topic.stakeholders.map(s => s.name).join(', ')}`
    : '';
  const complexityInfo = topic?.complexityLabel
    ? `\n- Complexity Tier: ${topic.complexityLabel}`
    : '';

  // Specific domain and theme keywords to guarantee topic adherence
  const subjectKws = (topic?.mainSubject?.keywords && topic.mainSubject.keywords.length > 0)
    ? `\n    * Domain concepts to weave in: ${topic.mainSubject.keywords.slice(0, 8).join(', ')}`
    : '';
  const theme1Kws = (topic?.subTheme1?.keywords && topic.subTheme1.keywords.length > 0)
    ? `\n    * Sub-theme 1 concepts: ${topic.subTheme1.keywords.slice(0, 6).join(', ')}`
    : '';
  const theme2Kws = (topic?.subTheme2?.keywords && topic.subTheme2.keywords.length > 0)
    ? `\n    * Sub-theme 2 concepts: ${topic.subTheme2.keywords.slice(0, 6).join(', ')}`
    : '';

  const vocabItems = targetVocabulary.map((v, i) => {
    const word = v.headword || v.word || '';
    const pos = v.pos ? `[${v.pos}]` : '';
    const def = v.definition ? ` — ${v.definition}` : '';
    const colloc = v.collocation ? ` (recommended collocation: "${v.collocation}")` : '';
    return `${i + 1}. ${word} ${pos}${def}${colloc}`;
  }).join('\n');

  return `Write an academic essay at the ${levelStandard} standard in response to the following topic:

ESSAY TOPIC & TREE ARCHITECTURE:
- Title: "${topicTitle}"
- Category: ${topicCategory}${complexityInfo}
- Genre: ${topicType}
- Prompt Directive: "${topicDirective}"
- Root Subject: ${rootSubjectName}
- Sub-Theme 1: ${subTheme1Name}${subTheme1Lens}
- Sub-Theme 2: ${subTheme2Name}${subTheme2Lens}${tensionInfo}${scopeInfo}${stakeholdersInfo}

MANDATORY ASSESSMENT CRITERIA & CONSTRAINTS:

1. OBLIGATORY TOPIC ADHERENCE & THEMATIC FOCUS (CRITICAL GATEKEEPER):
   - The essay MUST directly and substantially focus upon the Root Subject (${rootSubjectName}) and synthesize BOTH Sub-Themes (${subTheme1Name} & ${subTheme2Name}) to answer the Prompt Directive.
   - Address the dialectical tension${topic?.tension ? ` (${topic.tension.pole1} vs ${topic.tension.pole2})` : ''} within the defined scope.
   - To satisfy the automated topic adherence validator, ensure your essay actively incorporates:
     • Root Subject (${rootSubjectName}): at least 2 distinct domain terms/concepts${subjectKws}
     • Sub-Theme 1 (${subTheme1Name}): thematic engagement${theme1Kws}
     • Sub-Theme 2 (${subTheme2Name}): thematic engagement${theme2Kws}

2. STRICT LENGTH TARGET:
   - The essay MUST be strictly between ${minWords} and ${maxWords} words (strictly enforced with ±5 words leniency: ${isC2 ? '275 to 325' : '215 to 265'} words allowed; essays outside this range are rejected).
   - Do not write fewer than ${isC2 ? 275 : 215} words (fails minimum CEFR threshold), and do not exceed ${isC2 ? 325 : 265} words (penalized for verbosity/circumlocution). Count every word precisely.

3. COMPULSORY TARGET LEXIS (10/10 REQUIRED — NO OMISSIONS):
   Incorporate ALL 10 of the following target vocabulary words into the essay. Each word must be naturally integrated into the academic argument in its exact base form or an authentic grammatical inflection (e.g., conjugated verb forms, plural nouns, comparative adjectives):
${vocabItems}

4. SOPHISTICATED SYNTACTIC STRUCTURES (MINIMUM ${minStructures} REQUIRED):
   Include at least ${minStructures} distinct C1/C2 grammatical structures from the 20 structures tracked by the radar below to satisfy the obligatory ${targetLevel} syntactic complexity requirement:
${Object.values(SYNTACTIC_PATTERNS).map(s => `   - ${s.name} [${s.level}] (e.g. "${s.example}")`).join('\n')}

5. FORMAL ACADEMIC REGISTER (SCALE 2):
   - Maintain a formal, analytical academic register throughout.
   - ABSOLUTELY NO informal contractions (write "do not", "cannot", "will not", "it is" — avoid "don't", "can't", "won't", "it's", "doesn't").
   - ABSOLUTELY NO colloquialisms or vague informal phrases (avoid "a lot of", "kids", "things", "stuff", "guys").
   - Employ sophisticated cohesive transition linkers (e.g. "furthermore", "consequently", "nevertheless", "conversely", "predominantly", "inasmuch as").

6. DISCURSIVE PARAGRAPH ARCHITECTURE:
   ${isC2
     ? `Structure strictly into 4 to 5 distinct, cohesive paragraphs adhering to C2 discursive standards (minimum 4, maximum 5 paragraphs — 1 paragraph more demanding than C1):
   - Paragraph 1: Nuanced introduction contextualizing the prompt's problematized premise with an analytical thesis.
   - Paragraph 2: Comprehensive critical evaluation of the primary argument, systemic mechanisms, and stakeholder interests.
   - Paragraph 3: Counter-perspective or complicating dimension addressing the core tension.
   - Paragraph 4: Decisive evaluative synthesis resolving the dilemma with forward-looking closure.
   - Optional Paragraph 5 (if 5 paragraphs): Extended synthesis or separate stakeholder implication analysis.`
     : `Structure strictly into 3 to 4 well-balanced paragraphs adhering to C1 academic essay standards (minimum 3, maximum 4 paragraphs):
   - Paragraph 1: Introduction establishing topic context, scope, and clear thesis stance.
   - Paragraph 2: Analytical development of the primary sub-theme with concrete justification.
   - Paragraph 3: Examination of the secondary sub-theme and opposing perspective/tension.
   - Paragraph 4 (or integrated into Para 3): Concluding synthesis reinforcing the thesis position.`}

OUTPUT INSTRUCTION:
Output ONLY the raw essay text. Do not include a title, heading, introduction, word count notes, commentary, or markdown quotes. Begin immediately with the first sentence of the essay.`;
}

