/**
 * FluentEdge Communication Lab — Professional Communication Scenario Bank
 * 15 Scenarios (8 C1 Advanced + 7 C2 Proficiency)
 * Category: 'professional-communication'
 */

export const COMM_PROFESSIONAL = [
  // ── C1 ADVANCED (8 Scenarios) ────────────────────────────────────────────
  {
    id: 'professional_c1_001',
    category: 'professional-communication',
    level: 'C1',
    domain: 'project-management',
    subCategory: 'Project Discussions',
    title: 'Defending an Ambitious Project Deadline',
    role: 'Project Delivery Lead',
    context: 'You are attending a cross-functional project meeting before a major product release. A senior colleague argues that the proposed six-week deadline is completely unrealistic.',
    prompt: 'Explain why you believe the deadline can be achieved, acknowledge the genuine delivery risks, and propose a concrete contingency plan.',
    objectives: [
      'Maintain a calm, collaborative professional register',
      'Justify feasibility with scope or milestone logic',
      'Acknowledge real risks without sounding defensive',
      'Present a clear contingency trigger and fallback'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Colleague Objection',
        prompt: 'Your colleague replies: "Even if the core build finishes on time, QA testing always uncovers integration bugs in the final week. Why should we risk a broken launch?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Sponsor Question',
        prompt: 'The department sponsor asks: "What exact scope item would you cut first if an unexpected blocker hits in week four?"'
      }
    ],
    followUps: [
      'Your colleague replies: "Even if the core build finishes on time, QA testing always uncovers integration bugs in the final week. Why should we risk a broken launch?"',
      'The department sponsor asks: "What exact scope item would you cut first if an unexpected blocker hits in week four?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['deadline', 'risk', 'contingency', 'scope', 'testing', 'milestone'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['contingency', 'mitigate', 'deliverable', 'feasible']
  },
  {
    id: 'professional_c1_002',
    category: 'professional-communication',
    level: 'C1',
    domain: 'leadership',
    subCategory: 'Workplace Feedback',
    title: 'Delivering Constructive Feedback to a High Performer',
    role: 'Engineering Team Manager',
    context: 'A talented senior teammate consistently delivers strong technical work, but routinely interrupts junior colleagues during design reviews, causing them to withdraw.',
    prompt: 'Conduct the opening of a private 1-on-1 feedback conversation that affirms their value while clearly addressing the behavioral impact and agreeing on change.',
    objectives: [
      'Use non-accusatory, behavior-focused language',
      'Separate personal intent from team impact',
      'Invite the colleague’s perspective diplomatically',
      'Establish concrete next-step expectations'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Defensive Reaction',
        prompt: 'The colleague responds defensively: "I only jump in because meetings drag on and junior folks miss obvious edge cases. Are you saying I shouldn’t point out flaws?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Practical Alignment',
        prompt: 'They ask: "Okay, what specifically do you want me to do differently in tomorrow’s architecture review?"'
      }
    ],
    followUps: [
      'The colleague responds defensively: "I only jump in because meetings drag on and junior folks miss obvious edge cases. Are you saying I shouldn’t point out flaws?"',
      'They ask: "Okay, what specifically do you want me to do differently in tomorrow’s architecture review?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['feedback', 'impact', 'inclusive', 'mentoring', 'behavior', 'meeting'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['constructive', 'alienate', 'facilitate', 'alignment']
  },
  {
    id: 'professional_c1_003',
    category: 'professional-communication',
    level: 'C1',
    domain: 'negotiation',
    subCategory: 'Negotiations',
    title: 'Negotiating Scope Creep with a Key Client',
    role: 'Client Solutions Architect',
    context: 'Midway through a fixed-price consulting engagement, the client requests three custom analytics dashboards that were explicitly outside the signed Statement of Work.',
    prompt: 'Respond diplomatically to the client’s request: protect project boundaries and team capacity while preserving goodwill and offering structured options.',
    objectives: [
      'Validate the client’s underlying business need',
      'Clarify contractual boundaries without sounding rigid',
      'Offer tiered alternatives (Phase 2 or trade-off swap)',
      'Guide toward a clear commercial decision'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Client Pushback',
        prompt: 'The client pushes back: "We’ve already committed to showing those dashboards to our board next month, and frankly we assumed reporting was part of a full platform rollout."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Resolution Check',
        prompt: 'The client asks: "If we can’t wait for Phase 2, what can you deliver before the board meeting without doubling our budget?"'
      }
    ],
    followUps: [
      'The client pushes back: "We’ve already committed to showing those dashboards to our board next month, and frankly we assumed reporting was part of a full platform rollout."',
      'The client asks: "If we can’t wait for Phase 2, what can you deliver before the board meeting without doubling our budget?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['scope', 'timeline', 'budget', 'trade-off', 'option', 'prioritize'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['ramifications', 'viable', 'compromise', 'allocate']
  },
  {
    id: 'professional_c1_004',
    category: 'professional-communication',
    level: 'C1',
    domain: 'career',
    subCategory: 'Job Interviews',
    title: 'Explaining a Major Project Failure in a Senior Interview',
    role: 'Senior Candidate',
    context: 'You are in a final-round panel interview for a senior leadership position. The hiring director asks about a time a project you led missed its target.',
    prompt: 'Describe a realistic professional setback, take appropriate ownership without deflecting blame, explain what you diagnosed, and show what systemic change you implemented afterward.',
    objectives: [
      'Structure the narrative concisely (context, action, lesson)',
      'Demonstrate accountability without self-sabotage',
      'Articulate concrete operational lessons',
      'Connect those lessons to the target role'
    ],
    turns: [
      {
        id: 't1',
        type: 'follow-up',
        label: 'Interviewer Probe',
        prompt: 'The interviewer probes: "Looking back, what early warning signal did you miss—and why didn’t anyone flag it sooner?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Transferability Question',
        prompt: 'They ask: "How would you apply that lesson in your first 60 days here if you noticed similar optimism bias on our team?"'
      }
    ],
    followUps: [
      'The interviewer probes: "Looking back, what early warning signal did you miss—and why didn’t anyone flag it sooner?"',
      'They ask: "How would you apply that lesson in your first 60 days here if you noticed similar optimism bias on our team?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['ownership', 'lesson', 'warning', 'process', 'stakeholders', 'change'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['accountability', 'oversight', 'remediate', 'retrospective']
  },
  {
    id: 'professional_c1_005',
    category: 'professional-communication',
    level: 'C1',
    domain: 'operations',
    subCategory: 'Conflict Resolution',
    title: 'Resolving a Priority Conflict Between Product and Security',
    role: 'Cross-Team Mediator',
    context: 'Product wants to ship an AI onboarding feature Friday to hit quarterly growth targets; Security wants a two-week delay for penetration testing and PII audit.',
    prompt: 'Facilitate a constructive resolution between both leads that respects security compliance while addressing product’s commercial urgency.',
    objectives: [
      'Acknowledge both teams’ legitimate mandates',
      'Reframe the binary ship-vs-delay deadlock',
      'Propose risk-tiered rollout options (feature flag, limited beta)',
      'Define clear sign-off ownership'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Security Objection',
        prompt: 'The Security Lead objects: "Even a limited beta exposes live customer PII if authentication tokens aren’t audited first. Who signs off on that residual risk?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Product Question',
        prompt: 'The Product Lead asks: "What’s the fastest compliant compromise we can communicate to sales leadership today?"'
      }
    ],
    followUps: [
      'The Security Lead objects: "Even a limited beta exposes live customer PII if authentication tokens aren’t audited first. Who signs off on that residual risk?"',
      'The Product Lead asks: "What’s the fastest compliant compromise we can communicate to sales leadership today?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['security', 'release', 'risk', 'compromise', 'audit', 'stakeholders'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['consensus', 'mitigation', 'compliant', 'expedite']
  },
  {
    id: 'professional_c1_006',
    category: 'professional-communication',
    level: 'C1',
    domain: 'communication',
    subCategory: 'Presentations',
    title: 'Executive Briefing on Rising Cloud Infrastructure Costs',
    role: 'Platform Engineering Lead',
    context: 'You are presenting a 2-minute quarterly briefing to non-technical finance executives after cloud spending rose 28% above forecast.',
    prompt: 'Explain why infrastructure costs increased in clear business terms, separate healthy growth drivers from avoidable waste, and present your optimization roadmap.',
    objectives: [
      'Translate technical spend drivers into business metrics',
      'Maintain calm credibility under financial scrutiny',
      'Distinguish demand growth from inefficiency',
      'Commit to measurable savings targets'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'CFO Challenge',
        prompt: 'The CFO interrupts: "If customer revenue only grew 11%, why did cloud spend jump 28%? Isn’t this just weak engineering discipline?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Timeline Probe',
        prompt: 'They follow up: "How quickly will those savings materialize on next quarter’s balance sheet without slowing customer-facing reliability?"'
      }
    ],
    followUps: [
      'The CFO interrupts: "If customer revenue only grew 11%, why did cloud spend jump 28%? Isn’t this just weak engineering discipline?"',
      'They follow up: "How quickly will those savings materialize on next quarter’s balance sheet without slowing customer-facing reliability?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['cost', 'revenue', 'efficiency', 'forecast', 'reliability', 'savings'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['disproportionate', 'optimize', 'governance', 'trajectory']
  },
  {
    id: 'professional_c1_007',
    category: 'professional-communication',
    level: 'C1',
    domain: 'collaboration',
    subCategory: 'Professional Disagreements',
    title: 'Challenging a VP’s Unverified Market Assumption',
    role: 'Senior Product Analyst',
    context: 'During a strategy planning meeting, a Vice President proposes pivoting the entire roadmap toward enterprise clients based on two anecdotal sales calls, contradicting retention data.',
    prompt: 'Disagree respectfully with the VP’s proposal using empirical evidence, validate their strategic intent, and recommend a lower-risk validation step.',
    objectives: [
      'Disagree upward tactfully without undermining authority',
      'Anchor objections in customer data rather than ego',
      'Propose a fast, testable pilot instead of an all-in pivot',
      'Maintain constructive meeting momentum'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'VP Pushback',
        prompt: 'The VP replies: "Data always lags behind where the market is heading. If we wait for perfect statistical proof, competitors will take the enterprise accounts."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Alignment Check',
        prompt: 'They ask: "Design a two-week test we can run right now that satisfies both speed and your data concerns."'
      }
    ],
    followUps: [
      'The VP replies: "Data always lags behind where the market is heading. If we wait for perfect statistical proof, competitors will take the enterprise accounts."',
      'They ask: "Design a two-week test we can run right now that satisfies both speed and your data concerns."'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['evidence', 'assumption', 'enterprise', 'pilot', 'risk', 'validation'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['anecdotal', 'empirical', 'calibrate', 'viable']
  },
  {
    id: 'professional_c1_008',
    category: 'professional-communication',
    level: 'C1',
    domain: 'management',
    subCategory: 'Business Meetings',
    title: 'Running a Focused Alignment Meeting Across Time Zones',
    role: 'Distributed Operations Lead',
    context: 'Two regional teams (London and São Paulo) are duplicating work and missing handoffs because weekly syncs turn into unfocused status updates.',
    prompt: 'Open the alignment meeting by diagnosing the bottleneck neutrally, proposing a crisp async-plus-sync protocol, and securing mutual agreement.',
    objectives: [
      'Avoid blaming either regional office',
      'Articulate clear decision and handoff rules',
      'Respect time-zone equity',
      'Confirm measurable follow-through'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Team Concern',
        prompt: 'A lead from São Paulo says: "Whenever decisions move asynchronous, London finalizes them before our morning starts. How do we prevent being sidelined?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Governance Question',
        prompt: 'Someone asks: "What happens when an urgent blocker cannot wait for a 24-hour async review window?"'
      }
    ],
    followUps: [
      'A lead from São Paulo says: "Whenever decisions move asynchronous, London finalizes them before our morning starts. How do we prevent being sidelined?"',
      'Someone asks: "What happens when an urgent blocker cannot wait for a 24-hour async review window?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['handoff', 'time zone', 'async', 'protocol', 'alignment', 'escalation'],
    suggestedDuration: 180,
    prepTime: 20,
    vocabularySupport: ['asynchronous', 'bottleneck', 'equitable', 'escalation']
  },

  // ── C2 PROFICIENCY (7 Scenarios) ─────────────────────────────────────────
  {
    id: 'professional_c2_001',
    category: 'professional-communication',
    level: 'C2',
    domain: 'crisis-management',
    subCategory: 'Business Meetings',
    title: 'Board-Level Briefing After a Major Service Outage',
    role: 'VP of Reliability',
    context: 'A four-hour payment outage affected 18% of enterprise customers. You are briefing an anxious executive board that demands immediate accountability.',
    prompt: 'Deliver a composed executive briefing summarizing root cause without obscuring responsibility, detailing customer remediation, and defending a blameless structural fix over punitive scapegoating.',
    objectives: [
      'Project authoritative composure under executive pressure',
      'Separate immediate customer trust repair from systemic engineering prevention',
      'Reframe punitive impulses into accountable process reform',
      'Commit to verifiable governance milestones'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Board Pressure',
        prompt: 'A board director demands: "Someone deployed an unreviewed configuration change. Why shouldn’t the responsible engineer face formal disciplinary action to set a standard?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Client Retention Probe',
        prompt: 'The CEO asks: "Two flagship accounts are threatening to invoke SLA termination clauses this afternoon. What is your exact communication strategy for those calls?"'
      }
    ],
    followUps: [
      'A board director demands: "Someone deployed an unreviewed configuration change. Why shouldn’t the responsible engineer face formal disciplinary action to set a standard?"',
      'The CEO asks: "Two flagship accounts are threatening to invoke SLA termination clauses this afternoon. What is your exact communication strategy for those calls?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['outage', 'systemic', 'accountability', 'remediation', 'safeguard', 'trust'],
    suggestedDuration: 210,
    prepTime: 25,
    vocabularySupport: ['systemic', 'culpability', 'remediation', 'safeguard']
  },
  {
    id: 'professional_c2_002',
    category: 'professional-communication',
    level: 'C2',
    domain: 'negotiation',
    subCategory: 'Negotiations',
    title: 'Multi-Party Vendor Contract Renegotiation',
    role: 'Head of Strategic Procurement',
    context: 'A critical cloud AI vendor has announced a surprise 40% renewal price hike with 45 days’ notice. Switching immediately is costly, yet accepting sets an unsustainable precedent.',
    prompt: 'Open the renegotiation call with firm commercial leverage: acknowledge the partnership value, challenge the unilateral increase, and anchor multi-year or volume concessions.',
    objectives: [
      'Balance firmness with long-term relationship preservation',
      'Deploy strategic framing around predictability and switching options',
      'Handle pricing-tier counteroffers adroitly',
      'Secure interim protections'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Vendor Counter',
        prompt: 'The vendor’s VP of Sales says: "Our underlying GPU costs rose significantly—everyone across the market is paying this rate now, and frankly migrating off our API would cost you six months of engineering."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Concession Framing',
        prompt: 'They offer: "If you sign a three-year lock-in today, we can cap the increase at 22%. Does that work?"'
      }
    ],
    followUps: [
      'The vendor’s VP of Sales says: "Our underlying GPU costs rose significantly—everyone across the market is paying this rate now, and frankly migrating off our API would cost you six months of engineering."',
      'They offer: "If you sign a three-year lock-in today, we can cap the increase at 22%. Does that work?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['renewal', 'leverage', 'predictability', 'migration', 'cap', 'concession'],
    suggestedDuration: 210,
    prepTime: 25,
    vocabularySupport: ['unilateral', 'leverage', 'precedent', 'concession']
  },
  {
    id: 'professional_c2_003',
    category: 'professional-communication',
    level: 'C2',
    domain: 'ethics',
    subCategory: 'Professional Disagreements',
    title: 'Escalating an Ethical AI Concern Before Product Launch',
    role: 'Principal Applied Scientist',
    context: 'Pre-launch evaluation shows your company’s automated hiring screener exhibits subtle demographic bias against non-traditional career gaps, yet leadership wants to ship next week.',
    prompt: 'Present your concern to the executive committee with rigor and precision, framing compliance, reputational, and moral exposure while offering a viable remediation path.',
    objectives: [
      'Communicate technical bias metrics clearly to executives',
      'Avoid alarmist rhetoric while refusing to minimize risk',
      'Counter commercial-urgency arguments credibly',
      'Propose an actionable threshold for safe release'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Commercial Pushback',
        prompt: 'The Chief Revenue Officer argues: "Every human recruiter has unconscious bias too—our model is still more consistent than manual screening, and delaying costs us $2M in Q4 renewals."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Decision Gate',
        prompt: 'General Counsel asks: "What concrete threshold would give you sufficient confidence to sign off on a phased launch?"'
      }
    ],
    followUps: [
      'The Chief Revenue Officer argues: "Every human recruiter has unconscious bias too—our model is still more consistent than manual screening, and delaying costs us $2M in Q4 renewals."',
      'General Counsel asks: "What concrete threshold would give you sufficient confidence to sign off on a phased launch?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['bias', 'compliance', 'threshold', 'reputational', 'audit', 'remediation'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['disparity', 'reputational', 'threshold', 'substantiate']
  },
  {
    id: 'professional_c2_004',
    category: 'professional-communication',
    level: 'C2',
    domain: 'leadership',
    subCategory: 'Conflict Resolution',
    title: 'Mediating Post-Merger Cultural & Architectural Friction',
    role: 'Integration Director',
    context: 'Six months after an acquisition, the legacy engineering group resents top-down mandates while the acquiring platform team views legacy practices as undisciplined.',
    prompt: 'Address both leadership teams in a joint alignment session to defuse mutual stereotyping, establish shared engineering principles, and preserve high-value institutional knowledge.',
    objectives: [
      'Demonstrate balanced empathy for both organizational cultures',
      'Reframe conflict around customer outcomes rather than pride',
      'Handle pointed historical grievances tactfully',
      'Establish joint decision criteria'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Acquired Team Grievance',
        prompt: 'An acquired principal engineer says: "‘Shared standards’ always translates to rewriting our profitable stack in your framework while our domain expertise gets ignored."'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Acquiring Team Concern',
        prompt: 'The acquiring director counters: "Without unified deployment and security baselines, maintaining two architectures indefinitely doubles operational risk."'
      }
    ],
    followUps: [
      'An acquired principal engineer says: "‘Shared standards’ always translates to rewriting our profitable stack in your framework while our domain expertise gets ignored."',
      'The acquiring director counters: "Without unified deployment and security baselines, maintaining two architectures indefinitely doubles operational risk."'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['integration', 'autonomy', 'standards', 'expertise', 'risk', 'synthesis'],
    suggestedDuration: 210,
    prepTime: 25,
    vocabularySupport: ['autonomy', 'converge', 'alienation', 'pragmatic']
  },
  {
    id: 'professional_c2_005',
    category: 'professional-communication',
    level: 'C2',
    domain: 'career',
    subCategory: 'Job Interviews',
    title: 'Executive Panel: Leading Through Ambiguity and Reorganization',
    role: 'Director-Level Candidate',
    context: 'You are interviewing for a senior director role during a period of shifting strategy and tightening budgets.',
    prompt: 'Explain how you lead teams through strategic ambiguity—maintaining psychological safety, focus, and accountability when top-level priorities shift mid-quarter.',
    objectives: [
      'Articulate a mature leadership philosophy grounded in concrete practices',
      'Balance transparency with protecting team focus',
      'Respond crisply to skepticism about frequent pivots',
      'Demonstrate executive poise'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Panel Skepticism',
        prompt: 'A panelist challenges you: "Transparently sharing leadership uncertainty often just amplifies anxiety and triggers attrition. Wouldn’t it be better to shield teams until everything is finalized?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Resource Constraint',
        prompt: 'They ask: "How do you decide which ongoing initiatives to pause when executive priorities pivot without eroding morale among the owners of paused projects?"'
      }
    ],
    followUps: [
      'A panelist challenges you: "Transparently sharing leadership uncertainty often just amplifies anxiety and triggers attrition. Wouldn’t it be better to shield teams until everything is finalized?"',
      'They ask: "How do you decide which ongoing initiatives to pause when executive priorities pivot without eroding morale among the owners of paused projects?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['ambiguity', 'transparency', 'priorities', 'morale', 'focus', 'accountability'],
    suggestedDuration: 210,
    prepTime: 25,
    vocabularySupport: ['ambiguity', 'attrition', 'calibrate', 'candid']
  },
  {
    id: 'professional_c2_006',
    category: 'professional-communication',
    level: 'C2',
    domain: 'strategy',
    subCategory: 'Presentations',
    title: 'Justifying Long-Term Technical Debt Paydown to Investors',
    role: 'Chief Technology Officer',
    context: 'Quarterly growth slowed slightly while engineering dedicated 30% capacity to modernizing legacy billing infrastructure. Institutional stakeholders question the opportunity cost.',
    prompt: 'Present the strategic case for infrastructural modernization in terms of enterprise risk, gross margin, and future product velocity.',
    objectives: [
      'Avoid overly granular technical jargon',
      'Link architectural fragility directly to revenue risk and velocity',
      'Defend capital allocation under short-term market pressure',
      'Provide clear milestone metrics'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Investor Pushback',
        prompt: 'An institutional analyst pushes back: "Competitors are shipping flashy AI features every month while your team is refactoring invisible plumbing. Why shouldn’t the market penalize that?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'ROI Verification',
        prompt: 'They ask: "Give us two leading indicators we can audit next quarter to confirm this infrastructure spend is actually accelerating delivery."'
      }
    ],
    followUps: [
      'An institutional analyst pushes back: "Competitors are shipping flashy AI features every month while your team is refactoring invisible plumbing. Why shouldn’t the market penalize that?"',
      'They ask: "Give us two leading indicators we can audit next quarter to confirm this infrastructure spend is actually accelerating delivery."'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['velocity', 'infrastructure', 'margin', 'risk', 'indicators', 'modernization'],
    suggestedDuration: 210,
    prepTime: 25,
    vocabularySupport: ['fragility', 'velocity', 'opportunity cost', 'compounding']
  },
  {
    id: 'professional_c2_007',
    category: 'professional-communication',
    level: 'C2',
    domain: 'management',
    subCategory: 'Workplace Feedback',
    title: 'Addressing Quiet Disengagement in a Senior Specialist',
    role: 'VP of Engineering',
    context: 'A veteran principal specialist who used to mentor peers and shape strategy has grown visibly detached after being passed over for a leadership promotion.',
    prompt: 'Navigate a sensitive retention and alignment conversation that acknowledges disappointment candidly, explores mutually valued growth paths, and sets clear role expectations.',
    objectives: [
      'Show emotional intelligence without overpromising titles',
      'Address unspoken resentment tactfully and directly',
      'Co-design meaningful impact or transition options',
      'Preserve mutual respect and clear standards'
    ],
    turns: [
      {
        id: 't1',
        type: 'objection',
        label: 'Candid Pushback',
        prompt: 'The specialist responds: "Honestly, it feels like strategic influence here only goes to people managers, regardless of technical impact. Why should I invest extra effort if the ceiling is fixed?"'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Path Forward',
        prompt: 'They ask: "If I stay on the individual-contributor track, what concrete decision authority changes starting next month?"'
      }
    ],
    followUps: [
      'The specialist responds: "Honestly, it feels like strategic influence here only goes to people managers, regardless of technical impact. Why should I invest extra effort if the ceiling is fixed?"',
      'They ask: "If I stay on the individual-contributor track, what concrete decision authority changes starting next month?"'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['influence', 'recognition', 'expectations', 'growth', 'authority', 'retention'],
    suggestedDuration: 210,
    prepTime: 25,
    vocabularySupport: ['candid', 'disengagement', 'parity', 'autonomy']
  }
];

