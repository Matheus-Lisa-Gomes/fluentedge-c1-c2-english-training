/**
 * FluentEdge Communication Lab — Persuasion & Rhetoric Scenario Bank
 * 15 Scenarios (8 C1 Advanced + 7 C2 Proficiency)
 * Category: 'persuasion-rhetoric'
 * Trains learners WHEN and WHY to deploy Concession, Qualification, Reframing,
 * Diplomatic Disagreement, Synthesis, and Evidence-Based Persuasion.
 */

export const COMM_PERSUASION = [
  // ── C1 ADVANCED (8 Scenarios) ────────────────────────────────────────────
  {
    id: 'persuasion_c1_001',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'workplace-policy',
    subCategory: 'Proposal Persuasion',
    title: 'Winning Executive Backing for a 4-Day Deep-Work Pilot',
    role: 'Operations Strategy Lead',
    context: 'You are pitching a 90-day pilot for compressed four-day workweeks to skeptical finance executives worried about client responsiveness.',
    prompt: 'Present your pilot proposal using a clear concession to operational risks, qualified scope boundaries, and measurable outcome metrics.',
    rhetoricalStrategies: ['Concession', 'Qualification', 'Evidence-Based Persuasion'],
    objectives: [
      'Concede upfront where continuous coverage genuinely matters',
      'Qualify the proposal as a reversible, metric-gated trial rather than a permanent mandate',
      'Reframe hours worked around measurable output and retention savings',
      'Respond calmly to skeptic pushback without exaggerating claims'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'CFO Skepticism',
        prompt: 'The CFO objects: "Clients pay us for five-day availability. If key account managers are offline on Fridays, won’t competitors win deals on responsiveness alone?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Success Threshold',
        prompt: 'The COO asks: "Suppose productivity stays flat after two months, neither rising nor falling. Under what clear criteria would you extend versus terminate the pilot?"'
      }
    ],
    followUps: [
      'The CFO objects: "Clients pay us for five-day availability. If key account managers are offline on Fridays, won’t competitors win deals on responsiveness alone?"',
      'The COO asks: "Suppose productivity stays flat after two months, neither rising nor falling. Under what clear criteria would you extend versus terminate the pilot?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['pilot', 'coverage', 'metric', 'output', 'reversible', 'concede', 'retention'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['pilot', 'staggered', 'benchmark', 'conditional']
  },
  {
    id: 'persuasion_c1_002',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'urban-policy',
    subCategory: 'Emotional Objection Handling',
    title: 'De-escalating Opposition to Pedestrian-Only Historic Streets',
    role: 'City Mobility Coordinator',
    context: 'At a tense neighborhood town hall, small shopkeepers shout that banning cars from Market Street will ruin their livelihoods within months.',
    prompt: 'Respond to store owners’ fears by validating their stake empathetically, reframing the debate around foot-traffic survival, and offering concrete transition support.',
    rhetoricalStrategies: ['Concession', 'Reframing', 'Evidence-Based Persuasion'],
    objectives: [
      'Validate legitimate fears about delivery access and initial disruption',
      'Reframe street access from passing cars to dwelling pedestrians',
      'Cite comparable empirical case studies cautiously without patronizing locals',
      'Avoid combative or dismissive phrasing under emotional pressure'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Emotionally Charged Store Owner',
        prompt: 'A bakery owner interrupts angrily: "Consultants don’t pay my rent! My elderly customers drive right up to my door—take away parking and you close my family business!"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Compromise Request',
        prompt: 'A neighborhood association rep asks: "Would you support keeping early-morning delivery windows and adjacent disability parking bays before making the change permanent?"'
      }
    ],
    followUps: [
      'A bakery owner interrupts angrily: "Consultants don’t pay my rent! My elderly customers drive right up to my door—take away parking and you close my family business!"',
      'A neighborhood association rep asks: "Would you support keeping early-morning delivery windows and adjacent disability parking bays before making the change permanent?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['accessibility', 'foot-traffic', 'delivery', 'concern', 'transition', 'evidence'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['livelihood', 'compromise', 'dwell time', 'reassurance']
  },
  {
    id: 'persuasion_c1_003',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'education',
    subCategory: 'Defending Controversial Position',
    title: 'Curbing Smartphone Distraction in Secondary Schools',
    role: 'School Board Trustee',
    context: 'Parents and teachers are split over whether to mandate locked pouches for student phones throughout the school day.',
    prompt: 'Make a persuasive case for bell-to-bell phone-free classrooms while acknowledging parental safety concerns and qualifying exceptions cleanly.',
    rhetoricalStrategies: ['Concession', 'Qualification', 'Diplomatic Disagreement'],
    objectives: [
      'Acknowledge parents’ need for emergency contact without ridiculing it',
      'Qualify medical or accessibility exemptions explicitly',
      'Persuade using attention-fragmentation and social-equity evidence',
      'Disagree diplomatically with "teach digital self-control on their own" claims'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Parent Representative',
        prompt: 'A parent argues: "Locking phones away creates anxiety during emergencies and deprives teens of practice managing distractions responsibly before college."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Teacher Union Question',
        prompt: 'A teacher asks: "How do we enforce this consistently without turning classroom teachers into full-time phone police?"'
      }
    ],
    followUps: [
      'A parent argues: "Locking phones away creates anxiety during emergencies and deprives teens of practice managing distractions responsibly before college."',
      'A teacher asks: "How do we enforce this consistently without turning classroom teachers into full-time phone police?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['attention', 'emergency', 'exemption', 'enforcement', 'focus', 'concede'],
    suggestedDuration: 180,
    prepTime: 20,
    vocabularySupport: ['attention span', 'exemption', 'proportional', 'consistent']
  },
  {
    id: 'persuasion_c1_004',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'sustainability',
    subCategory: 'Negotiating Competing Interests',
    title: 'Aligning Sales and Sustainability Teams on Greener Packaging',
    role: 'Product Packaging Manager',
    context: 'Switching to compostable packaging cuts plastic waste by 60%, but raises unit costs by 4%—which the Sales VP fears will hurt quarterly competitiveness.',
    prompt: 'Persuade both Marketing and Finance toward a phased packaging transition by balancing brand upside with cost containment.',
    rhetoricalStrategies: ['Synthesis', 'Concession', 'Reframing'],
    objectives: [
      'Recognize Sales’ margin pressure explicitly before pitching upside',
      'Reframe cost as customer retention and upcoming regulatory compliance',
      'Synthesize an incremental rollout targeting flagship SKUs first',
      'Handle price-elasticity pushback pragmatically'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'VP of Sales Pushback',
        prompt: 'The Sales VP pushes back: "Consumers claim they want green packaging in surveys, yet at checkout they still pick whichever option is 50 cents cheaper."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Supply Chain Caveat',
        prompt: 'Operations adds: "If compostable materials spoil faster in humid warehouses, our returns could wipe out any environmental gain. How do we prevent that?"'
      }
    ],
    followUps: [
      'The Sales VP pushes back: "Consumers claim they want green packaging in surveys, yet at checkout they still pick whichever option is 50 cents cheaper."',
      'Operations adds: "If compostable materials spoil faster in humid warehouses, our returns could wipe out any environmental gain. How do we prevent that?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['margin', 'phased', 'regulation', 'spoilage', 'synthesis', 'trade-off'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['unit cost', 'phased rollout', 'differentiate', 'shelf life']
  },
  {
    id: 'persuasion_c1_005',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'critique',
    subCategory: 'Identifying Argument Weaknesses',
    title: 'Critiquing a Flawed "Return-to-Office Boosts Culture" Memo',
    role: 'People Analytics Lead',
    context: 'Leadership circulated a memo claiming five-day office attendance guarantees innovation based solely on a single survey at one peer firm.',
    prompt: 'Diplomatically expose the logical gaps in the memo—correlation vs. causation and survivor bias—while proposing a stronger hybrid model.',
    rhetoricalStrategies: ['Diplomatic Disagreement', 'Qualification', 'Evidence-Based Persuasion'],
    objectives: [
      'Acknowledge what in-person mentorship genuinely achieves',
      'Pinpoint methodological weaknesses politely without humiliating the author',
      'Distinguish intentional collaboration days from commuting for solo calls',
      'Propose structured anchor days as a constructive alternative'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Author Defensiveness',
        prompt: 'The memo’s sponsor replies stiffly: "Are you suggesting senior executives’ decades of observing office energy mean nothing without a statistical study?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Alternative Request',
        prompt: 'The CEO asks: "Fine—if a blanket five-day rule is blunt, what concrete hybrid rule actually preserves onboarding for new hires?"'
      }
    ],
    followUps: [
      'The memo’s sponsor replies stiffly: "Are you suggesting senior executives’ decades of observing office energy mean nothing without a statistical study?"',
      'The CEO asks: "Fine—if a blanket five-day rule is blunt, what concrete hybrid rule actually preserves onboarding for new hires?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['correlation', 'mentorship', 'anchor', 'evidence', 'observation', 'attrition'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['anecdotal', 'anchor days', 'intentional', 'nuance']
  },
  {
    id: 'persuasion_c1_006',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'healthcare',
    subCategory: 'Proposal Persuasion',
    title: 'Funding Preventive Community Clinics Over Hospital Expansion',
    role: 'Public Health Strategist',
    context: 'A regional budget committee prefers funding shiny new hospital wings rather than neighborhood diabetes and blood-pressure clinics.',
    prompt: 'Persuade committee members to reallocate 20% of capital toward preventive clinics by reframing short-term visibility against downstream emergency costs.',
    rhetoricalStrategies: ['Reframing', 'Evidence-Based Persuasion', 'Concession'],
    objectives: [
      'Concede the urgency of emergency bed capacity right now',
      'Reframe prevention as protecting existing hospital capacity from overload',
      'Ground claims in downstream hospital admission reductions',
      'Present a balanced funding split rather than an all-or-nothing stance'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Immediate Crisis Objection',
        prompt: 'A councilmember objects: "Ambulances are waiting outside ERs today. Preventive clinics take five years to show impact—how do I defend shifting funds now?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Accountability Follow-Up',
        prompt: 'The chair asks: "What 12-month milestone would prove those community clinics are genuinely relieving ER pressure?"'
      }
    ],
    followUps: [
      'A councilmember objects: "Ambulances are waiting outside ERs today. Preventive clinics take five years to show impact—how do I defend shifting funds now?"',
      'The chair asks: "What 12-month milestone would prove those community clinics are genuinely relieving ER pressure?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['preventive', 'capacity', 'readmission', 'split', 'milestone', 'downstream'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['downstream', 'reallocate', 'triage', 'readmission']
  },
  {
    id: 'persuasion_c1_007',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'tech-governance',
    subCategory: 'Diplomatic Disagreement',
    title: 'Slowing Down an Unaudited Automated Hiring Rollout',
    role: 'Talent Governance Lead',
    context: 'Recruiting leadership wants to deploy an off-the-shelf AI video-screening vendor next Monday to cut screening backlogs by half.',
    prompt: 'Persuade leadership to insert a four-week bias audit before launch—using concession, legal-risk framing, and a fast validation path.',
    rhetoricalStrategies: ['Concession', 'Reframing', 'Qualification'],
    objectives: [
      'Affirm the recruiting team’s crushing workload and speed goal',
      'Reframe a four-week audit as liability insurance rather than red tape',
      'Qualify a parallel manual-check pilot so screening doesn’t stall',
      'Respond constructively to commercial urgency'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Hiring Manager Urgency',
        prompt: 'The VP of Talent pushes back: "The vendor assured us their model was trained fairly, and we have 40 open engineering roles waiting right now."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Scope Negotiation',
        prompt: 'Legal asks: "Could we limit the tool strictly to scheduling and keyword matching this month while auditing scoring separately?"'
      }
    ],
    followUps: [
      'The VP of Talent pushes back: "The vendor assured us their model was trained fairly, and we have 40 open engineering roles waiting right now."',
      'Legal asks: "Could we limit the tool strictly to scheduling and keyword matching this month while auditing scoring separately?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['backlog', 'audit', 'bias', 'parallel', 'vendor', 'liability', 'safe'],
    suggestedDuration: 180,
    prepTime: 20,
    vocabularySupport: ['disparate impact', 'safeguard', 'expedite', 'shadow mode']
  },
  {
    id: 'persuasion_c1_008',
    category: 'persuasion-rhetoric',
    level: 'C1',
    domain: 'culture-research',
    subCategory: 'Proposal Persuasion',
    title: 'Convincing Donors to Fund Basic Curiosity Science Alongside Applied Tech',
    role: 'Research Foundation Director',
    context: 'Philanthropists want every research grant tied to a commercial product within three years, squeezing out foundational curiosity-driven inquiry.',
    prompt: 'Make a persuasive case for dedicating 30% of grant capital to foundational research by tracing historical breakthroughs without dismissing applied urgency.',
    rhetoricalStrategies: ['Synthesis', 'Evidence-Based Persuasion', 'Reframing'],
    objectives: [
      'Honor donors’ desire for measurable human impact',
      'Illustrate how applied breakthroughs depend on earlier basic science',
      'Propose a balanced 70/30 portfolio synthesis',
      'Counter "unproductive ivory-tower spending" critiques crisply'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Impact-First Donor',
        prompt: 'A major donor replies: "Taxpayers and charities fund real cures, not open-ended papers nobody reads for twenty years."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Portfolio Governance',
        prompt: 'Another trustee asks: "How do you prevent long-horizon basic grants from turning into zero-accountability slush funds?"'
      }
    ],
    followUps: [
      'A major donor replies: "Taxpayers and charities fund real cures, not open-ended papers nobody reads for twenty years."',
      'Another trustee asks: "How do you prevent long-horizon basic grants from turning into zero-accountability slush funds?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['foundational', 'applied', 'pipeline', 'portfolio', 'peer-review', 'long-term'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['pipeline', 'serendipity', 'portfolio', 'stewardship']
  },

  // ── C2 PROFICIENCY (7 Scenarios) ─────────────────────────────────────────
  {
    id: 'persuasion_c2_001',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'policy-philosophy',
    subCategory: 'Defending Controversial Position',
    title: 'Reforming Congestion Pricing Amid Cost-of-Living Anger',
    role: 'Metropolitan Transport Commissioner',
    context: 'A proposed peak-hour congestion charge in the inner city faces fierce backlash from outer-suburb commuters who feel unfairly taxed.',
    prompt: 'Defend congestion pricing with strategic concessions (targeted rebates and transit earmarks) while reframing invisible car subsidies honestly.',
    rhetoricalStrategies: ['Concession', 'Reframing', 'Synthesis'],
    objectives: [
      'Acknowledge regressive impact on low-wage shift commuters upfront',
      'Reframe congested roads as an unpriced bottleneck harming emergency and bus riders alike',
      'Tie every revenue dollar transparently to outer-ring transit alternatives',
      'Handle populist fairness objections with measured intellectual rigor'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Shift-Worker Equity Critique',
        prompt: 'A transit critic challenges you: "Wealthy executives expense the fee effortlessly while night-shift nurses with no rail link pay an extra $15 a day. Isn’t this deeply regressive?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Political Sequencing',
        prompt: 'A council chair presses: "Shouldn’t we build the extra outer-ring rail lines first before charging a single driver?"'
      }
    ],
    followUps: [
      'A transit critic challenges you: "Wealthy executives expense the fee effortlessly while night-shift nurses with no rail link pay an extra $15 a day. Isn’t this deeply regressive?"',
      'A council chair presses: "Shouldn’t we build the extra outer-ring rail lines first before charging a single driver?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['regressive', 'exemption', 'earmark', 'transit', 'congestion', 'sequencing'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['regressive', 'hypothecate', 'carve-out', 'throughput']
  },
  {
    id: 'persuasion_c2_002',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'corporate-governance',
    subCategory: 'Negotiating Competing Interests',
    title: 'Reconciling Short-Term Margins with Decarbonization Capex',
    role: 'Chief Strategy Officer',
    context: 'Activist investors demand immediate share buybacks, while institutional pension funds threaten divestment unless heavy manufacturing emissions fall 40% by 2030.',
    prompt: 'Deliver a unifying board argument that synthesizes capital discipline with phased decarbonization investments.',
    rhetoricalStrategies: ['Synthesis', 'Qualification', 'Evidence-Based Persuasion'],
    objectives: [
      'Validate shareholders’ intolerance for bloated, low-return capital projects',
      'Reframe carbon transition capex as avoiding future border-tariff and stranded-asset write-downs',
      'Qualify stage-gated capital tranches tied to energy-cost savings',
      'Bridge opposing investor horizons cleanly'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Activist Investor Pressure',
        prompt: 'The activist fund partner interrupts: "Your 2030 climate narrative assumes carbon prices rise smoothly. What if regulators reverse policy and rivals undercut you with cheaper fossil power?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Pension Fund Condition',
        prompt: 'The pension trustee counters: "Stage-gating sounds like a convenient loophole to delay cuts indefinitely. What binding covenant will you sign today?"'
      }
    ],
    followUps: [
      'The activist fund partner interrupts: "Your 2030 climate narrative assumes carbon prices rise smoothly. What if regulators reverse policy and rivals undercut you with cheaper fossil power?"',
      'The pension trustee counters: "Stage-gating sounds like a convenient loophole to delay cuts indefinitely. What binding covenant will you sign today?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'executive',
    expectedConcepts: ['stranded', 'stage-gate', 'hedge', 'tariff', 'covenant', 'horizon'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['stranded asset', 'stage-gated', 'covenant', 'hedge']
  },
  {
    id: 'persuasion_c2_003',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'law-ethics',
    subCategory: 'Identifying Argument Weaknesses',
    title: 'Challenging "Nothing to Hide" Arguments on Mass Biometric Surveillance',
    role: 'Civil Liberties Counsel',
    context: 'A parliamentary committee chair argues that citywide facial recognition cameras threaten only criminals because honest citizens have nothing to hide.',
    prompt: 'Dismantle the "nothing to hide" fallacy respectfully—distinguishing privacy from secrecy and highlighting mission creep and false-positive asymmetry.',
    rhetoricalStrategies: ['Reframing', 'Diplomatic Disagreement', 'Concession'],
    objectives: [
      'Concede the legitimate duty to investigate violent crime',
      'Reframe privacy as democratic boundary-setting rather than personal guilt',
      'Pinpoint statistical base-rate errors and chilling effects on lawful dissent',
      'Offer narrow warrant-based alternatives instead of blanket opposition'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Committee Chair Challenge',
        prompt: 'The chair asks pointedly: "If false matches are always reviewed by a human officer before any arrest, doesn’t that eliminate algorithmic error?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Public Safety Press',
        prompt: 'Another MP asks: "Would you ban facial recognition even in narrow post-attack forensic searches for abducted children or terror suspects?"'
      }
    ],
    followUps: [
      'The chair asks pointedly: "If false matches are always reviewed by a human officer before any arrest, doesn’t that eliminate algorithmic error?"',
      'Another MP asks: "Would you ban facial recognition even in narrow post-attack forensic searches for abducted children or terror suspects?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'formal',
    expectedConcepts: ['automation-bias', 'chilling', 'warrant', 'base-rate', 'retrospective', 'mission-creep'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['chilling effect', 'mission creep', 'automation bias', 'proportionality']
  },
  {
    id: 'persuasion_c2_004',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'media-society',
    subCategory: 'Emotional Objection Handling',
    title: 'Defending Nuanced Editorial Standards Against Outrage Culture',
    role: 'Editor-in-Chief',
    context: 'After publishing a deeply reported piece examining mixed outcomes of a popular social reform, readers accuse your newsroom of "betraying vulnerable groups."',
    prompt: 'Respond to passionate readers and staff by upholding journalistic independence while acknowledging historical harms that fuel distrust.',
    rhetoricalStrategies: ['Concession', 'Reframing', 'Qualification'],
    objectives: [
      'Validate why marginalized readers scrutinize framing skeptically',
      'Reframe rigorous empirical critique as essential for durable reform rather than hostility',
      'Distinguish false equivalence from honest reporting of policy trade-offs',
      'Commit to concrete editorial accountability where gaps exist'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Newsroom Town Hall Pushback',
        prompt: 'A junior reporter challenges you: "By highlighting flaws in the pilot program right now, aren’t we handing ammunition to bad-faith critics who want the entire safety net dismantled?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Editorial Safeguard',
        prompt: 'A senior editor asks: "How do we ensure skeptical reporting includes affected voices without softening uncomfortable findings?"'
      }
    ],
    followUps: [
      'A junior reporter challenges you: "By highlighting flaws in the pilot program right now, aren’t we handing ammunition to bad-faith critics who want the entire safety net dismantled?"',
      'A senior editor asks: "How do we ensure skeptical reporting includes affected voices without softening uncomfortable findings?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['credibility', 'false-equivalence', 'reform', 'evidence', 'scrutiny', 'integrity'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['false equivalence', 'credibility', 'good-faith', 'accountability']
  },
  {
    id: 'persuasion_c2_005',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'higher-education',
    subCategory: 'Proposal Persuasion',
    title: 'Overhauling Graded Exams in Favor of Oral Defenses in the AI Era',
    role: 'Dean of Undergraduate Studies',
    context: 'Faculty resist replacing take-home essays with oral capstone defenses, citing massive grading workloads and student speaking anxiety.',
    prompt: 'Persuade conservative faculty committees to adopt hybrid oral verification using phased sampling, rubric safeguards, and labor-neutral trade-offs.',
    rhetoricalStrategies: ['Concession', 'Qualification', 'Synthesis'],
    objectives: [
      'Acknowledge faculty time constraints and introverted-student equity worries sincerely',
      'Qualify random audit sampling and structured scaffolds to cap workload and anxiety',
      'Synthesize written drafting fluency with brief live conceptual defense',
      'Respond empathetically to departmental skepticism'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Equity & Workload Objection',
        prompt: 'A literature professor warns: "Oral exams privilege confident extroverts and native speakers while penalizing thoughtful students who compose slowly. Plus, who pays for 400 individual vivas?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Pilot Design Inquiry',
        prompt: 'The senate chair asks: "If we trial this in upper-division seminars first, what single structural guard keeps it fair and budget-neutral?"'
      }
    ],
    followUps: [
      'A literature professor warns: "Oral exams privilege confident extroverts and native speakers while penalizing thoughtful students who compose slowly. Plus, who pays for 400 individual vivas?"',
      'The senate chair asks: "If we trial this in upper-division seminars first, what single structural guard keeps it fair and budget-neutral?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['workload', 'anxiety', 'rubric', 'sampling', 'extrovert', 'scaffold'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['labor-neutral', 'viva', 'scaffolding', 'calibration']
  },
  {
    id: 'persuasion_c2_006',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'international-policy',
    subCategory: 'Negotiating Competing Interests',
    title: 'Mediating Open-Weights AI Release Standards Between Safety Hawks and Open-Source Labs',
    role: 'Multilateral Standards Mediator',
    context: 'One coalition demands an immediate ban on releasing open model weights above a compute cap; open-science labs insist closed monopolies are far more dangerous.',
    prompt: 'Propose a credible middle-ground governance doctrine synthesizing pre-release red-teaming with open academic auditability.',
    rhetoricalStrategies: ['Synthesis', 'Concession', 'Diplomatic Disagreement'],
    objectives: [
      'Grant the core asymmetry: open weights cannot be recalled once leaked',
      'Grant open science’s warning about unaccountable corporate capture',
      'Synthesize capability-threshold gating rather than blanket openness or secrecy',
      'Navigate fierce cross-examination from both camps'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Safety Hawk Intervention',
        prompt: 'A biosecurity advisor insists: "Thresholds don’t protect against fine-tuning that strips safety guardrails off a mid-sized open model in hours."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Open-Science Counter',
        prompt: 'An open-weights researcher counters: "Who decides which independent labs count as "vetted" without entrenching incumbent giants?"'
      }
    ],
    followUps: [
      'A biosecurity advisor insists: "Thresholds don’t protect against fine-tuning that strips safety guardrails off a mid-sized open model in hours."',
      'An open-weights researcher counters: "Who decides which independent labs count as "vetted" without entrenching incumbent giants?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['irreversible', 'threshold', 'vetted', 'monopoly', 'fine-tuning', 'audit'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['irreversible', 'entrench', 'capability-gated', 'red-teaming']
  },
  {
    id: 'persuasion_c2_007',
    category: 'persuasion-rhetoric',
    level: 'C2',
    domain: 'healthcare-ethics',
    subCategory: 'Defending Controversial Position',
    title: 'Persuading Reluctant Clinicians to Share Uncertainty Honestly with Patients',
    role: 'Medical Communication Director',
    context: 'Many physicians worry that admitting diagnostic uncertainty or probability ranges erodes patient confidence and invites malpractice fear.',
    prompt: 'Argue persuasively that structured, empathetic transparency about uncertainty strengthens trust when paired with clear contingency plans.',
    rhetoricalStrategies: ['Concession', 'Reframing', 'Evidence-Based Persuasion'],
    objectives: [
      'Acknowledge time-pressured clinics and defensive-medicine pressures',
      'Reframe honest probability framing as shared decision-making rather than weakness',
      'Contrast vague helplessness with structured "knowns, unknowns, and watch-for signs"',
      'Address patient-anxiety counterarguments with clinical sensitivity'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Senior Physician Skepticism',
        prompt: 'A veteran surgeon counters: "Anxious patients come to us for decisive reassurance, not statistical odds. Doesn’t highlighting ambiguity undermine placebo healing and adherence?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Practical Protocol Question',
        prompt: 'A resident asks: "How can we frame uncertain test results in under ninety seconds without sounding unprepared?"'
      }
    ],
    followUps: [
      'A veteran surgeon counters: "Anxious patients come to us for decisive reassurance, not statistical odds. Doesn’t highlighting ambiguity undermine placebo healing and adherence?"',
      'A resident asks: "How can we frame uncertain test results in under ninety seconds without sounding unprepared?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['uncertainty', 'trust', 'plan', 'contingency', 'transparency', 'reassurance'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['calibrated', 'shared decision', 'contingent', 'reassurance']
  }
];

