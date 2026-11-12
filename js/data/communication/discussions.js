/**
 * FluentEdge Communication Lab — Structured Discussions Scenario Bank
 * 20 Scenarios (10 C1 Advanced + 10 C2 Proficiency)
 * Category: 'structured-discussion'
 */

export const COMM_DISCUSSIONS = [
  // ── C1 ADVANCED (10 Scenarios) ───────────────────────────────────────────
  {
    id: 'discussion_c1_001',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'technology',
    title: 'Regulating Artificial Intelligence',
    role: 'Policy Forum Panelist',
    context: 'You are participating in a public policy roundtable examining whether national governments should impose binding regulations on commercial artificial intelligence systems.',
    prompt: 'Should governments strictly regulate the deployment of artificial intelligence, even if doing so slows domestic innovation?',
    objectives: [
      'Formulate a clear, defensible opening position',
      'Support claims with concrete mechanisms or risks',
      'Respond constructively to an opposing economic argument',
      'Synthesize a balanced policy conclusion'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'An industry representative argues that heavy regulation merely pushes AI startups offshore to less regulated jurisdictions without making technology safer. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Which specific domain—healthcare, hiring, or media—should carry the strictest regulatory threshold first, and why?'
      }
    ],
    followUps: [
      'An industry representative argues that heavy regulation merely pushes AI startups offshore to less regulated jurisdictions without making technology safer. How do you respond?',
      'Which specific domain—healthcare, hiring, or media—should carry the strictest regulatory threshold first, and why?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['regulation', 'innovation', 'risk', 'oversight', 'accountability', 'competitiveness'],
    suggestedDuration: 180,
    prepTime: 30,
    vocabularySupport: ['oversight', 'mitigate', 'innovation', 'accountability']
  },
  {
    id: 'discussion_c1_002',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'environment',
    title: 'Economic Growth vs Ecological Sustainability',
    role: 'Economic & Climate Symposium Speaker',
    context: 'You are contributing to an academic seminar on whether continuous GDP growth can coexist with planetary climate targets.',
    prompt: 'Is sustained economic growth genuinely compatible with long-term environmental sustainability?',
    objectives: [
      'Take a clear stance on decoupling growth from emissions',
      'Use concrete economic or ecological examples',
      'Address the equity concern for developing economies',
      'Offer a coherent synthesis'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A delegate from a rapidly industrializing nation counters that halting growth would trap millions in poverty while wealthy nations already reaped the benefits of fossil fuels. How do you address this?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'What concrete policy instrument—carbon pricing, green subsidies, or circular-economy mandates—offers the most realistic path forward?'
      }
    ],
    followUps: [
      'A delegate from a rapidly industrializing nation counters that halting growth would trap millions in poverty while wealthy nations already reaped the benefits of fossil fuels. How do you address this?',
      'What concrete policy instrument—carbon pricing, green subsidies, or circular-economy mandates—offers the most realistic path forward?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['growth', 'sustainability', 'emissions', 'decoupling', 'equity', 'transition'],
    suggestedDuration: 180,
    prepTime: 30,
    vocabularySupport: ['sustainability', 'incentive', 'transition', 'disparity']
  },
  {
    id: 'discussion_c1_003',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'education',
    title: 'Practical Skills vs Theoretical Knowledge in Universities',
    role: 'University Curriculum Committee Member',
    context: 'Your university senate is debating whether undergraduate degrees should shift heavily toward vocational, industry-ready training.',
    prompt: 'Should universities prioritize practical employability skills over foundational theoretical knowledge?',
    objectives: [
      'Clarify the core purpose of higher education',
      'Compare short-term employability with long-term adaptability',
      'Refute or qualify the counterargument thoughtfully',
      'Propose a workable curricular balance'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A student representative points out that graduates carry substantial tuition debt and struggle when employers demand immediate technical fluency. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'If technical tools become obsolete within five years, how should universities keep practical training relevant without diluting academic rigor?'
      }
    ],
    followUps: [
      'A student representative points out that graduates carry substantial tuition debt and struggle when employers demand immediate technical fluency. How do you respond?',
      'If technical tools become obsolete within five years, how should universities keep practical training relevant without diluting academic rigor?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['universities', 'theory', 'practical', 'employability', 'curriculum', 'adaptability'],
    suggestedDuration: 180,
    prepTime: 30,
    vocabularySupport: ['curriculum', 'foundational', 'obsolete', 'rigor']
  },
  {
    id: 'discussion_c1_004',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'workplace',
    title: 'Remote Work and Organizational Productivity',
    role: 'Organizational Strategy Advisor',
    context: 'You are speaking on a workplace future panel comparing fully remote, hybrid, and in-office operational models.',
    prompt: 'Does widespread remote work genuinely improve long-term productivity, or does it quietly erode organizational cohesion?',
    objectives: [
      'Distinguish individual output from collaborative innovation',
      'Support your view with workplace evidence or mechanisms',
      'Respond directly to mentorship concerns',
      'Conclude with actionable organizational criteria'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'An operations director argues that junior employees learn far more slowly without spontaneous desk-side mentoring and informal office feedback. How do you counter or qualify that?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'How should organizations measure productivity fairly across remote and on-site staff without resorting to intrusive surveillance software?'
      }
    ],
    followUps: [
      'An operations director argues that junior employees learn far more slowly without spontaneous desk-side mentoring and informal office feedback. How do you counter or qualify that?',
      'How should organizations measure productivity fairly across remote and on-site staff without resorting to intrusive surveillance software?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['remote', 'productivity', 'collaboration', 'mentoring', 'autonomy', 'hybrid'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['cohesion', 'autonomy', 'mentorship', 'surveillance']
  },
  {
    id: 'discussion_c1_005',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'ethics',
    title: 'Tech Companies and Social Consequences',
    role: 'Digital Ethics Forum Participant',
    context: 'You are debating platform accountability after research links recommendation algorithms to adolescent anxiety and civic polarization.',
    prompt: 'Should technology companies be held legally responsible for the broader social consequences of their products?',
    objectives: [
      'Define the boundary between neutral tool and engineered incentive',
      'Assess feasibility and unintended risks of legal liability',
      'Respond to free-expression concerns',
      'Synthesize an enforceable standard'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A legal scholar warns that making platforms liable for downstream social effects will incentivize aggressive over-censorship of legitimate debate. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Where do you draw the line between individual user agency and algorithmic design responsibility?'
      }
    ],
    followUps: [
      'A legal scholar warns that making platforms liable for downstream social effects will incentivize aggressive over-censorship of legitimate debate. How do you respond?',
      'Where do you draw the line between individual user agency and algorithmic design responsibility?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['liability', 'platforms', 'algorithms', 'censorship', 'agency', 'accountability'],
    suggestedDuration: 180,
    prepTime: 30,
    vocabularySupport: ['culpability', 'incentivize', 'polarization', 'agency']
  },
  {
    id: 'discussion_c1_006',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'economics',
    title: 'Innovation and Economic Inequality',
    role: 'Socioeconomic Debate Contributor',
    context: 'You are addressing an economics forum examining whether rapid technological progress inevitably concentrates wealth.',
    prompt: 'Is widening economic inequality an inevitable consequence of technological innovation?',
    objectives: [
      'Separate technological disruption from policy choices',
      'Provide historical or contemporary illustrations',
      'Respond to the capital-versus-labor counterargument',
      'Outline realistic mitigating mechanisms'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A venture economist argues that high returns to innovation are precisely what finance risky breakthroughs that later raise living standards for everyone. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'If redistribution occurs only after wealth concentrates, is pre-distribution—such as worker ownership or public R&D equity—more effective?'
      }
    ],
    followUps: [
      'A venture economist argues that high returns to innovation are precisely what finance risky breakthroughs that later raise living standards for everyone. How do you respond?',
      'If redistribution occurs only after wealth concentrates, is pre-distribution—such as worker ownership or public R&D equity—more effective?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['inequality', 'innovation', 'redistribution', 'capital', 'wages', 'policy'],
    suggestedDuration: 180,
    prepTime: 30,
    vocabularySupport: ['disparity', 'concentration', 'incentive', 'equitable']
  },
  {
    id: 'discussion_c1_007',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'urbanism',
    title: 'Car-Free City Centers',
    role: 'Urban Mobility Panelist',
    context: 'A municipal council is considering banning private combustion and electric cars from the historic downtown core.',
    prompt: 'Should major cities ban private cars from urban centers in favor of public transit and micro-mobility?',
    objectives: [
      'Weigh environmental and livability gains against accessibility needs',
      'Provide concrete urban design considerations',
      'Address small-business and disability objections',
      'Recommend a phased implementation strategy'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'Local shopkeepers and residents with limited mobility argue that car bans hurt independent retail and isolate elderly commuters when transit links are uneven. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Would congestion pricing achieve similar emissions reductions with fewer political and equity side effects?'
      }
    ],
    followUps: [
      'Local shopkeepers and residents with limited mobility argue that car bans hurt independent retail and isolate elderly commuters when transit links are uneven. How do you respond?',
      'Would congestion pricing achieve similar emissions reductions with fewer political and equity side effects?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'diplomatic',
    expectedConcepts: ['transit', 'accessibility', 'congestion', 'commerce', 'emissions', 'infrastructure'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['pedestrianize', 'infrastructure', 'equitable', 'congestion']
  },
  {
    id: 'discussion_c1_008',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'media',
    title: 'Public Funding for Independent Journalism',
    role: 'Civic Media Policy Discussant',
    context: 'Local newspapers are shutting down as digital advertising shifts to large platforms, raising concerns about democratic accountability.',
    prompt: 'Should governments subsidize independent journalism to protect civic accountability, or does state funding compromise press independence?',
    objectives: [
      'Explain the market failure in local journalism',
      'Evaluate independence safeguards versus political capture risks',
      'Respond directly to taxpayer-bias objections',
      'Propose a transparent funding governance model'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A critic argues that newsrooms dependent on state grants will inevitably soften investigative coverage of the government holding the purse strings. How do you address that?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Could voucher systems—where citizens direct public funds to outlets of their choice—solve the editorial-independence dilemma?'
      }
    ],
    followUps: [
      'A critic argues that newsrooms dependent on state grants will inevitably soften investigative coverage of the government holding the purse strings. How do you address that?',
      'Could voucher systems—where citizens direct public funds to outlets of their choice—solve the editorial-independence dilemma?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['journalism', 'subsidy', 'independence', 'accountability', 'funding', 'trust'],
    suggestedDuration: 180,
    prepTime: 30,
    vocabularySupport: ['impartiality', 'subsidize', 'editorial', 'accountability']
  },
  {
    id: 'discussion_c1_009',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'health',
    title: 'Preventive Healthcare vs Acute Treatment Budgets',
    role: 'Public Health Policy Analyst',
    context: 'A national health ministry has limited budget headroom and must allocate new funds between hospital capacity and long-term preventive programs.',
    prompt: 'Should public healthcare systems shift significant funding from acute hospital care toward preventive lifestyle and screening programs?',
    objectives: [
      'Analyze short-term political pressure versus long-term savings',
      'Ground claims in realistic healthcare trade-offs',
      'Address immediate patient-waitlist objections',
      'Present a balanced transition plan'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'An emergency physician argues that cutting acute hospital expansion today leaves critically ill patients waiting dangerously long for treatment right now. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'How can policymakers overcome the fact that preventive health investments often pay off years after an election cycle ends?'
      }
    ],
    followUps: [
      'An emergency physician argues that cutting acute hospital expansion today leaves critically ill patients waiting dangerously long for treatment right now. How do you respond?',
      'How can policymakers overcome the fact that preventive health investments often pay off years after an election cycle ends?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['prevention', 'treatment', 'budget', 'outcomes', 'waitlists', 'long-term'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['preventive', 'allocation', 'morbidity', 'trade-off']
  },
  {
    id: 'discussion_c1_010',
    category: 'structured-discussion',
    level: 'C1',
    domain: 'society',
    title: 'Four-Day Workweek Adoption',
    role: 'Labor Economics Discussant',
    context: 'Several nations have piloted a four-day workweek with full pay, reporting higher retention alongside sector-specific staffing challenges.',
    prompt: 'Is a four-day workweek with unchanged pay viable across the broader economy, or only feasible for knowledge workers?',
    objectives: [
      'Contrast salaried knowledge work with shift-based service sectors',
      'Evaluate productivity gains against staffing costs',
      'Respond directly to healthcare/hospitality feasibility objections',
      'Synthesize sector-sensitive policy recommendations'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A hospital administrator points out that nurses and logistics staff cannot compress 24/7 coverage into four days without hiring 20% more staff. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Could compressed schedules increase burnout during the remaining four workdays rather than improving well-being?'
      }
    ],
    followUps: [
      'A hospital administrator points out that nurses and logistics staff cannot compress 24/7 coverage into four days without hiring 20% more staff. How do you respond?',
      'Could compressed schedules increase burnout during the remaining four workdays rather than improving well-being?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'professional',
    expectedConcepts: ['workweek', 'productivity', 'shift', 'burnout', 'coverage', 'costs'],
    suggestedDuration: 180,
    prepTime: 25,
    vocabularySupport: ['viable', 'retention', 'compressed', 'disparity']
  },

  // ── C2 PROFICIENCY (10 Scenarios) ────────────────────────────────────────
  {
    id: 'discussion_c2_001',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'epistemology',
    title: 'Algorithmic Curation and Epistemic Authority',
    role: 'Senior Fellow in Digital Governance',
    context: 'You are debating whether algorithmic feeds erode shared empirical baselines faster than traditional media gatekeepers did.',
    prompt: 'To what extent has algorithmic personalization dismantled shared epistemic authority in modern democracies, and can institutional credibility be rebuilt without paternalism?',
    objectives: [
      'Articulate a nuanced thesis avoiding nostalgia for legacy gatekeepers',
      'Analyze structural incentives behind epistemic fragmentation',
      'Respond rigorously to claims that decentralization democratizes truth',
      'Synthesize non-paternalistic institutional reforms'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A techno-optimist argues that legacy gatekeepers historically excluded marginalized voices, and that fragmented digital ecosystems reflect legitimate pluralism rather than epistemic decay. How do you refine your position?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'If algorithmic transparency alone fails to change user engagement habits, what structural interventions preserve both pluralism and factual accountability?'
      }
    ],
    followUps: [
      'A techno-optimist argues that legacy gatekeepers historically excluded marginalized voices, and that fragmented digital ecosystems reflect legitimate pluralism rather than epistemic decay. How do you refine your position?',
      'If algorithmic transparency alone fails to change user engagement habits, what structural interventions preserve both pluralism and factual accountability?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['epistemic', 'pluralism', 'algorithms', 'credibility', 'institutions', 'accountability'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['epistemic', 'paternalism', 'fragmentation', 'pluralism']
  },
  {
    id: 'discussion_c2_002',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'bioethics',
    title: 'Germline Gene Editing Beyond Disease Prevention',
    role: 'Bioethics Commission Chair',
    context: 'Advances in CRISPR precision have reopened the boundary between therapeutic gene repair and heritable cognitive or physical enhancement.',
    prompt: 'Where, if anywhere, can society coherently draw an ethical boundary between therapeutic genetic intervention and human enhancement?',
    objectives: [
      'Interrogate the philosophical stability of the therapy-vs-enhancement distinction',
      'Examine intergenerational consent and social stratification risks',
      'Engage critically with a pro-enhancement autonomy argument',
      'Formulate a principled regulatory threshold'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A bioethicist contends that parents already invest heavily in private tutoring and nutrition to enhance their children’s life prospects; why should genetic optimization be singled out as uniquely unethical?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Given that medical definitions of "normal functioning" shift culturally over time, how can international law enforce a durable line?'
      }
    ],
    followUps: [
      'A bioethicist contends that parents already invest heavily in private tutoring and nutrition to enhance their children’s life prospects; why should genetic optimization be singled out as uniquely unethical?',
      'Given that medical definitions of "normal functioning" shift culturally over time, how can international law enforce a durable line?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['therapeutic', 'enhancement', 'heritable', 'stratification', 'consent', 'boundary'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['heritable', 'stratification', 'irrevocable', 'normative']
  },
  {
    id: 'discussion_c2_003',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'economics',
    title: 'Universal Basic Income in an Automated Economy',
    role: 'Macroeconomic Policy Fellow',
    context: 'You are participating in a high-level seminar on whether capital-intensive AI automation requires decoupling survival income from waged labor.',
    prompt: 'Would a Universal Basic Income liberate human potential under widespread automation, or would it entrench a permanent two-tier society divided between capital owners and stipend recipients?',
    objectives: [
      'Analyze both inflationary/fiscal constraints and dignity-of-work concerns',
      'Contrast unconditional cash transfers with targeted public services',
      'Address the political-bargaining objection rigorously',
      'Deliver a conceptually cohesive synthesis'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A labor historian warns that decoupling income from productive contribution strips citizens of collective bargaining leverage, leaving stipend recipients politically dependent on capital-owning elites. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Would Sovereign Wealth Dividends or Universal Basic Services outperform a flat cash stipend under fiscal pressure?'
      }
    ],
    followUps: [
      'A labor historian warns that decoupling income from productive contribution strips citizens of collective bargaining leverage, leaving stipend recipients politically dependent on capital-owning elites. How do you respond?',
      'Would Sovereign Wealth Dividends or Universal Basic Services outperform a flat cash stipend under fiscal pressure?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['automation', 'stipend', 'bargaining', 'fiscal', 'dependency', 'redistribution'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['decouple', 'entrench', 'leverage', 'unconditional']
  },
  {
    id: 'discussion_c2_004',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'governance',
    title: 'Technocratic Expertise vs Democratic Deliberation',
    role: 'Constitutional Theory Colloquium Speaker',
    context: 'Complex crises—pandemics, monetary shocks, climate tipping points—have prompted calls to insulate technical agencies further from electoral politics.',
    prompt: 'When complex policy problems exceed average voter expertise, does delegating authority to independent technocrats strengthen democracy or hollow it out?',
    objectives: [
      'Distinguish instrumental efficiency from normative legitimacy',
      'Evaluate accountability deficits in unelected agencies',
      'Respond to populist backlash as both symptom and critique',
      'Propose hybrid deliberative mechanisms'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A central banker argues that independent technical institutions exist precisely to prevent short-term electoral cycles from inflicting catastrophic inflation or ecological collapse. How do you balance competence with consent?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Can randomly selected citizens’ assemblies meaningfully bridge technical complexity and democratic legitimacy, or are they merely symbolic?'
      }
    ],
    followUps: [
      'A central banker argues that independent technical institutions exist precisely to prevent short-term electoral cycles from inflicting catastrophic inflation or ecological collapse. How do you balance competence with consent?',
      'Can randomly selected citizens’ assemblies meaningfully bridge technical complexity and democratic legitimacy, or are they merely symbolic?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['technocracy', 'legitimacy', 'deliberation', 'accountability', 'expertise', 'consent'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['legitimacy', 'technocratic', 'insulate', 'deliberative']
  },
  {
    id: 'discussion_c2_005',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'law',
    title: 'Algorithmic Sentencing and Predictive Justice',
    role: 'Jurisprudence & AI Ethics Researcher',
    context: 'Courts increasingly consult risk-assessment algorithms during bail and sentencing, claiming greater consistency than human judges.',
    prompt: 'Can statistical risk-scoring tools make criminal justice fairer by curbing human bias, or do they launder historical inequities behind mathematical objectivity?',
    objectives: [
      'Examine the illusion of algorithmic neutrality versus human cognitive bias',
      'Analyze due-process and explainability requirements',
      'Address empirical consistency arguments fairly',
      'Establish conditions for permissible or prohibited judicial use'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'Empirical criminologists show that unassisted human judges exhibit severe afternoon fatigue and racial sentencing disparities; discarding tools that reduce variance could harm defendants overall. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'If a proprietary model’s weights cannot be cross-examined by defence counsel, does its use inherently violate procedural fairness?'
      }
    ],
    followUps: [
      'Empirical criminologists show that unassisted human judges exhibit severe afternoon fatigue and racial sentencing disparities; discarding tools that reduce variance could harm defendants overall. How do you respond?',
      'If a proprietary model’s weights cannot be cross-examined by defence counsel, does its use inherently violate procedural fairness?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['bias', 'due process', 'proprietary', 'equity', 'discretion', 'transparency'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['disparity', 'procedural', 'opaque', 'recidivism']
  },
  {
    id: 'discussion_c2_006',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'culture',
    title: 'Global Lingua Franca and Cognitive Diversity',
    role: 'Sociolinguistics Conference Keynote',
    context: 'English increasingly dominates scientific publishing, international commerce, and AI training corpora.',
    prompt: 'Does the global dominance of English accelerate cross-border collaboration at an acceptable cultural price, or does it silently impoverish conceptual and epistemological diversity?',
    objectives: [
      'Balance communicative efficiency against epistemic homogenization',
      'Cite concrete impacts on non-Anglophone scholarship or local languages',
      'Engage with the practical-access argument for a shared lingua franca',
      'Propose realistic multilingual countermeasures'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A biomedical researcher notes that a shared scientific language has enabled rapid global vaccine collaboration that fragmented translation could never match. Does utility outweigh cultural loss?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'With high-accuracy neural translation and multilingual LLMs advancing rapidly, will the need for a single dominant lingua franca diminish or intensify?'
      }
    ],
    followUps: [
      'A biomedical researcher notes that a shared scientific language has enabled rapid global vaccine collaboration that fragmented translation could never match. Does utility outweigh cultural loss?',
      'With high-accuracy neural translation and multilingual LLMs advancing rapidly, will the need for a single dominant lingua franca diminish or intensify?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['lingua franca', 'diversity', 'translation', 'scholarship', 'homogenization', 'access'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['homogenization', 'hegemony', 'vernacular', 'asymmetry']
  },
  {
    id: 'discussion_c2_007',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'environment',
    title: 'Solar Geoengineering as a Climate Emergency Brake',
    role: 'Climate Governance Advisor',
    context: 'As global warming nears critical thresholds, researchers are debating stratospheric aerosol injection despite asymmetric regional weather risks.',
    prompt: 'Should humanity research and prepare solar geoengineering as an emergency backstop, or does merely normalizing it create a fatal moral hazard that weakens decarbonization?',
    objectives: [
      'Weigh tail-risk catastrophic warming against governance/termination shocks',
      'Examine moral hazard critically rather than superficially',
      'Address unilateral deployment risks by individual states',
      'Outline rigorous international governance thresholds'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'An atmospheric scientist argues that refusing even small-scale outdoor research leaves humanity blind if a vulnerable nation deploys geoengineering unilaterally during a lethal heatwave. How do you respond?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'Who holds legitimate veto power if geoengineering cools the global average while disrupting monsoon patterns in a specific region?'
      }
    ],
    followUps: [
      'An atmospheric scientist argues that refusing even small-scale outdoor research leaves humanity blind if a vulnerable nation deploys geoengineering unilaterally during a lethal heatwave. How do you respond?',
      'Who holds legitimate veto power if geoengineering cools the global average while disrupting monsoon patterns in a specific region?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['geoengineering', 'moral hazard', 'unilateral', 'decarbonization', 'governance', 'asymmetry'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['moral hazard', 'unilateral', 'irreversible', 'threshold']
  },
  {
    id: 'discussion_c2_008',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'philosophy',
    title: 'Moral Agency and Autonomous Lethal Systems',
    role: 'International Humanitarian Law Panelist',
    context: 'Defence ministries argue autonomous targeting reduces human reaction error, whereas ethicists warn of an accountability vacuum.',
    prompt: 'Can autonomous weapons ever satisfy international humanitarian law’s proportionality and distinction standards, or does removing human judgment in lethal decisions cross an absolute moral boundary?',
    objectives: [
      'Analyze the distinction between operational precision and moral responsibility',
      'Interrogate the "meaningful human control" standard',
      'Respond to battlefield-speed necessity arguments',
      'Synthesize a coherent legal/ethical position'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A military strategist contends that human combatants under panic commit war crimes driven by fear and vengeance—emotions machines lack. Could autonomous systems actually reduce civilian casualties?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'When an autonomous system misidentifies a target due to adversarial spoofing, where should criminal accountability rest?'
      }
    ],
    followUps: [
      'A military strategist contends that human combatants under panic commit war crimes driven by fear and vengeance—emotions machines lack. Could autonomous systems actually reduce civilian casualties?',
      'When an autonomous system misidentifies a target due to adversarial spoofing, where should criminal accountability rest?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['accountability', 'proportionality', 'human control', 'moral agency', 'autonomous', 'liability'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['proportionality', 'culpability', 'autonomous', 'inviolable']
  },
  {
    id: 'discussion_c2_009',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'neuroscience',
    title: 'Cognitive Liberty and Commercial Neurotechnology',
    role: 'Neuroethics Policy Advisor',
    context: 'Consumer neural interfaces are beginning to infer attention, fatigue, and emotional states in workplaces and gaming environments.',
    prompt: 'Do existing data-privacy frameworks sufficiently protect mental privacy against neural-data harvesting, or does society require a distinct legal right to cognitive liberty?',
    objectives: [
      'Differentiate behavioral metadata from raw neural inference',
      'Examine employer-coercion dynamics around cognitive monitoring',
      'Engage with medical-innovation counterarguments',
      'Articulate enforceable neurorights principles'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'A medical device developer argues that sweeping "neurorights" legislation could stall non-invasive brain-computer interfaces that restore speech and mobility for paralyzed patients. How do you prevent regulatory overreach?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'If workers "consent" to attention-tracking headsets to qualify for safety bonuses, is that consent genuinely free?'
      }
    ],
    followUps: [
      'A medical device developer argues that sweeping "neurorights" legislation could stall non-invasive brain-computer interfaces that restore speech and mobility for paralyzed patients. How do you prevent regulatory overreach?',
      'If workers "consent" to attention-tracking headsets to qualify for safety bonuses, is that consent genuinely free?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['cognitive liberty', 'privacy', 'consent', 'neural', 'coercion', 'innovation'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['inviolable', 'coercion', 'inference', 'jurisdiction']
  },
  {
    id: 'discussion_c2_010',
    category: 'structured-discussion',
    level: 'C2',
    domain: 'economics',
    title: 'Intellectual Property in the Era of Synthetic Culture',
    role: 'Cultural Economy & Copyright Scholar',
    context: 'Generative models trained on decades of human creative archives can now produce commercial music, prose, and illustration at near-zero marginal cost.',
    prompt: 'Should copyright law expand to treat style and training-corpus contribution as protected property, or does doing so privatize the shared cultural commons that all art builds upon?',
    objectives: [
      'Navigate the tension between artist livelihood and creative commons',
      'Distinguish human stylistic influence from industrial-scale extraction',
      'Respond to open-access / fair-use counterarguments',
      'Propose a calibrated licensing or attribution framework'
    ],
    turns: [
      {
        id: 't1',
        type: 'counterargument',
        label: 'Counterargument',
        prompt: 'An open-culture advocate warns that tightening copyright over artistic style will primarily enrich large media conglomerates—who own vast catalogs—while locking out independent creators and open-source tools. How do you answer that?'
      },
      {
        id: 't2',
        type: 'follow-up',
        label: 'Follow-Up Question',
        prompt: 'How could collective licensing or provenance registries function in practice without creating prohibitive transaction costs?'
      }
    ],
    followUps: [
      'An open-culture advocate warns that tightening copyright over artistic style will primarily enrich large media conglomerates—who own vast catalogs—while locking out independent creators and open-source tools. How do you answer that?',
      'How could collective licensing or provenance registries function in practice without creating prohibitive transaction costs?'
    ],
    assessmentCriteria: ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'],
    registerProfile: 'academic',
    expectedConcepts: ['copyright', 'commons', 'attribution', 'licensing', 'conglomerates', 'livelihood'],
    suggestedDuration: 210,
    prepTime: 30,
    vocabularySupport: ['provenance', 'commons', 'remuneration', 'monopolize']
  }
];

