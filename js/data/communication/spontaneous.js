/**
 * FluentEdge Communication Lab — Spontaneous Communication Scenario Bank
 * 20 Scenarios (10 C1 Advanced + 10 C2 Proficiency)
 * Category: 'spontaneous-communication'
 * Note: Follow-up turns remain hidden until the learner submits the prior turn.
 */

export const COMM_SPONTANEOUS = [
  // ── C1 ADVANCED (10 Scenarios) ───────────────────────────────────────────
  {
    id: 'spontaneous_c1_001',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'workplace',
    subCategory: 'Challenging Objections',
    hideFollowUps: true,
    title: 'AI Productivity vs Critical-Thinking Erosion',
    role: 'Innovation Panel Speaker',
    context: 'You have just argued in a town-hall Q&A that generative AI boosts workplace productivity across knowledge teams.',
    prompt: 'State briefly why AI elevates day-to-day workplace productivity, then prepare to handle live audience follow-ups.',
    objectives: [
      'Respond coherently without advance script',
      'Directly confront unexpected objections',
      'Provide balanced qualification under time pressure',
      'Maintain logical progression across sudden shifts'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Unexpected Objection',
        prompt: 'An audience member challenges you immediately: "But doesn’t AI also create cognitive dependency and erode employees’ critical-thinking abilities over time?"'
      },
      {
        id: 't2',
        type: 'pivot',
        label: 'Sudden Direction Shift',
        prompt: 'Before you finish, the moderator pivots: "And if junior staff never struggle through manual drafting, who will have the judgment to audit AI outputs ten years from now?"'
      }
    ],
    followUps: [
      'An audience member challenges you immediately: "But doesn’t AI also create cognitive dependency and erode employees’ critical-thinking abilities over time?"',
      'Before you finish, the moderator pivots: "And if junior staff never struggle through manual drafting, who will have the judgment to audit AI outputs ten years from now?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['productivity', 'dependency', 'critical thinking', 'judgment', 'training'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['dependency', 'discernment', 'complacency', 'oversight']
  },
  {
    id: 'spontaneous_c1_002',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'management',
    subCategory: 'Incomplete Information',
    hideFollowUps: true,
    title: 'Making an Interim Decision With Incomplete Data',
    role: 'Operations Duty Lead',
    context: 'Customer support reports a sudden spike in checkout failures, but analytics dashboards are delayed by 40 minutes and engineering hasn’t isolated the cause yet.',
    prompt: 'A director asks you on a live call whether to roll back yesterday’s release immediately or wait for clearer telemetry. Give your initial recommendation.',
    objectives: [
      'State assumptions explicitly when facts are missing',
      'Balance cost of inaction against cost of rollback',
      'Adapt swiftly when partial new info arrives',
      'Communicate decisive next steps calmly'
    ],
    turns: [
      {
        id: 't1',
        type: 'clarification',
        label: 'New Partial Update',
        prompt: 'Mid-call update: "Support just clarified that failures only affect mobile Safari users in Europe, not desktop checkouts. Does that change your call?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Accountability Follow-Up',
        prompt: 'The director asks: "What exact message should customer support send affected European users in the next ten minutes?"'
      }
    ],
    followUps: [
      'Mid-call update: "Support just clarified that failures only affect mobile Safari users in Europe, not desktop checkouts. Does that change your call?"',
      'The director asks: "What exact message should customer support send affected European users in the next ten minutes?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['incomplete', 'rollback', 'risk', 'impact', 'telemetry', 'communicate'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['provisional', 'isolate', 'containment', 'transparent']
  },
  {
    id: 'spontaneous_c1_003',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'public-speaking',
    subCategory: 'Ambiguous Questions',
    hideFollowUps: true,
    title: 'Handling an Ambiguous, Loaded Question',
    role: 'Conference Guest Speaker',
    context: 'After your talk on urban sustainability, an attendee asks a vague, emotionally charged question.',
    prompt: 'Respond to this opening question from the floor: "Isn’t all this green policy just making life harder for ordinary people while big corporations do whatever they want?"',
    objectives: [
      'Clarify and unpack the ambiguity constructively',
      'Acknowledge legitimate fairness concerns without accepting false premises',
      'Bridge back to constructive solutions',
      'Handle follow-up pressure smoothly'
    ],
    turns: [
      {
        id: 't1',
        type: 'follow-up',
        label: 'Pointed Follow-Up',
        prompt: 'The attendee presses: "Give me one concrete policy that doesn’t raise household energy or commuting bills right now."'
      },
      {
        id: 't2',
        type: 'pivot',
        label: 'Moderator Pivot',
        prompt: 'The moderator asks: "To wrap up, how should city planners communicate trade-offs more honestly so voters don’t feel blindsided?"'
      }
    ],
    followUps: [
      'The attendee presses: "Give me one concrete policy that doesn’t raise household energy or commuting bills right now."',
      'The moderator asks: "To wrap up, how should city planners communicate trade-offs more honestly so voters don’t feel blindsided?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['fairness', 'households', 'corporations', 'policy', 'trade-off', 'costs'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['regressive', 'subsidy', 'equitable', 'transparent']
  },
  {
    id: 'spontaneous_c1_004',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'client-relations',
    subCategory: 'Clarification Requests',
    hideFollowUps: true,
    title: 'Clarifying a Misunderstood Technical Proposal',
    role: 'Lead Consultant',
    context: 'In a steering committee meeting, a client executive visibly frowns after misinterpreting your recommendation to migrate legacy databases in phases.',
    prompt: 'The executive says: "Wait—are you telling me we’ll be running two incompatible systems for a year and paying double licensing?" Clarify your proposal immediately.',
    objectives: [
      'Diagnose and correct the misunderstanding without condescension',
      'Explain the phased mechanism concisely',
      'Reassure on cost and transition control',
      'Handle a sudden scope constraint'
    ],
    turns: [
      {
        id: 't1',
        type: 'clarification',
        label: 'Follow-Up Clarification',
        prompt: 'They ask: "Okay, then what happens to historical reporting during the transition window if half the data moves first?"'
      },
      {
        id: 't2',
        type: 'objection',
        label: 'Budget Surprise',
        prompt: 'Finance adds: "We also just learned our Q3 budget freeze starts two weeks earlier than planned. Can phase one still hold?"'
      }
    ],
    followUps: [
      'They ask: "Okay, then what happens to historical reporting during the transition window if half the data moves first?"',
      'Finance adds: "We also just learned our Q3 budget freeze starts two weeks earlier than planned. Can phase one still hold?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['clarify', 'phased', 'reporting', 'cost', 'transition', 'budget'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['parallel', 'decommission', 'synchronize', 'contingent']
  },
  {
    id: 'spontaneous_c1_005',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'media',
    subCategory: 'Sudden Changes in Direction',
    hideFollowUps: true,
    title: 'Live Podcast Pivot: From Education to Mental Health',
    role: 'Invited Researcher',
    context: 'You prepared to discuss digital literacy in schools on a live radio/podcast interview, when the host abruptly pivots to adolescent smartphone bans.',
    prompt: 'Respond to the host’s opening prompt: "Many schools are banning smartphones entirely this year—do you support full bans during school hours?"',
    objectives: [
      'Adapt smoothly to an unexpected topic angle',
      'Deliver a structured, nuanced answer on the spot',
      'Address enforcement and equity follow-ups',
      'Bridge cleanly back to digital literacy'
    ],
    turns: [
      {
        id: 't1',
        type: 'pivot',
        label: 'Parent Caller Pivot',
        prompt: 'A parent calls in: "Bans don’t fix anything if kids spend five hours online the second they get home. Isn’t school policy irrelevant without regulating platforms?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Closing Rapid Prompt',
        prompt: 'The host gives you 30 seconds: "What is the single most practical habit families and schools can align on tomorrow?"'
      }
    ],
    followUps: [
      'A parent calls in: "Bans don’t fix anything if kids spend five hours online the second they get home. Isn’t school policy irrelevant without regulating platforms?"',
      'The host gives you 30 seconds: "What is the single most practical habit families and schools can align on tomorrow?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['smartphones', 'attention', 'schools', 'parents', 'platforms', 'habits'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['compulsive', 'enforcement', 'literacy', 'boundaries']
  },
  {
    id: 'spontaneous_c1_006',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'ethics',
    subCategory: 'Unexpected Follow-Ups',
    hideFollowUps: true,
    title: 'Defending Open-Source AI Models Under Scrutiny',
    role: 'Open-Science Advocate',
    context: 'You are speaking at a tech meetup advocating for open-weights AI research to prevent corporate monopolies.',
    prompt: 'Briefly state why open-weights AI strengthens scientific transparency and competition.',
    objectives: [
      'Articulate clear open-science benefits',
      'Address dual-use misuse objections without dismissing risk',
      'Propose pragmatic guardrails spontaneously'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Security Objection',
        prompt: 'A cybersecurity researcher interrupts: "Once weights are downloadable, bad actors can strip safety fine-tuning in an afternoon. Doesn’t openness irreversibly lower the barrier to harm?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Threshold Question',
        prompt: 'They press: "At what capability threshold would you agree a model should NOT be released openly?"'
      }
    ],
    followUps: [
      'A cybersecurity researcher interrupts: "Once weights are downloadable, bad actors can strip safety fine-tuning in an afternoon. Doesn’t openness irreversibly lower the barrier to harm?"',
      'They press: "At what capability threshold would you agree a model should NOT be released openly?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['open', 'security', 'audit', 'misuse', 'threshold', 'monopoly'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['dual-use', 'irreversible', 'threshold', 'transparency']
  },
  {
    id: 'spontaneous_c1_007',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'workplace',
    subCategory: 'Unexpected Follow-Ups',
    hideFollowUps: true,
    title: 'Impromptu Pitch Adjustment After Competitor News',
    role: 'Product Manager',
    context: 'Five minutes before your internal pitch for a new subscription tier, a major competitor announces an identical feature for free.',
    prompt: 'Deliver your adapted opening pitch acknowledging the competitor’s move and explaining why your proposal remains differentiated.',
    objectives: [
      'Acknowledge external disruption without panic',
      'Reframe differentiation around value rather than price alone',
      'Respond crisply to skeptical executive questions'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Skeptical Executive',
        prompt: 'An executive asks: "Why would anyone pay for our tier when the competitor just made the headline feature free this morning?"'
      },
      {
        id: 't2',
        type: 'pivot',
        label: 'Timeline Shift',
        prompt: 'They add: "If we have to pivot messaging today, should we delay launch by two weeks or ship as scheduled?"'
      }
    ],
    followUps: [
      'An executive asks: "Why would anyone pay for our tier when the competitor just made the headline feature free this morning?"',
      'They add: "If we have to pivot messaging today, should we delay launch by two weeks or ship as scheduled?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['competitor', 'differentiation', 'value', 'pricing', 'launch', 'customers'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['differentiation', 'commodity', 'retention', 'reposition']
  },
  {
    id: 'spontaneous_c1_008',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'society',
    subCategory: 'Challenging Objections',
    hideFollowUps: true,
    title: 'Mandatory Voting Debate',
    role: 'Civic Engagement Panelist',
    context: 'During a civic seminar, you suggest mandatory voting with a "none of the above" option could improve democratic legitimacy.',
    prompt: 'Explain concisely why compulsory voting could broaden political representation.',
    objectives: [
      'State an accessible civic rationale',
      'Address individual-liberty objections cleanly',
      'Handle apathy and informed-voter follow-ups'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Liberty Objection',
        prompt: 'A participant counters: "Forcing uninterested citizens to vote just increases random or uninformed ballots—and isn’t choosing NOT to vote a protected form of political expression?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Practical Alternative',
        prompt: 'They follow up: "Would making election day a national holiday and expanding automatic registration achieve better results without coercion?"'
      }
    ],
    followUps: [
      'A participant counters: "Forcing uninterested citizens to vote just increases random or uninformed ballots—and isn’t choosing NOT to vote a protected form of political expression?"',
      'They follow up: "Would making election day a national holiday and expanding automatic registration achieve better results without coercion?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['voting', 'turnout', 'coercion', 'representation', 'expression', 'registration'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['legitimacy', 'coercion', 'apathy', 'turnout']
  },
  {
    id: 'spontaneous_c1_009',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'tourism',
    subCategory: 'Incomplete Information',
    hideFollowUps: true,
    title: 'Evaluating Overtourism Fees on the Spot',
    role: 'Municipal Tourism Advisor',
    context: 'A city mayor asks during a live radio interview whether tourist entry taxes actually curb overcrowding or merely turn historic cities into luxury enclaves.',
    prompt: 'Give your initial take on tourist entry fees as a crowd-management tool.',
    objectives: [
      'Address effectiveness and equity side-by-side',
      'Respond directly when pressed on missing revenue data',
      'Suggest complementary non-price measures'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Equity Challenge',
        prompt: 'The host challenges you: "A €10 fee doesn’t deter wealthy cruise passengers at all, while pricing out regional families. Isn’t it purely symbolic?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Alternative Mechanism',
        prompt: 'They ask: "What alternative—timed entry caps, housing limits, or off-peak incentives—actually protects local residents?"'
      }
    ],
    followUps: [
      'The host challenges you: "A €10 fee doesn’t deter wealthy cruise passengers at all, while pricing out regional families. Isn’t it purely symbolic?"',
      'They ask: "What alternative—timed entry caps, housing limits, or off-peak incentives—actually protects local residents?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['tourism', 'fee', 'overcrowding', 'residents', 'equity', 'housing'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['deterrent', 'gentrification', 'revenue', 'sustainable']
  },
  {
    id: 'spontaneous_c1_010',
    category: 'spontaneous-communication',
    level: 'C1',
    domain: 'education',
    subCategory: 'Clarification Requests',
    hideFollowUps: true,
    title: 'Defending Continuous Assessment Over High-Stakes Exams',
    role: 'Academic Dean',
    context: 'Parents and alumni are questioning a proposal to replace single final exams with portfolio and project-based evaluation.',
    prompt: 'Explain why continuous multi-modal assessment reflects deeper learning than a single three-hour final exam.',
    objectives: [
      'Explain pedagogical reasoning clearly',
      'Address grading subjectivity and AI cheating concerns spontaneously',
      'Propose reliable moderation checks'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Alumni Objection',
        prompt: 'An alumnus replies: "At least a supervised final exam proves the student actually did the work themselves. Doesn’t take-home continuous assessment invite effortless AI outsourcing?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Workload Probe',
        prompt: 'A faculty member adds: "And who has the hours to grade four iterative drafts per student?"'
      }
    ],
    followUps: [
      'An alumnus replies: "At least a supervised final exam proves the student actually did the work themselves. Doesn’t take-home continuous assessment invite effortless AI outsourcing?"',
      'A faculty member adds: "And who has the hours to grade four iterative drafts per student?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['assessment', 'exams', 'integrity', 'workload', 'feedback', 'verification'],
    suggestedDuration: 120,
    prepTime: 10,
    vocabularySupport: ['formative', 'integrity', 'standardized', 'moderation']
  },

  // ── C2 PROFICIENCY (10 Scenarios) ────────────────────────────────────────
  {
    id: 'spontaneous_c2_001',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'philosophy',
    subCategory: 'Ambiguous Questions',
    hideFollowUps: true,
    title: 'Can "Objective Neutrality" Exist in Platform Moderation?',
    role: 'Digital Trust Fellow',
    context: 'During an unscripted panel, a moderator puts a deliberately paradoxical question to you.',
    prompt: 'Respond immediately: "If leaving harmful content up is a value choice and taking it down is a value choice, isn’t ‘platform neutrality’ a contradiction in terms?"',
    objectives: [
      'Deconstruct the premise with conceptual precision',
      'Distinguish procedural neutrality from content neutrality',
      'Navigate rapid counter-questions without losing coherence'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Rapid Counter',
        prompt: 'A panelist counters: "Calling rules ‘procedural’ just hides political preferences behind legalistic jargon—who writes the procedures?"'
      },
      {
        id: 't2',
        type: 'pivot',
        label: 'Scale Dilemma',
        prompt: 'The moderator pivots: "And when automated classifiers make 100 million moderation calls daily, does democratic oversight become practically impossible?"'
      }
    ],
    followUps: [
      'A panelist counters: "Calling rules ‘procedural’ just hides political preferences behind legalistic jargon—who writes the procedures?"',
      'The moderator pivots: "And when automated classifiers make 100 million moderation calls daily, does democratic oversight become practically impossible?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['neutrality', 'procedural', 'governance', 'values', 'oversight', 'scale'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['procedural', 'premise', 'normative', 'arbitrary']
  },
  {
    id: 'spontaneous_c2_002',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'economics',
    subCategory: 'Incomplete Information',
    hideFollowUps: true,
    title: 'Live Central Bank Commentary Under Ambiguous Inflation Signals',
    role: 'Chief Economist (Media Interview)',
    context: 'Headline inflation unexpectedly ticked up 0.3% while unemployment also edged higher, creating conflicting stagflation-lite signals.',
    prompt: 'The anchor asks live on air: "Should policymakers hike rates to crush inflation or cut rates to cushion jobs?" Give a disciplined, non-evasive response.',
    objectives: [
      'Acknowledge genuine data uncertainty cleanly',
      'Explain competing policy transmission lags lucidly',
      'Avoid vague hedging while refusing false certainty'
    ],
    turns: [
      {
        id: 't1',
        type: 'clarification',
        label: 'Data Caveat',
        prompt: 'The anchor adds: "Breaking detail—the uptick came almost entirely from temporary shipping disruptions rather than wage growth. How does that shift your weighting?"'
      },
      {
        id: 't2',
        type: 'objection',
        label: 'Credibility Challenge',
        prompt: 'They press: "Even if it’s supply-driven, if households expect higher inflation and demand bigger raises, doesn’t delaying action risk unanchoring expectations?"'
      }
    ],
    followUps: [
      'The anchor adds: "Breaking detail—the uptick came almost entirely from temporary shipping disruptions rather than wage growth. How does that shift your weighting?"',
      'They press: "Even if it’s supply-driven, if households expect higher inflation and demand bigger raises, doesn’t delaying action risk unanchoring expectations?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['inflation', 'rates', 'supply', 'expectations', 'credibility', 'uncertainty'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['transitory', 'expectations', 'transmission', 'calibrate']
  },
  {
    id: 'spontaneous_c2_003',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'ethics',
    subCategory: 'Challenging Objections',
    hideFollowUps: true,
    title: 'Longevity Science and Intergenerational Equity',
    role: 'Bioethics Panelist',
    context: 'You argued in brief remarks that cellular aging research could dramatically cut chronic healthcare burdens.',
    prompt: 'Summarize in 2–3 sentences why targeting biological aging is fundamentally a preventive medicine goal.',
    objectives: [
      'Frame longevity scientifically rather than sensationally',
      'Confront wealth-gap and demographic stagnation objections head-on',
      'Synthesize policy safeguards spontaneously'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Inequality Objection',
        prompt: 'A sociologist challenges you: "In practice, expensive longevity therapies will grant billionaires extra healthy decades while widening social and political stagnation. Aren’t we engineering biological caste?"'
      },
      {
        id: 't2',
        type: 'pivot',
        label: 'Generational Shift',
        prompt: 'Moderator asks: "And if people work until 90, how do younger generations advance into leadership and housing?"'
      }
    ],
    followUps: [
      'A sociologist challenges you: "In practice, expensive longevity therapies will grant billionaires extra healthy decades while widening social and political stagnation. Aren’t we engineering biological caste?"',
      'Moderator asks: "And if people work until 90, how do younger generations advance into leadership and housing?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['aging', 'inequality', 'healthspan', 'access', 'generational', 'mobility'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['healthspan', 'stratification', 'stagnation', 'equitable']
  },
  {
    id: 'spontaneous_c2_004',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'governance',
    subCategory: 'Sudden Changes in Direction',
    hideFollowUps: true,
    title: 'Emergency Sovereign Debt & Climate Swap Diplomacy',
    role: 'International Development Envoy',
    context: 'You expected to discuss standard trade tariffs, when a journalist pivots to debt-for-nature swaps for climate-vulnerable island nations.',
    prompt: 'Respond to the pivot: "Critics call debt-for-nature swaps ‘green neocolonialism’ that lets rich creditors dictate domestic land policy. What is your view?"',
    objectives: [
      'Acknowledge sovereignty sensitivities candidly',
      'Explain structural conditions that make swaps fair vs exploitative',
      'Handle follow-up fiscal skepticism smoothly'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Fiscal Skepticism',
        prompt: 'Another reporter asks: "Even when locally led, these swaps often restructure only a tiny fraction of debt while transaction fees enrich financial intermediaries. Are they just PR?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Design Principle',
        prompt: 'They ask: "What single contractual clause would make debt-for-climate swaps genuinely transformative rather than cosmetic?"'
      }
    ],
    followUps: [
      'Another reporter asks: "Even when locally led, these swaps often restructure only a tiny fraction of debt while transaction fees enrich financial intermediaries. Are they just PR?"',
      'They ask: "What single contractual clause would make debt-for-climate swaps genuinely transformative rather than cosmetic?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['sovereignty', 'debt', 'climate', 'creditors', 'scale', 'governance'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['sovereignty', 'concession', 'intermediary', 'cosmetic']
  },
  {
    id: 'spontaneous_c2_005',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'technology',
    subCategory: 'Clarification Requests',
    hideFollowUps: true,
    title: 'Parliamentary Inquiry on Synthetic Media Watermarking',
    role: 'Expert Witness',
    context: 'A parliamentary committee is drafting an emergency bill requiring invisible cryptographic watermarks on all AI-generated images and video.',
    prompt: 'A committee chair asks: "If mandatory watermarking solves synthetic election deception cleanly, why are technical experts warning against relying on it?"',
    objectives: [
      'Explain technical fragility of watermarking in accessible legal terms',
      'Avoid sounding dismissive of the committee’s protective intent',
      'Pivot to layered provenance and authentication solutions'
    ],
    turns: [
      {
        id: 't1',
        type: 'clarification',
        label: 'Legislative Probe',
        prompt: 'A member asks: "Wait—are you saying criminals can simply strip watermarks off, meaning only law-abiding companies comply?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Alternative Mandate',
        prompt: 'They ask: "Then what enforceable obligation SHOULD this bill mandate instead?"'
      }
    ],
    followUps: [
      'A member asks: "Wait—are you saying criminals can simply strip watermarks off, meaning only law-abiding companies comply?"',
      'They ask: "Then what enforceable obligation SHOULD this bill mandate instead?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['watermark', 'provenance', 'adversarial', 'authentication', 'compliance', 'law'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['cryptographic', 'fragile', 'provenance', 'circumvent']
  },
  {
    id: 'spontaneous_c2_006',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'culture',
    subCategory: 'Ambiguous Questions',
    hideFollowUps: true,
    title: 'Algorithmic Taste and Cultural Homogenization',
    role: 'Cultural Critic (Q&A)',
    context: 'After a lecture on streaming platforms, a student asks whether personalization makes culture more diverse or eerily uniform.',
    prompt: 'Answer immediately: "If algorithms give everyone hyper-niche recommendations tailored to their exact mood, why do people say culture feels more standardized than ever?"',
    objectives: [
      'Resolve the apparent paradox cleanly',
      'Cite concrete mechanisms (engagement loops, thumbnail conformity, risk-averse commissioning)',
      'Handle an optimistic counter-perspective gracefully'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Counter-Perspective',
        prompt: 'Another student pushes back: "Wait—non-English series and independent bedroom musicians reach global audiences today that legacy studio executives would never have greenlit!"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Synthesis Prompt',
        prompt: 'They ask: "So is algorithmic curation liberating creators or quietly disciplining them into predictable formats?"'
      }
    ],
    followUps: [
      'Another student pushes back: "Wait—non-English series and independent bedroom musicians reach global audiences today that legacy studio executives would never have greenlit!"',
      'They ask: "So is algorithmic curation liberating creators or quietly disciplining them into predictable formats?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['niche', 'uniformity', 'algorithms', 'creators', 'formats', 'distribution'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['paradox', 'homogenize', 'commissioning', 'aesthetic']
  },
  {
    id: 'spontaneous_c2_007',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'law',
    subCategory: 'Challenging Objections',
    hideFollowUps: true,
    title: 'Right to Be Forgotten vs Historical Record',
    role: 'Privacy & Media Law Scholar',
    context: 'You are debating whether individuals should be entitled to have accurate but outdated minor legal or personal records de-indexed from search engines.',
    prompt: 'Open with your core stance on balancing personal rehabilitation against public archival integrity.',
    objectives: [
      'Articulate nuanced proportionality criteria',
      'Respond swiftly to memory-hole / censorship objections',
      'Distinguish search discoverability from erasing primary archives'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Press Freedom Objection',
        prompt: 'An investigative editor objects: "Letting individuals scrub true historical facts from search visibility sanitizes public figures’ pasts and weakens accountability. Where does it stop?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'AI Training Twist',
        prompt: 'A technologist adds: "Even if search engines de-index a link, large language models already absorbed it into static weights—is the ‘right to be forgotten’ technically obsolete?"'
      }
    ],
    followUps: [
      'An investigative editor objects: "Letting individuals scrub true historical facts from search visibility sanitizes public figures’ pasts and weakens accountability. Where does it stop?"',
      'A technologist adds: "Even if search engines de-index a link, large language models already absorbed it into static weights—is the ‘right to be forgotten’ technically obsolete?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['privacy', 'archive', 'proportionality', 'accountability', 'public interest', 'de-index'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['rehabilitation', 'proportionality', 'discoverability', 'inviolable']
  },
  {
    id: 'spontaneous_c2_008',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'workplace',
    subCategory: 'Incomplete Information',
    hideFollowUps: true,
    title: 'Sudden Restructuring Question in an All-Hands Meeting',
    role: 'Division Director',
    context: 'Rumors of a competitor merger and internal budget cuts have leaked online minutes before your monthly team all-hands.',
    prompt: 'An employee asks on the live Q&A: "Are layoffs coming to our division next quarter, and are we cancelling the Platform V2 project?" Respond honestly without speculating.',
    objectives: [
      'Model calm transparency under uncertainty',
      'Distinguish verified facts from unconfirmed rumors',
      'Handle follow-up frustration without corporate evasion'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Follow-Up Frustration',
        prompt: 'An engineer follows up sharply: "Saying ‘nothing is finalized’ is what leadership always says two weeks before layoffs. What concrete commitment can you make today?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Focus Question',
        prompt: 'A team lead asks: "What should managers tell teams to prioritize this week so people aren’t paralyzed by rumor?"'
      }
    ],
    followUps: [
      'An engineer follows up sharply: "Saying ‘nothing is finalized’ is what leadership always says two weeks before layoffs. What concrete commitment can you make today?"',
      'A team lead asks: "What should managers tell teams to prioritize this week so people aren’t paralyzed by rumor?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['transparency', 'rumor', 'commitment', 'priorities', 'uncertainty', 'trust'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['candid', 'speculation', 'paralyze', 'commitment']
  },
  {
    id: 'spontaneous_c2_009',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'science',
    subCategory: 'Sudden Changes in Direction',
    hideFollowUps: true,
    title: 'Replication Crisis and Public Trust in Science',
    role: 'Science Policy Commentator',
    context: 'You are discussing a retracted high-profile psychology study when the interviewer abruptly challenges the entire peer-review enterprise.',
    prompt: 'Respond to the interviewer’s opening challenge: "If half of published studies fail replication, why should taxpayers trust scientific consensus on major policies?"',
    objectives: [
      'Distinguish self-correcting methodology from individual study error',
      'Explain publication bias transparently without undermining science',
      'Address institutional incentive reform spontaneously'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Incentive Probe',
        prompt: 'The interviewer presses: "Isn’t the real culprit the ‘publish or perish’ academic career ladder that rewards flashy anomalies over boring replication?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Reform Question',
        prompt: 'They ask: "Name one structural reform—pre-registration, open data, or funding lotteries—that would restore rigor fastest."'
      }
    ],
    followUps: [
      'The interviewer presses: "Isn’t the real culprit the ‘publish or perish’ academic career ladder that rewards flashy anomalies over boring replication?"',
      'They ask: "Name one structural reform—pre-registration, open data, or funding lotteries—that would restore rigor fastest."'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['replication', 'consensus', 'incentives', 'bias', 'rigor', 'transparency'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['replication', 'anomaly', 'incentive', 'methodology']
  },
  {
    id: 'spontaneous_c2_010',
    category: 'spontaneous-communication',
    level: 'C2',
    domain: 'urbanism',
    subCategory: 'Clarification Requests',
    hideFollowUps: true,
    title: 'Housing Density vs Neighborhood Preservation',
    role: 'Urban Policy Debate Guest',
    context: 'During a city-council hearing, you advocated rezoning single-family transit corridors for mid-rise apartments.',
    prompt: 'Briefly defend why transit-oriented housing density lowers both rents and carbon emissions.',
    objectives: [
      'State clear supply and climate logic',
      'Respond gracefully to luxury-development skepticism',
      'Clarify affordability safeguards on the fly'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Resident Skepticism',
        prompt: 'A resident objects: "Every new apartment tower built near transit starts at luxury rents and pushes out long-time tenants. How does building expensive units help working families?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Infrastructure Probe',
        prompt: 'A councillor adds: "And if density doubles overnight, who pays for the overcrowded schools, transit cars, and water mains?"'
      }
    ],
    followUps: [
      'A resident objects: "Every new apartment tower built near transit starts at luxury rents and pushes out long-time tenants. How does building expensive units help working families?"',
      'A councillor adds: "And if density doubles overnight, who pays for the overcrowded schools, transit cars, and water mains?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['density', 'affordability', 'supply', 'transit', 'displacement', 'infrastructure'],
    suggestedDuration: 135,
    prepTime: 10,
    vocabularySupport: ['displacement', 'inclusionary', 'capacity', 'zoning']
  }
];

