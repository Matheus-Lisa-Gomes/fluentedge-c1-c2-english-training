/**
 * FluentEdge Communication Lab — Explaining Complex Ideas Scenario Bank
 * 15 Scenarios (8 C1 Advanced + 7 C2 Proficiency)
 * Category: 'explaining-complex-ideas'
 * Monologue component: evaluates Clarity, Coherence, Argumentation, and Audience Adaptation
 * (Interaction = N/A, proportionally scaled to /25). Supports dynamic audience switching.
 */

export const COMM_EXPLANATIONS = [
  // ── C1 ADVANCED (8 Scenarios) ────────────────────────────────────────────
  {
    id: 'explain_c1_001',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'science-biology',
    subCategory: 'Science for General Audience',
    isMonologue: true,
    title: 'How mRNA Vaccines Train the Immune System',
    role: 'Science Communicator',
    context: 'People often confuse mRNA vaccines with genetic modification. Your task is to explain clearly how mRNA teaches cells to recognize a virus without changing DNA.',
    prompt: 'Explain how an mRNA vaccine works to the general public in clear, reassuring language using an everyday analogy.',
    audiencePrompts: {
      'general-public': 'Explain how an mRNA vaccine works to an adult with no biology background (or a curious 12-year-old), using an everyday analogy and reassuring clarity.',
      'university-students': 'Explain the cellular mechanism of mRNA vaccination to undergraduate students outside biology, balancing accurate terminology with conceptual clarity.',
      'subject-specialists': 'Summarize the translational delivery, innate immune adjuvanticity, and transient mRNA degradation dynamics for biomedical specialists.'
    },
    objectives: [
      'Clarify the difference between temporary instructions (mRNA) and permanent DNA',
      'Adapt vocabulary precision and analogies to the selected audience',
      'Organize the explanation in a clean cause-and-effect sequence',
      'Avoid unexplained jargon when addressing non-specialists'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['instruction', 'protein', 'immune', 'cell', 'temporary', 'recipe', 'dna', 'antibody'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['blueprint', 'temporary', 'mimic', 'harmless']
  },
  {
    id: 'explain_c1_002',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'technology',
    subCategory: 'Technical-to-Business',
    isMonologue: true,
    title: 'Why Technical Debt Slows Product Delivery',
    role: 'Staff Software Engineer',
    context: 'A non-technical operations director wonders why adding a seemingly small customer feature now takes three weeks instead of three days.',
    prompt: 'Explain technical debt and why allocating engineering time to refactoring protects future delivery speed.',
    audiencePrompts: {
      'general-public': 'Explain technical debt to a non-technical business manager using an everyday building or kitchen analogy.',
      'university-students': 'Explain how short-term engineering shortcuts compound maintenance cost and regression risk across software lifecycles.',
      'subject-specialists': 'Present a systems-architecture rationale for prioritizing modular decoupling, automated test coverage, and architectural debt paydown.'
    },
    objectives: [
      'Translate software architecture constraints into business outcomes',
      'Explain compounding maintenance drag clearly',
      'Frame refactoring as risk and velocity management rather than perfectionism',
      'Keep explanations concrete and well-paced'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['shortcut', 'maintenance', 'debt', 'speed', 'system', 'cost', 'delay'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['compounding', 'bottleneck', 'fragile', 'workaround']
  },
  {
    id: 'explain_c1_003',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'economics',
    subCategory: 'Economics Made Accessible',
    isMonologue: true,
    title: 'How Central Bank Interest Rates Affect Everyday Inflation',
    role: 'Financial Literacy Educator',
    context: 'Many citizens see interest rate hikes in news headlines without understanding why higher borrowing costs are meant to cool rising grocery and rent prices.',
    prompt: 'Explain the link between central bank interest rates, consumer borrowing, and inflation in clear, practical steps.',
    audiencePrompts: {
      'general-public': 'Explain why raising interest rates slows down rising prices to someone unfamiliar with economics, using concrete household examples.',
      'university-students': 'Trace the monetary transmission mechanism from policy rate hikes through credit demand to aggregate inflation expectations.',
      'subject-specialists': 'Assess the policy lag, demand-pull versus supply-shock asymmetry, and credibility anchoring in interest-rate tightening.'
    },
    objectives: [
      'Show the logical chain from borrowing cost to spending and price pressure',
      'Acknowledge why rate hikes feel painful in the short term',
      'Calibrate economic terminology to the selected audience',
      'Deliver a structured explanation within roughly two minutes'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['interest', 'borrowing', 'spending', 'prices', 'inflation', 'credit', 'demand'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['cool down', 'borrowing', 'purchasing power', 'trade-off']
  },
  {
    id: 'explain_c1_004',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'climate-science',
    subCategory: 'Science for General Audience',
    isMonologue: true,
    title: 'Climate Feedback Loops Explained Clearly',
    role: 'Environmental Science Presenter',
    context: 'Listeners often assume global warming increases evenly in a straight line. You need to explain why melting Arctic ice accelerates warming further.',
    prompt: 'Explain what a positive climate feedback loop is using the ice-albedo effect in plain, vivid language.',
    audiencePrompts: {
      'general-public': 'Explain the Arctic ice feedback loop to a general audience or school group using a simple light-and-heat comparison.',
      'university-students': 'Explain positive radiative feedback loops using Arctic sea-ice loss, surface albedo decline, and ocean heat absorption.',
      'subject-specialists': 'Analyze non-linear amplification mechanisms in Arctic amplification, contrasting albedo feedback with Planck and lapse-rate feedbacks.'
    },
    objectives: [
      'Clarify why "positive feedback" means self-reinforcing rather than beneficial',
      'Contrast how white ice reflects heat versus how dark ocean absorbs it',
      'Maintain conceptual accuracy without overwhelming listeners',
      'Conclude cleanly with why early action matters'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['reflect', 'absorb', 'ice', 'ocean', 'loop', 'heat', 'amplify'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['reflect', 'absorb', 'self-reinforcing', 'accelerate']
  },
  {
    id: 'explain_c1_005',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'technology-security',
    subCategory: 'Technical-to-Business',
    isMonologue: true,
    title: 'Zero-Trust Cybersecurity for Executive Stakeholders',
    role: 'Information Security Architect',
    context: 'Senior executives ask why staff still face extra verification checks even when connected inside the corporate office network.',
    prompt: 'Explain the core principle of zero-trust security ("never trust, always verify") and why perimeter firewalls alone are obsolete.',
    audiencePrompts: {
      'general-public': 'Explain zero-trust security to office employees using a building keycard or airport checkpoint analogy.',
      'university-students': 'Contrast traditional castle-and-moat perimeter security with identity-centric zero-trust architecture in cloud environments.',
      'subject-specialists': 'Outline micro-segmentation, continuous session risk scoring, and least-privilege token validation in zero-trust deployment.'
    },
    objectives: [
      'Demystify why remote cloud apps dissolved the old office perimeter',
      'Reassure listeners that verification protects data rather than distrusting staff',
      'Use concrete scenarios instead of acronym soup',
      'Maintain executive clarity'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['verify', 'perimeter', 'access', 'device', 'identity', 'cloud', 'risk'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['perimeter', 'checkpoint', 'compromise', 'verify']
  },
  {
    id: 'explain_c1_006',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'psychology',
    subCategory: 'Academic Summary',
    isMonologue: true,
    title: 'Choice Architecture and Nudge Theory in Public Design',
    role: 'Behavioral Policy Advisor',
    context: 'A city council is debating whether changing default pension enrollment or cafeteria food placement manipulates citizens or simply improves choices.',
    prompt: 'Summarize how "nudges" and default options shape human decisions while preserving freedom of choice.',
    audiencePrompts: {
      'general-public': 'Explain how defaults and layout design gently guide everyday decisions without banning options, using familiar examples.',
      'university-students': 'Summarize Thaler and Sunstein’s libertarian paternalism and contrast automatic enrollment nudges with explicit mandates.',
      'subject-specialists': 'Evaluate behavioral choice architecture, heterogeneity in default-stickiness, and ethical boundaries between nudging and sludge.'
    },
    objectives: [
      'Define choice architecture concisely with an intuitive example',
      'Explain why "no neutral design" exists in menus, forms, or apps',
      'Address the ethical boundary between helpful defaults and manipulation',
      'Structure explanation with signposted steps'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['default', 'choice', 'nudge', 'freedom', 'design', 'habit', 'decision'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['default', 'opt-out', 'subtle', 'autonomy']
  },
  {
    id: 'explain_c1_007',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'ai-computing',
    subCategory: 'Technical-to-Business',
    isMonologue: true,
    title: 'Why Large Language Models "Hallucinate" Plausible Errors',
    role: 'Applied AI Lead',
    context: 'A legal team assumed an AI assistant checks facts like a search engine and was surprised when it invented a non-existent case citation.',
    prompt: 'Explain in plain terms why predictive language models generate fluent falsehoods and how human verification remains essential.',
    audiencePrompts: {
      'general-public': 'Explain why AI chatbots sometimes invent convincing-sounding facts, comparing next-word prediction to an eager improviser.',
      'university-students': 'Distinguish probabilistic next-token prediction from factual database retrieval and explain how retrieval-augmented grounding reduces errors.',
      'subject-specialists': 'Examine calibration mismatches between autoregressive likelihood maximization, epistemic uncertainty, and post-training sycophancy.'
    },
    objectives: [
      'Contrast statistical word prediction with verified factual lookup',
      'Explain why fluency masks uncertainty',
      'Recommend practical safeguards tailored to the listener',
      'Stay accurate without exaggerating or anthropomorphizing AI'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['predict', 'pattern', 'fact', 'fluent', 'verify', 'database', 'plausible'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['predict', 'plausible', 'improvise', 'grounding']
  },
  {
    id: 'explain_c1_008',
    category: 'explaining-complex-ideas',
    level: 'C1',
    domain: 'neuroscience',
    subCategory: 'Science for General Audience',
    isMonologue: true,
    title: 'Neuroplasticity: How Adult Brains Still Rewire Through Practice',
    role: 'Learning Scientist',
    context: 'Adult learners frequently tell themselves they are "too old" to master complex skills or languages because brain development ends in youth.',
    prompt: 'Explain neuroplasticity in motivating, scientifically accurate language and show what sustained practice physically changes in the brain.',
    audiencePrompts: {
      'general-public': 'Explain how adult brains form stronger pathways through repeated practice using a forest-trail or muscle metaphor.',
      'university-students': 'Explain activity-dependent synaptic strengthening, myelination, and why spaced retrieval outperforms passive cramming.',
      'subject-specialists': 'Discuss long-term potentiation, structural dendritic remodeling, and attentional neuromodulators governing adult cortical plasticity.'
    },
    objectives: [
      'Debunk the myth of a fixed adult brain honestly without overpromising',
      'Connect biological adaptation to deliberate effort and feedback',
      'Match conceptual granularity to the audience',
      'Deliver a tight, memorable takeaway'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['pathway', 'connection', 'practice', 'rewire', 'synapse', 'skill', 'adapt'],
    suggestedDuration: 120,
    prepTime: 20,
    vocabularySupport: ['pathway', 'strengthen', 'deliberate', 'adaptable']
  },

  // ── C2 PROFICIENCY (7 Scenarios) ─────────────────────────────────────────
  {
    id: 'explain_c2_001',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'genetics',
    subCategory: 'Science for General Audience',
    isMonologue: true,
    title: 'CRISPR Gene Editing: Promise, Precision, and Limits',
    role: 'Bioethics & Genetics Fellow',
    context: 'A public science festival asks you to demystify CRISPR without reducing it to "designer babies" headlines or dense molecular biology.',
    prompt: 'Explain how CRISPR finds and edits target DNA sequences, and distinguish somatic therapies from heritable editing in under two minutes.',
    audiencePrompts: {
      'general-public': 'Explain how CRISPR works to a curious layperson (or teenager) using a word-processor "find-and-replace" analogy while clarifying safety limits.',
      'university-students': 'Explain Cas9 guide-RNA targeting, double-strand repair pathways, and the ethical divide between somatic and germline editing.',
      'subject-specialists': 'Compare prime editing and base editing against canonical Cas9 cleavage regarding off-target indels and delivery bottlenecks.'
    },
    objectives: [
      'Use an exact, non-misleading analogy for targeting and editing',
      'Draw a sharp distinction between treating one patient and altering future generations',
      'Acknowledge off-target risks candidly',
      'Maintain effortless precision within the two-minute window'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['guide', 'target', 'dna', 'cut', 'repair', 'patient', 'off-target'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['targeted', 'heritable', 'somatic', 'unintended']
  },
  {
    id: 'explain_c2_002',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'economics',
    subCategory: 'Economics Made Accessible',
    isMonologue: true,
    title: 'Moral Hazard in Financial Bailouts and Insurance',
    role: 'Economic Policy Analyst',
    context: 'Voters are frustrated when large banks take excessive risks expecting taxpayer rescues, yet remain unclear on why regulators still hesitate to let systemic banks collapse.',
    prompt: 'Explain moral hazard clearly using an everyday example, then show why policymakers face a genuine dilemma during financial crises.',
    audiencePrompts: {
      'general-public': 'Explain moral hazard to someone unfamiliar with economics using a straightforward car-insurance or safety-net example.',
      'university-students': 'Analyze asymmetric risk-bearing in "too big to fail" institutions and how bail-in rules attempt to contain moral hazard.',
      'subject-specialists': 'Evaluate time-inconsistency in ex-ante no-bailout pledges versus ex-post systemic contagion containment under Basel liquidity rules.'
    },
    objectives: [
      'Define moral hazard as distorted incentives when downside risk is shielded',
      'Preserve balanced nuance on why inaction also carries systemic harm',
      'Keep terminology transparent to the target audience',
      'Deliver a crisp policy synthesis'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['risk', 'incentive', 'shield', 'loss', 'consequence', 'bailout', 'dilemma'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['incentive', 'downside', 'insulate', 'contagion']
  },
  {
    id: 'explain_c2_003',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'physics-computing',
    subCategory: '2-Minute Rapid Brief',
    isMonologue: true,
    title: 'Quantum Computing Without Mysticism',
    role: 'Quantum Research Strategist',
    context: 'Board members think quantum computers will immediately replace laptops and solve every problem overnight.',
    prompt: 'Explain superposition and interference intuitively in under two minutes, clarifying which narrow problem classes actually speed up.',
    audiencePrompts: {
      'general-public': 'Explain why quantum computers are not just "faster laptops" using an intuitive wave or maze-search comparison for curious non-scientists.',
      'university-students': 'Explain qubit superposition, constructive/destructive wave interference, and why quantum advantage applies mainly to factoring, chemistry, and optimization.',
      'subject-specialists': 'Differentiate physical qubit coherence budgets, fault-tolerant surface-code overhead, and realistic NISQ versus fault-tolerant horizons.'
    },
    objectives: [
      'Dispel the myth that quantum computers simply test every answer in parallel and pick one magically',
      'Use wave interference or specialized-tool metaphors accurately',
      'State concrete boundaries of classical versus quantum strength',
      'Maintain compact two-minute pacing'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['qubit', 'wave', 'cancel', 'amplify', 'classical', 'chemistry', 'specialized'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['interference', 'specialized', 'amplify', 'fragile']
  },
  {
    id: 'explain_c2_004',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'epistemology',
    subCategory: 'Academic Summary',
    isMonologue: true,
    title: 'Echo Chambers vs. Epistemic Bubbles Online',
    role: 'Media Philosophy Lecturer',
    context: 'Commentators routinely call every polarized online group an "echo chamber," even though philosopher C. Thi Nguyen distinguishes two very different failure modes.',
    prompt: 'Summarize the distinction between an epistemic bubble (accidental omission) and an echo chamber (active distrust of outsiders) for your chosen audience.',
    audiencePrompts: {
      'general-public': 'Explain the difference between simply missing outside voices and being taught to distrust outsiders, using clear social examples.',
      'university-students': 'Summarize C. Thi Nguyen’s distinction between epistemic bubbles and echo chambers and explain why counter-evidence backfires in the latter.',
      'subject-specialists': 'Examine social-epistemic insularity, preemptive testimonial discrediting, and why exposure interventions diverge across both structures.'
    },
    objectives: [
      'Clarify the structural difference cleanly without academic obscurity',
      'Explain why "bursting a bubble" fails to cure an echo chamber',
      'Illustrate with realistic civic or media examples',
      'Adapt philosophical register precisely to the audience'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['omit', 'distrust', 'outsider', 'evidence', 'filter', 'source', 'trust'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['omission', 'insulate', 'discredit', 'counterproductive']
  },
  {
    id: 'explain_c2_005',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'distributed-systems',
    subCategory: 'Technical-to-Business',
    isMonologue: true,
    title: 'Data Consistency vs. Uptime Under Network Failures (CAP Trade-off)',
    role: 'Principal Systems Architect',
    context: 'Product executives want global offices to see instant updates everywhere with zero downtime, even when undersea fiber cables temporarily drop packets.',
    prompt: 'Explain why a distributed system split by a network outage must choose between showing potentially stale data or pausing updates.',
    audiencePrompts: {
      'general-public': 'Explain why two disconnected bank branches or ticket desks must choose between pausing sales or risking a double booking.',
      'university-students': 'Explain the CAP trade-off under network partitions, contrasting strong linearizable consistency with high availability and eventual convergence.',
      'subject-specialists': 'Evaluate PACELC latency-consistency trade-offs in normal operation versus partition tolerance for multi-region consensus state.'
    },
    objectives: [
      'Make an abstract distributed-systems theorem intuitive via real-world conflict',
      'Avoid blaming engineers for a physical law of information propagation',
      'Frame the choice as a business-risk decision per feature',
      'Adapt jargon rigorously to audience tier'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['split', 'sync', 'stale', 'pause', 'consistent', 'available', 'trade-off'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['out-of-sync', 'pause', 'double-booking', 'trade-off']
  },
  {
    id: 'explain_c2_006',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'political-philosophy',
    subCategory: 'Academic Summary',
    isMonologue: true,
    title: 'John Rawls’s "Veil of Ignorance" as a Fairness Test',
    role: 'Civic Ethics Educator',
    context: 'Tax and healthcare debates often stall because participants unconsciously defend rules benefiting their own income bracket or health status.',
    prompt: 'Explain John Rawls’s "veil of ignorance" thought experiment clearly and apply it to one modern social rule.',
    audiencePrompts: {
      'general-public': 'Explain the "veil of ignorance" to an everyday listener using the "you cut the cake, someone else picks first" intuition.',
      'university-students': 'Explain Rawls’s original position, veil of ignorance, and difference principle as a test for just institutional design.',
      'subject-specialists': 'Analyze maximin rationality in Rawls’s original position alongside Sen’s capability-based critique of transcendental institutionalism.'
    },
    objectives: [
      'Convey the thought experiment swiftly and memorably',
      'Connect abstract fairness reasoning to a tangible civic policy',
      'Show why self-interest behind uncertainty yields protective minimums',
      'Match conceptual density to audience'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['fairness', 'position', 'birth', 'rule', 'vulnerable', 'design', 'blind'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['impartial', 'privilege', 'lottery', 'baseline']
  },
  {
    id: 'explain_c2_007',
    category: 'explaining-complex-ideas',
    level: 'C2',
    domain: 'macroeconomics',
    subCategory: '2-Minute Rapid Brief',
    isMonologue: true,
    title: 'Comparative Advantage vs. Supply-Chain Resilience',
    role: 'Global Trade Advisor',
    context: 'Lawmakers are torn between cheap global specialization and costly domestic manufacturing of critical semiconductors and medicines.',
    prompt: 'Explain comparative advantage in accessible terms, then explain why geopolitical shocks complicate pure efficiency optimization—all under two minutes.',
    audiencePrompts: {
      'general-public': 'Explain why countries specialize even when one could make everything, using an intuitive partnership example, then explain the risk when crises hit.',
      'university-students': 'Contrast Ricardian opportunity-cost gains from trade with concentration risk and strategic industrial redundancy.',
      'subject-specialists': 'Reconcile Ricardo-Viner factor specificity and efficiency frontiers with endogenous geopolitical tail-risk pricing in critical supply chains.'
    },
    objectives: [
      'Clarify opportunity cost rather than absolute skill',
      'Integrate efficiency and resilience without ideological oversimplification',
      'Keep transitions razor-sharp within a two-minute brief',
      'Calibrate register cleanly for the target listener'
    ],
    turns: [],
    followUps: [],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability'],
    registerProfile: 'explanatory',
    expectedConcepts: ['opportunity', 'specialize', 'cost', 'resilience', 'shock', 'efficiency', 'balance'],
    suggestedDuration: 120,
    prepTime: 25,
    vocabularySupport: ['opportunity cost', 'specialize', 'redundancy', 'vulnerability']
  }
];

