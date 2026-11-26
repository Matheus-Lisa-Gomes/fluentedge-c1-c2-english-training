/**
 * FluentEdge — Topic-Generation Engine
 * Architecture: SUBJECT x TENSION x PARAMETERS x PROMPT_TYPE -> WRITING TASK
 *
 * complexity: 1 = Easy (B2/C1 accessible), 2 = Medium (C1), 3 = Hard (C1/C2)
 * keywords[]: terms used for topic-adherence enforcement (client-side, no API)
 */

// =============================================================================
// 1. SUBJECTS
// =============================================================================

export const MAIN_SUBJECTS = [

  // ── EASY (complexity: 1) ─────────────────────────────────────────────────

  {
    id: 'social-media-daily',
    name: 'Social Media & Daily Life',
    shortName: 'Social Media',
    domain: 'Digital Sociology',
    complexity: 1,
    keywords: ['social media', 'platform', 'post', 'share', 'online', 'content',
      'feed', 'scroll', 'follower', 'profile', 'digital', 'network', 'app',
      'instagram', 'twitter', 'tiktok', 'facebook', 'interact']
  },
  {
    id: 'remote-work',
    name: 'Remote Work & Technology',
    shortName: 'Remote Work',
    domain: 'Labour & Technology',
    complexity: 1,
    keywords: ['remote work', 'work from home', 'flexible', 'video call', 'digital',
      'virtual', 'home office', 'collaboration', 'productivity', 'telework',
      'hybrid', 'online meeting', 'workplace', 'commute']
  },
  {
    id: 'sports-competition',
    name: 'Sports, Competition & Teamwork',
    shortName: 'Sports',
    domain: 'Sport & Sociology',
    complexity: 1,
    keywords: ['sport', 'competition', 'athlete', 'team', 'fitness', 'training',
      'champion', 'coach', 'performance', 'win', 'lose', 'fair play', 'physical',
      'tournament', 'game', 'player', 'exercise']
  },
  {
    id: 'travel-exchange',
    name: 'Travel & Cultural Exchange',
    shortName: 'Travel',
    domain: 'Tourism & Anthropology',
    complexity: 1,
    keywords: ['travel', 'tourism', 'culture', 'exchange', 'destination',
      'abroad', 'experience', 'foreign', 'visit', 'tourist', 'trip', 'journey',
      'local', 'language', 'customs', 'tradition']
  },
  {
    id: 'healthy-lifestyle',
    name: 'Healthy Lifestyle & Well-Being',
    shortName: 'Healthy Living',
    domain: 'Health & Sociology',
    complexity: 1,
    keywords: ['health', 'diet', 'exercise', 'well-being', 'nutrition',
      'lifestyle', 'fitness', 'mental health', 'balance', 'sleep', 'stress',
      'physical', 'food', 'activity', 'habit', 'wellness']
  },
  {
    id: 'environmental-habits',
    name: 'Environmental Habits & Sustainability',
    shortName: 'Green Habits',
    domain: 'Ecology & Consumer Behaviour',
    complexity: 1,
    keywords: ['recycling', 'reduce', 'reuse', 'waste', 'environment',
      'green', 'sustainable', 'plastic', 'carbon', 'footprint', 'eco',
      'habit', 'pollution', 'energy', 'clean', 'nature']
  },
  {
    id: 'reading-digital',
    name: 'Reading Habits & Digital Media',
    shortName: 'Reading & Media',
    domain: 'Education & Digital Culture',
    complexity: 1,
    keywords: ['reading', 'book', 'digital', 'media', 'literacy', 'screen',
      'text', 'story', 'knowledge', 'e-book', 'print', 'attention', 'information',
      'library', 'publish', 'author']
  },
  {
    id: 'volunteering',
    name: 'Volunteering & Community Service',
    shortName: 'Volunteering',
    domain: 'Sociology & Civil Society',
    complexity: 1,
    keywords: ['volunteer', 'community', 'service', 'charity', 'donation',
      'nonprofit', 'help', 'social', 'civic', 'engagement', 'contribution',
      'solidarity', 'local', 'welfare', 'support']
  },

  // ── MEDIUM (complexity: 2) ──────────────────────────────────────────────

  {
    id: 'mental-health-society',
    name: 'Mental Health & Modern Society',
    shortName: 'Mental Health',
    domain: 'Public Health & Sociology',
    complexity: 2,
    keywords: ['mental health', 'anxiety', 'depression', 'wellbeing', 'therapy',
      'stigma', 'stress', 'support', 'counselling', 'disorder', 'psychiatric',
      'psychological', 'burnout', 'resilience', 'awareness', 'treatment']
  },
  {
    id: 'urban-transportation',
    name: 'Urban Transportation & Mobility',
    shortName: 'Urban Mobility',
    domain: 'Urban Planning & Policy',
    complexity: 2,
    keywords: ['transport', 'traffic', 'commute', 'public transport', 'urban',
      'mobility', 'infrastructure', 'congestion', 'electric vehicle', 'bus',
      'metro', 'cycling', 'pedestrian', 'car', 'road', 'emissions', 'city']
  },
  {
    id: 'healthcare-access',
    name: 'Healthcare Access & Inequality',
    shortName: 'Healthcare',
    domain: 'Public Health & Social Policy',
    complexity: 2,
    keywords: ['healthcare', 'access', 'inequality', 'insurance', 'treatment',
      'patient', 'hospital', 'public health', 'universal', 'system', 'doctor',
      'medicine', 'private', 'funding', 'policy', 'preventive']
  },
  {
    id: 'immigration-integration',
    name: 'Immigration & Social Integration',
    shortName: 'Immigration',
    domain: 'Political Sociology & Policy',
    complexity: 2,
    keywords: ['immigration', 'migrant', 'integration', 'refugee', 'border',
      'asylum', 'diversity', 'community', 'host country', 'cultural', 'identity',
      'policy', 'population', 'citizenship', 'minority', 'foreign']
  },
  {
    id: 'food-security',
    name: 'Food Security & Modern Agriculture',
    shortName: 'Food Security',
    domain: 'Agriculture & Global Policy',
    complexity: 2,
    keywords: ['food security', 'agriculture', 'farming', 'crop', 'hunger',
      'supply chain', 'production', 'distribution', 'drought', 'soil', 'organic',
      'food system', 'pesticide', 'yield', 'nutrition', 'arable']
  },
  {
    id: 'digital-privacy',
    name: 'Digital Privacy & Personal Data',
    shortName: 'Digital Privacy',
    domain: 'Technology & Civil Liberties',
    complexity: 2,
    keywords: ['privacy', 'data', 'personal information', 'tracking', 'consent',
      'breach', 'protection', 'cookie', 'collection', 'surveillance', 'profile',
      'regulation', 'GDPR', 'digital rights', 'platform', 'user data']
  },
  {
    id: 'gender-equality',
    name: 'Gender Equality & the Workplace',
    shortName: 'Gender Equality',
    domain: 'Gender Studies & Labour Policy',
    complexity: 2,
    keywords: ['gender equality', 'gender', 'workplace', 'discrimination',
      'diversity', 'inclusion', 'pay gap', 'opportunity', 'representation',
      'female', 'male', 'bias', 'sexism', 'leadership', 'career', 'policy']
  },
  {
    id: 'tourism-impact',
    name: 'Mass Tourism & Cultural Impact',
    shortName: 'Mass Tourism',
    domain: 'Tourism Studies & Ecology',
    complexity: 2,
    keywords: ['tourism', 'cultural impact', 'heritage', 'local community',
      'overtourism', 'economy', 'destination', 'tourist', 'sustainability',
      'gentrification', 'infrastructure', 'mass travel', 'preservation',
      'cultural site', 'revenue']
  },

  // ── HARD (complexity: 3) — ORIGINAL 20 ──────────────────────────────────

  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    shortName: 'AI',
    domain: 'Technology & Society',
    complexity: 3,
    keywords: ['artificial intelligence', 'AI', 'machine learning', 'algorithm',
      'neural network', 'automation', 'model', 'data', 'deep learning', 'system',
      'decision-making', 'bias', 'language model', 'predictive', 'cognitive']
  },
  {
    id: 'algorithms',
    name: 'Algorithmic & Automated Systems',
    shortName: 'Algorithms',
    domain: 'Computer Science & Society',
    complexity: 3,
    keywords: ['algorithm', 'automated', 'recommendation', 'filter bubble',
      'amplification', 'ranking', 'curation', 'system', 'platform', 'data',
      'profiling', 'output', 'black box', 'decision', 'bias', 'targeted']
  },
  {
    id: 'biotechnology',
    name: 'Biotechnology & Genetic Engineering',
    shortName: 'Biotechnology',
    domain: 'Bioethics & Medicine',
    complexity: 3,
    keywords: ['biotechnology', 'genetics', 'genetic engineering', 'gene editing',
      'CRISPR', 'genome', 'DNA', 'biomedical', 'hereditary', 'modification',
      'cloning', 'embryo', 'therapy', 'bioethics', 'organism']
  },
  {
    id: 'mass-surveillance',
    name: 'Mass Surveillance & Digital Privacy',
    shortName: 'Surveillance',
    domain: 'Civil Liberties & Politics',
    complexity: 3,
    keywords: ['surveillance', 'monitoring', 'facial recognition', 'CCTV',
      'data collection', 'state', 'tracking', 'metadata', 'privacy', 'security',
      'intelligence', 'biometric', 'profiling', 'spying', 'control']
  },
  {
    id: 'climate-transition',
    name: 'Climate Transition & Renewable Energy',
    shortName: 'Climate Policy',
    domain: 'Ecology & Global Governance',
    complexity: 3,
    keywords: ['climate', 'renewable energy', 'carbon', 'emissions', 'fossil fuel',
      'net zero', 'transition', 'decarbonisation', 'solar', 'wind', 'green energy',
      'warming', 'Paris Agreement', 'policy', 'ecological', 'temperature']
  },
  {
    id: 'sustainable-urbanism',
    name: 'Sustainable Megacities & Urbanism',
    shortName: 'Urbanism',
    domain: 'Architecture & Sociology',
    complexity: 3,
    keywords: ['urbanism', 'megacity', 'urban planning', 'smart city', 'housing',
      'density', 'zoning', 'gentrification', 'infrastructure', 'sustainability',
      'metropolitan', 'land use', 'mixed use', 'municipal', 'sprawl']
  },
  {
    id: 'higher-education',
    name: 'Higher Education & Academic Commodification',
    shortName: 'Academia',
    domain: 'Education & Economics',
    complexity: 3,
    keywords: ['higher education', 'university', 'tuition', 'academic', 'degree',
      'commodification', 'student debt', 'credential', 'research', 'faculty',
      'access', 'institutional', 'scholarship', 'knowledge economy', 'campus']
  },
  {
    id: 'globalization',
    name: 'Globalization & Cultural Identity',
    shortName: 'Globalization',
    domain: 'Geopolitics & Anthropology',
    complexity: 3,
    keywords: ['globalisation', 'globalization', 'cultural identity', 'homogenisation',
      'trade', 'multinational', 'westernization', 'sovereignty', 'cultural exchange',
      'economic integration', 'migration', 'interdependence', 'diaspora']
  },
  {
    id: 'workforce-automation',
    name: 'Workforce Automation & the Future of Labour',
    shortName: 'Automation',
    domain: 'Labour Economics & Policy',
    complexity: 3,
    keywords: ['workforce automation', 'automation', 'labour', 'job displacement',
      'robot', 'manufacturing', 'reskilling', 'unemployment', 'technology',
      'productivity', 'gig economy', 'task', 'human capital', 'disruption']
  },
  {
    id: 'neurotechnology',
    name: 'Neurotechnology & Cognitive Enhancement',
    shortName: 'Neurotechnology',
    domain: 'Neuroscience & Philosophy',
    complexity: 3,
    keywords: ['neurotechnology', 'brain', 'cognitive enhancement', 'implant',
      'brain-computer interface', 'neural', 'nootropic', 'consciousness',
      'mental augmentation', 'cognition', 'memory', 'neuroscience', 'chip']
  },
  {
    id: 'media-monopolies',
    name: 'Media Monopolies & Disinformation',
    shortName: 'Media',
    domain: 'Media, Politics & Epistemology',
    complexity: 3,
    keywords: ['media monopoly', 'disinformation', 'misinformation', 'fake news',
      'propaganda', 'ownership', 'editorial', 'journalism', 'bias', 'narrative',
      'platform', 'echo chamber', 'censorship', 'press freedom', 'broadcasting']
  },
  {
    id: 'circular-economy',
    name: 'The Circular Economy & Consumerism',
    shortName: 'Circular Economy',
    domain: 'Economics & Sustainability',
    complexity: 3,
    keywords: ['circular economy', 'consumerism', 'waste', 'reuse', 'recycle',
      'product lifecycle', 'linear economy', 'manufacturing', 'disposable',
      'sustainable production', 'supply chain', 'material', 'cradle-to-cradle']
  },
  {
    id: 'space-exploration',
    name: 'Space Exploration & Resource Exploitation',
    shortName: 'Space Policy',
    domain: 'Science & International Law',
    complexity: 3,
    keywords: ['space exploration', 'space', 'satellite', 'asteroid', 'resource',
      'colonisation', 'NASA', 'private spaceflight', 'Outer Space Treaty', 'orbit',
      'Moon', 'Mars', 'telescope', 'launch', 'interplanetary']
  },
  {
    id: 'demographic-shifts',
    name: 'Demographic Ageing & Social Welfare',
    shortName: 'Demographics',
    domain: 'Demography & Public Health',
    complexity: 3,
    keywords: ['demographic', 'ageing', 'elderly', 'pension', 'birth rate',
      'fertility', 'social welfare', 'healthcare', 'retirement', 'dependency ratio',
      'longevity', 'geriatric', 'workforce', 'generational', 'immigration']
  },
  {
    id: 'epistemic-authority',
    name: 'Epistemic Authority & Scientific Consensus',
    shortName: 'Epistemology',
    domain: 'Philosophy of Science',
    complexity: 3,
    keywords: ['epistemic', 'scientific consensus', 'knowledge', 'authority',
      'denial', 'post-truth', 'evidence', 'expert', 'science', 'empirical',
      'credibility', 'misinformation', 'peer review', 'discourse', 'inquiry']
  },
  {
    id: 'social-platforms',
    name: 'Social Media Architectures & Public Discourse',
    shortName: 'Social Platforms',
    domain: 'Digital Sociology',
    complexity: 3,
    keywords: ['social media architecture', 'platform design', 'engagement',
      'virality', 'public discourse', 'moderation', 'algorithm', 'hate speech',
      'amplification', 'content policy', 'user behaviour', 'network effect']
  },
  {
    id: 'autonomous-weapons',
    name: 'Autonomous Weaponry & Modern Warfare',
    shortName: 'Autonomous Weapons',
    domain: 'Military Ethics & Geopolitics',
    complexity: 3,
    keywords: ['autonomous weapon', 'drone', 'lethal autonomous', 'military AI',
      'warfare', 'international law', 'targeting', 'accountability', 'robot',
      'combat', 'armed conflict', 'treaty', 'geopolitics', 'security']
  },
  {
    id: 'synthetic-biology',
    name: 'Synthetic Biology & Ecological Intervention',
    shortName: 'Synthetic Biology',
    domain: 'Genetics & Ecology',
    complexity: 3,
    keywords: ['synthetic biology', 'gene drive', 'engineered organism', 'ecosystem',
      'biological', 'intervention', 'microorganism', 'pathogen', 'biodiversity',
      'ecological engineering', 'lab-grown', 'biosafety', 'release']
  },
  {
    id: 'financialization',
    name: 'Financialization & Global Wealth Disparity',
    shortName: 'Financial Markets',
    domain: 'Macroeconomics & Social Justice',
    complexity: 3,
    keywords: ['financialization', 'wealth disparity', 'inequality', 'capital',
      'stock market', 'asset', 'hedge fund', 'fiscal policy', 'tax avoidance',
      'offshore', 'speculation', 'monetary policy', 'redistribution', 'poverty']
  },
  {
    id: 'transhumanism',
    name: 'Transhumanism & Human Augmentation',
    shortName: 'Transhumanism',
    domain: 'Philosophy & Future Studies',
    complexity: 3,
    keywords: ['transhumanism', 'augmentation', 'enhancement', 'posthuman',
      'cyborg', 'longevity', 'biohacking', 'singularity', 'implant',
      'human potential', 'cognitive', 'physical enhancement', 'ethical']
  }
];

// =============================================================================
// 3. TENSIONS
// =============================================================================

export const TENSIONS = [
  {
    id: 'innovation-vs-regulation',
    name: 'Innovation vs Regulation',
    pole1: 'the pace of innovation',
    pole2: 'the need for regulatory constraint'
  },
  {
    id: 'individual-vs-collective',
    name: 'Individual Freedom vs Collective Welfare',
    pole1: 'individual freedom',
    pole2: 'collective social welfare'
  },
  {
    id: 'efficiency-vs-equity',
    name: 'Efficiency vs Equity',
    pole1: 'economic efficiency',
    pole2: 'equitable distribution of outcomes'
  },
  {
    id: 'convenience-vs-independence',
    name: 'Convenience vs Human Independence',
    pole1: 'the convenience it provides',
    pole2: 'the erosion of human independence it causes'
  },
  {
    id: 'progress-vs-heritage',
    name: 'Progress vs Preservation',
    pole1: 'the imperatives of progress',
    pole2: 'the preservation of cultural and natural heritage'
  },
  {
    id: 'transparency-vs-privacy',
    name: 'Transparency vs Privacy',
    pole1: 'greater public transparency',
    pole2: 'the right to individual privacy'
  },
  {
    id: 'growth-vs-sustainability',
    name: 'Economic Growth vs Ecological Sustainability',
    pole1: 'economic growth',
    pole2: 'long-term ecological sustainability'
  },
  {
    id: 'national-vs-global',
    name: 'National Sovereignty vs Global Cooperation',
    pole1: 'national sovereignty and self-determination',
    pole2: 'the necessity of global governance frameworks'
  },
  {
    id: 'access-vs-quality',
    name: 'Democratisation vs Dilution of Standards',
    pole1: 'democratising access',
    pole2: 'maintaining rigorous standards'
  },
  {
    id: 'human-vs-machine',
    name: 'Human Judgement vs Algorithmic Optimisation',
    pole1: 'human deliberation and contextual judgement',
    pole2: 'algorithmic speed and statistical optimisation'
  },
  {
    id: 'short-term-vs-long-term',
    name: 'Immediate Benefit vs Long-Term Consequences',
    pole1: 'short-term measurable benefits',
    pole2: 'the potential for long-term irreversible harm'
  },
  {
    id: 'security-vs-freedom',
    name: 'Security vs Freedom',
    pole1: 'collective security and risk mitigation',
    pole2: 'the protection of individual freedoms'
  },
  {
    id: 'tradition-vs-change',
    name: 'Tradition vs Change',
    pole1: 'preserving established traditions and values',
    pole2: 'embracing progressive social change'
  },
  {
    id: 'local-vs-global',
    name: 'Local Identity vs Global Interconnection',
    pole1: 'the value of local identity and community',
    pole2: 'the benefits of global interconnection'
  }
];

// =============================================================================
// 4. SCOPES
// =============================================================================

export const SCOPES = [
  { id: 'individual', label: 'at the individual level',  framing: 'for individual citizens' },
  { id: 'national',  label: 'at the national level',     framing: 'for nation-states' },
  { id: 'global',    label: 'at the global level',       framing: 'for the international community' },
  { id: 'sectoral',  label: 'within a specific sector',  framing: 'across professional and institutional domains' }
];

// =============================================================================
// 5. STAKEHOLDERS
// =============================================================================

export const STAKEHOLDERS = [
  { id: 'individuals',   name: 'Individuals & Citizens' },
  { id: 'governments',   name: 'Governments & Regulators' },
  { id: 'corporations',  name: 'Technology & Corporate Sector' },
  { id: 'academia',      name: 'Academic & Research Institutions' },
  { id: 'civil-society', name: 'Civil Society & NGOs' },
  { id: 'future-gen',    name: 'Future Generations' },
  { id: 'vulnerable',    name: 'Marginalised & Vulnerable Populations' }
];

// =============================================================================
// 6. PROMPT TYPES
// =============================================================================

export const PROMPT_TYPES = [
  {
    id: 'to-what-extent',
    label: 'To What Extent',
    generate: function(subject, tension, scope) {
      return 'To what extent does ' + tension.pole1 + ' associated with ' + subject.name +
        ' outweigh ' + tension.pole2 + ' ' + scope.framing + '?';
    }
  },
  {
    id: 'evaluate',
    label: 'Evaluate the Claim',
    generate: function(subject, tension, scope) {
      return 'Evaluate the claim that ' + subject.name + ' poses greater risks than benefits ' +
        scope.label + ', particularly regarding ' + tension.name.toLowerCase() + '.';
    }
  },
  {
    id: 'argue-for-or-against',
    label: 'Argue For or Against',
    generate: function(subject, tension, scope) {
      return 'Argue for or against the proposition that stricter regulation of ' + subject.name +
        ' is essential ' + scope.label + '.';
    }
  },
  {
    id: 'discuss-both-sides',
    label: 'Discuss Both Sides',
    generate: function(subject, tension, scope) {
      return 'Discuss the view that ' + tension.pole1 + ' brought by ' + subject.name +
        ' must be balanced against ' + tension.pole2 + ' ' + scope.label + '.';
    }
  },
  {
    id: 'ethical-evaluation',
    label: 'Ethical Evaluation',
    generate: function(subject, tension, scope, stakeholders) {
      var sh = _stk(stakeholders);
      return 'Critically assess the ethical responsibilities of ' + sh +
        ' regarding ' + subject.name + ' ' + scope.framing + '.';
    }
  },
  {
    id: 'comparative-analysis',
    label: 'Comparative Analysis',
    generate: function(subject, tension, scope) {
      return 'Compare the relative weight of ' + tension.pole1 + ' and ' + tension.pole2 +
        ' when evaluating the societal impact of ' + subject.name + ' ' + scope.label + '.';
    }
  }
];

// =============================================================================
// 7. DIFFICULTY PROFILES
// =============================================================================

const DIFFICULTY_PROFILES = {
  C1: {
    cefrTarget: 'C1 / C2',
    type: 'C1/C2 Academic Essay',
    recommendedTime: '45 minutes',
    minWordCount: 220,
    maxWordCount: 260,
    preferredPromptTypes: ['to-what-extent', 'argue-for-or-against', 'discuss-both-sides'],
    preferredComplexities: [1, 2, 3]
  },
  C2: {
    cefrTarget: 'C2',
    type: 'C2 Proficiency Discursive Essay',
    recommendedTime: '50 minutes',
    minWordCount: 280,
    maxWordCount: 320,
    preferredPromptTypes: ['evaluate', 'ethical-evaluation', 'comparative-analysis'],
    preferredComplexities: [2, 3]
  }
};

// =============================================================================
// 8. TOPIC ADHERENCE — keyword-based enforcement (no external API)
// =============================================================================

/**
 * Checks whether an essay sufficiently addresses the obligatory Root Subject.
 * All matching is purely client-side: case-insensitive word-boundary substring search.
 *
 * Threshold:
 *   Subject → at least 2 distinct keyword matches
 *
 * @param {string} essayText
 * @param {Object} topic
 * @returns {{ passes: boolean, subjectOk: boolean,
 *             subjectFound: string[], subjectNeeded: number,
 *             subjectName: string, feedback: string }}
 */
export function checkTopicAdherence(essayText, topic) {
  if (!essayText || !topic) {
    return {
      passes: false,
      subjectOk: false,
      subjectFound: [],
      subjectNeeded: 2,
      subjectName: 'the subject',
      feedback: 'No essay or topic provided.'
    };
  }

  var lowerText = essayText.toLowerCase();

  function findKeywords(keywords) {
    if (!keywords || keywords.length === 0) return [];
    var found = [];
    keywords.forEach(function(kw) {
      if (!kw || typeof kw !== 'string') return;
      var trimmed = kw.trim();
      if (!trimmed) return;
      var escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var pattern = (trimmed.length <= 3)
        ? '\\b' + escaped + '\\b'
        : '\\b' + escaped;
      var regex = new RegExp(pattern, 'i');
      if (regex.test(lowerText) && !found.includes(trimmed)) {
        found.push(trimmed);
      }
    });
    return found;
  }

  var subjectKeywords = (topic.mainSubject && topic.mainSubject.keywords) ? topic.mainSubject.keywords.slice() : [];
  if (topic.mainSubject && topic.mainSubject.name) subjectKeywords.push(topic.mainSubject.name);
  if (topic.mainSubject && topic.mainSubject.shortName && !subjectKeywords.includes(topic.mainSubject.shortName)) {
    subjectKeywords.push(topic.mainSubject.shortName);
  }

  var subjectFound = findKeywords(subjectKeywords);
  var SUBJECT_MIN = 2;
  var subjectOk = subjectFound.length >= SUBJECT_MIN;
  var passes = subjectOk;

  var sName = topic.mainSubject ? topic.mainSubject.shortName || topic.mainSubject.name : 'the subject';

  var feedback = passes
    ? 'Essay sufficiently addresses the required root subject (' + sName + ').'
    : 'Your essay must address the root subject (' + sName + ' — at least ' + SUBJECT_MIN + ' core terms/concepts needed, currently ' + subjectFound.length + ') to satisfy the Obligatory Focus requirement.';

  return {
    passes: passes,
    subjectOk: subjectOk,
    subjectFound: subjectFound,
    subjectNeeded: SUBJECT_MIN,
    subjectName: sName,
    feedback: feedback
  };
}

// =============================================================================
// 9. VALIDATION
// =============================================================================

export function validateTopic(topic) {
  var errors = [];
  if (!topic.mainSubject)  errors.push('Missing mainSubject');
  if (!topic.tension)      errors.push('Missing tension');
  if (!topic.promptType)   errors.push('Missing promptType');
  if (!topic.scope)        errors.push('Missing scope');
  if (!topic.directive || topic.directive.trim().length < 20) errors.push('Directive too short');
  if (!topic.title || topic.title.trim().length < 5)          errors.push('Title too short');
  return { valid: errors.length === 0, errors: errors };
}

// =============================================================================
// 10. COOLDOWN / REPETITION PREVENTION
// =============================================================================

const COOLDOWN_SIZE = 8;
const _recentSubjects = [];

function _markUsed(subjectId) {
  _recentSubjects.push(subjectId);
  if (_recentSubjects.length > COOLDOWN_SIZE) _recentSubjects.shift();
}

function _isOnCooldown(subjectId) {
  return _recentSubjects.includes(subjectId);
}

// =============================================================================
// 11. INTERNAL HELPERS
// =============================================================================

function _pick(arr, rng) {
  rng = rng || Math.random;
  return arr[Math.floor(rng() * arr.length)];
}

function _weightedPick(arr, weightFn, rng) {
  rng = rng || Math.random;
  var weights = arr.map(weightFn);
  var total = weights.reduce(function(s, w) { return s + w; }, 0);
  var r = rng() * total;
  for (var i = 0; i < arr.length; i++) {
    r -= weights[i];
    if (r <= 0) return arr[i];
  }
  return arr[arr.length - 1];
}

function _stk(stakeholders) {
  if (!stakeholders || stakeholders.length === 0) return 'relevant stakeholders';
  if (stakeholders.length === 1) return stakeholders[0].name.toLowerCase();
  var last = stakeholders[stakeholders.length - 1].name.toLowerCase();
  var rest = stakeholders.slice(0, -1).map(function(s) { return s.name.toLowerCase(); });
  return rest.join(', ') + ' and ' + last;
}

function _buildTitle(subject, tension) {
  var subjLabel = subject.shortName || subject.name;
  var patterns = [
    function() { return subject.name; },
    function() { return subject.name + ': ' + tension.name; },
    function() { return subjLabel + ' — ' + tension.name; }
  ];
  return _pick(patterns)();
}

// =============================================================================
// 12. CORE TOPIC GENERATOR
// =============================================================================

export function generateTopicFromTree(subject, targetLevelOrOverrides, maybeOverrides) {
  var targetLevel = 'C1';
  var overrides = {};

  if (targetLevelOrOverrides === 'C1' || targetLevelOrOverrides === 'C2' || targetLevelOrOverrides === undefined) {
    targetLevel = targetLevelOrOverrides || 'C1';
    overrides = maybeOverrides || {};
  } else if (targetLevelOrOverrides && typeof targetLevelOrOverrides === 'object') {
    overrides = targetLevelOrOverrides;
  }

  var sub = (typeof subject === 'string')
    ? (MAIN_SUBJECTS.find(function(s) { return s.id === subject; }) || MAIN_SUBJECTS[0])
    : subject;

  var tension = (overrides.tension && typeof overrides.tension === 'object')
    ? overrides.tension
    : TENSIONS[0];

  var scope         = overrides.scope       || SCOPES[1];
  var promptTypeObj = overrides.promptType  || PROMPT_TYPES[0];
  var stakeholders  = overrides.stakeholders || [STAKEHOLDERS[0], STAKEHOLDERS[1]];
  var profile       = DIFFICULTY_PROFILES[targetLevel] || DIFFICULTY_PROFILES.C1;

  var directive = overrides.customDirective
    || promptTypeObj.generate(sub, tension, scope, stakeholders);

  var title = overrides.customTitle || _buildTitle(sub, tension);
  var id    = overrides.id || ('tree-' + sub.id);

  return {
    id: id,
    title: title,
    directive: directive,
    mainSubject: sub,
    complexity: sub.complexity || 2,
    complexityLabel: sub.complexity === 1 ? 'Easy' : (sub.complexity === 2 ? 'Medium' : 'Hard'),
    category: sub.domain || 'Contemporary Academic Discourse',
    type: profile.type,
    cefrTarget: profile.cefrTarget,
    recommendedTime: profile.recommendedTime,
    tension: tension,
    scope: scope,
    stakeholders: stakeholders,
    promptType: promptTypeObj,
    targetLevel: targetLevel,
    seed: {
      subjectId: sub.id,
      tensionId: tension.id,
      promptTypeId: promptTypeObj.id,
      scopeId: scope.id,
      stakeholderIds: stakeholders.map(function(s) { return s.id; }),
      targetLevel: targetLevel
    }
  };
}

// =============================================================================
// 13. FULLY RANDOMIZED TOPIC
// =============================================================================

export function generateRandomTreeTopic(targetLevel, excludeSubjectId, rng, difficultyTier) {
  targetLevel      = targetLevel || 'C1';
  excludeSubjectId = excludeSubjectId || null;
  rng              = rng || Math.random;

  var tier = null;
  if (difficultyTier === 1 || difficultyTier === '1' || difficultyTier === 'easy') tier = 1;
  else if (difficultyTier === 2 || difficultyTier === '2' || difficultyTier === 'medium') tier = 2;
  else if (difficultyTier === 3 || difficultyTier === '3' || difficultyTier === 'hard') tier = 3;

  var profile = DIFFICULTY_PROFILES[targetLevel] || DIFFICULTY_PROFILES.C1;
  var preferredComplexities = tier ? [tier] : (profile.preferredComplexities || [1, 2, 3]);

  // Step 1: pick subject (respecting tier, exclusion, and cooldown)
  var eligibleSubjects = MAIN_SUBJECTS.filter(function(s) {
    var notExcluded = s.id !== excludeSubjectId && !_isOnCooldown(s.id);
    return tier ? (notExcluded && s.complexity === tier) : notExcluded;
  });
  if (eligibleSubjects.length === 0) {
    eligibleSubjects = MAIN_SUBJECTS.filter(function(s) {
      var notExcluded = s.id !== excludeSubjectId;
      return tier ? (notExcluded && s.complexity === tier) : notExcluded;
    });
  }
  if (eligibleSubjects.length === 0) {
    eligibleSubjects = MAIN_SUBJECTS.filter(function(s) { return s.id !== excludeSubjectId; });
  }
  var subject = _weightedPick(
    eligibleSubjects,
    function(s) { return preferredComplexities.includes(s.complexity) ? 2 : 1; },
    rng
  );
  _markUsed(subject.id);

  // Step 2: tension
  var tension = _pick(TENSIONS, rng);

  // Step 3: scope
  var scope = _pick(SCOPES, rng);

  // Step 4: stakeholders (2-3 distinct)
  var shuffled = STAKEHOLDERS.slice().sort(function() { return rng() - 0.5; });
  var stakeholders = shuffled.slice(0, 1 + Math.floor(rng() * 2) + 1);

  // Step 5: prompt type (weighted by difficulty profile)
  var preferredSet = {};
  profile.preferredPromptTypes.forEach(function(id) { preferredSet[id] = true; });
  var promptType = _weightedPick(
    PROMPT_TYPES,
    function(pt) { return preferredSet[pt.id] ? 2 : 1; },
    rng
  );

  var topic = generateTopicFromTree(subject, targetLevel, {
    tension: tension, scope: scope, stakeholders: stakeholders, promptType: promptType
  });

  var validation = validateTopic(topic);
  if (!validation.valid) {
    console.warn('[FluentEdge] Topic validation warnings:', validation.errors);
  }

  return topic;
}

/**
 * Returns the default starting topic for the website.
 * Always returns a consistent, accessible Easy-tier topic (Social Media & Daily Life).
 */
export function getDefaultStartingTopic(targetLevel = 'C1') {
  var subject = MAIN_SUBJECTS.find(function(s) { return s.id === 'social-media-daily'; }) || MAIN_SUBJECTS[0];
  var promptType = PROMPT_TYPES.find(function(p) { return p.id === 'evaluate'; }) || PROMPT_TYPES[1];
  var scope = SCOPES.find(function(sc) { return sc.id === 'individual'; }) || SCOPES[0];
  var tension = TENSIONS.find(function(tn) { return tn.id === 'convenience-vs-independence'; }) || TENSIONS[3];
  return generateTopicFromTree(subject, targetLevel, {
    promptType: promptType,
    scope: scope,
    tension: tension,
    customTitle: subject.name
  });
}

// =============================================================================
// 14. PROFESSIONAL TECH TOPIC ENGINE (Exclusive Workplace & Tech Curriculum)
// =============================================================================

export const TECH_MAIN_SUBJECTS = [
  // ── EASY (complexity: 1) ─────────────────────────────────────────────────
  {
    id: 'tech-remote-collaboration',
    name: 'Remote Engineering & Async Collaboration',
    shortName: 'Async Engineering',
    domain: 'Workplace Operations & Remote Culture',
    complexity: 1,
    keywords: ['async', 'remote', 'slack', 'zoom', 'documentation', 'collaboration',
      'standup', 'time zone', 'distributed team', 'communication', 'workflow',
      'meeting', 'handover', 'telework', 'workplace']
  },
  {
    id: 'tech-code-reviews',
    name: 'Code Review Standards & Pull Request Culture',
    shortName: 'Code Reviews',
    domain: 'Software Quality & Team Dynamics',
    complexity: 1,
    keywords: ['pull request', 'code review', 'pr', 'peer review', 'merge',
      'reviewer', 'feedback', 'style guide', 'linter', 'standards',
      'nitpick', 'approval', 'git', 'refactor', 'codebase']
  },
  {
    id: 'tech-incident-postmortems',
    name: 'Blameless Incident Post-Mortems & On-Call Health',
    shortName: 'Incident Post-Mortems',
    domain: 'SRE & Operations Culture',
    complexity: 1,
    keywords: ['postmortem', 'incident', 'on-call', 'outage', 'downtime',
      'pager', 'root cause', 'retrospective', 'timeline', 'blameless',
      'action items', 'alerting', 'runbook', 'slo', 'burnout']
  },
  {
    id: 'tech-developer-onboarding',
    name: 'Engineering Onboarding & Knowledge Transfer',
    shortName: 'Developer Onboarding',
    domain: 'Engineering Enablement & Culture',
    complexity: 1,
    keywords: ['onboarding', 'documentation', 'mentorship', 'knowledge sharing',
      'dev environment', 'setup', 'new hire', 'ramping up', 'wiki',
      'pairing', 'guidelines', 'developer ergonomics', 'ramp-up']
  },
  {
    id: 'tech-agile-velocity',
    name: 'Agile Sprints, Estimation & Delivery Velocity',
    shortName: 'Agile Velocity',
    domain: 'Product Delivery & Project Management',
    complexity: 1,
    keywords: ['sprint', 'agile', 'scrum', 'velocity', 'estimation',
      'story points', 'backlog', 'ticket', 'jira', 'deadline',
      'milestone', 'iteration', 'deliverable', 'kanban', 'scope creep']
  },
  {
    id: 'tech-cloud-migration-basics',
    name: 'SaaS Adoption & Cloud Storage Migration',
    shortName: 'Cloud Migration',
    domain: 'Enterprise IT & Infrastructure',
    complexity: 1,
    keywords: ['cloud migration', 'saas', 'cloud storage', 'aws', 'azure',
      'gcp', 'vendor', 'migration', 'hosting', 'infrastructure',
      'lift and shift', 'backup', 'redundancy', 'storage', 'provider']
  },

  // ── MEDIUM (complexity: 2) ───────────────────────────────────────────────
  {
    id: 'tech-microservices-monolith',
    name: 'Microservices vs Modular Monolith Architecture',
    shortName: 'Microservices vs Monolith',
    domain: 'Distributed Systems Architecture',
    complexity: 2,
    keywords: ['microservices', 'monolith', 'service boundary', 'modular',
      'distributed', 'coupling', 'rpc', 'grpc', 'latency', 'deployment',
      'network call', 'domain-driven design', 'subdomain', 'cohesion']
  },
  {
    id: 'tech-ci-cd-automation',
    name: 'Continuous Integration & Automated Deployment Pipelines',
    shortName: 'CI/CD & Deployment',
    domain: 'DevOps & Release Engineering',
    complexity: 2,
    keywords: ['ci/cd', 'continuous integration', 'pipeline', 'deployment',
      'automated testing', 'artifact', 'canary', 'blue-green', 'staging',
      'production', 'release', 'regression', 'rollback', 'gitops']
  },
  {
    id: 'tech-technical-debt',
    name: 'Technical Debt & Legacy Code Modernization',
    shortName: 'Technical Debt',
    domain: 'Software Maintenance & Quality',
    complexity: 2,
    keywords: ['technical debt', 'legacy code', 'refactoring', 'code smell',
      'maintainability', 'churn', 'architecture', 'rewrite', 'tech debt',
      'modularity', 'deprecate', 'clean code', 'dependency']
  },
  {
    id: 'tech-cloud-finops',
    name: 'Cloud FinOps & Infrastructure Cost Optimization',
    shortName: 'Cloud FinOps',
    domain: 'Cloud Economics & Operations',
    complexity: 2,
    keywords: ['finops', 'cloud cost', 'over-provisioning', 'compute',
      'spending', 'infrastructure cost', 'aws bill', 'reserved instances',
      'auto-scaling', 'unit economics', 'budget', 'resource allocation']
  },
  {
    id: 'tech-cybersecurity-zero-trust',
    name: 'Zero-Trust Architecture & Identity Governance',
    shortName: 'Zero-Trust Security',
    domain: 'Information Security & Compliance',
    complexity: 2,
    keywords: ['zero-trust', 'identity', 'authentication', 'authorization',
      'least privilege', 'mfa', 'perimeter', 'access control', 'rbac',
      'iam', 'credentials', 'attack vector', 'security posture']
  },
  {
    id: 'tech-api-design-contracts',
    name: 'API Versioning, GraphQL & Contract Stability',
    shortName: 'API Design & Contracts',
    domain: 'API Engineering & Integration',
    complexity: 2,
    keywords: ['api', 'rest', 'graphql', 'versioning', 'contract',
      'breaking change', 'endpoint', 'payload', 'schema',
      'backward compatibility', 'deprecation', 'openapi', 'sdk']
  },
  {
    id: 'tech-product-eng-alignment',
    name: 'Engineering vs Product Management Trade-Offs',
    shortName: 'Engineering vs Product',
    domain: 'Cross-Functional Strategy',
    complexity: 2,
    keywords: ['product manager', 'engineering lead', 'feature roadmap',
      'trade-off', 'business requirement', 'scope creep', 'user research',
      'mvp', 'stakeholder', 'prioritization', 'kpi', 'roi']
  },
  {
    id: 'tech-data-pipelines-governance',
    name: 'Data Engineering, Lakes & ETL Governance',
    shortName: 'Data Pipelines & Lakes',
    domain: 'Data Engineering & Analytics',
    complexity: 2,
    keywords: ['etl', 'data pipeline', 'data lake', 'warehouse', 'schema',
      'lineage', 'kafka', 'streaming', 'batch', 'data quality',
      'telemetry', 'analytics', 'snowflake', 'databricks']
  },

  // ── HARD (complexity: 3) ─────────────────────────────────────────────────
  {
    id: 'tech-enterprise-ai-llm',
    name: 'Enterprise LLM Deployment, RAG & Hallucination Guardrails',
    shortName: 'Enterprise LLM & RAG',
    domain: 'Applied AI & MLOps',
    complexity: 3,
    keywords: ['llm', 'generative ai', 'rag', 'hallucination', 'vector database',
      'embeddings', 'fine-tuning', 'prompt engineering', 'guardrails',
      'model drift', 'token cost', 'ai safety', 'context window']
  },
  {
    id: 'tech-distributed-consensus',
    name: 'Distributed Consensus, Sharding & CAP Theorem Trade-Offs',
    shortName: 'Distributed Consensus',
    domain: 'High-Scale Distributed Systems',
    complexity: 3,
    keywords: ['distributed systems', 'consensus', 'raft', 'paxos', 'cap theorem',
      'sharding', 'eventual consistency', 'replication', 'partition tolerance',
      'throughput', 'high availability', 'leader election', 'concurrency']
  },
  {
    id: 'tech-supply-chain-security',
    name: 'Open-Source Supply Chain Security & SBOM Governance',
    shortName: 'Supply Chain Security',
    domain: 'Infosec & Dependency Management',
    complexity: 3,
    keywords: ['supply chain', 'open-source', 'vulnerability', 'sbom',
      'cve', 'dependency', 'malicious package', 'zero-day', 'cve patch',
      'audit', 'licensing', 'npm', 'lockfile']
  },
  {
    id: 'tech-observability-slo',
    name: 'Distributed Tracing, Observability & Error Budgets (SLOs)',
    shortName: 'Observability & SLOs',
    domain: 'Site Reliability Engineering (SRE)',
    complexity: 3,
    keywords: ['observability', 'telemetry', 'distributed tracing', 'slo',
      'sli', 'sla', 'error budget', 'metrics', 'logs', 'spans',
      'alert fatigue', 'latency percentiles', 'p99']
  },
  {
    id: 'tech-cloud-lockin-multicloud',
    name: 'Proprietary Cloud Lock-In vs Multi-Cloud Portability',
    shortName: 'Cloud Lock-In & Portability',
    domain: 'Infrastructure Strategy & Enterprise Architecture',
    complexity: 3,
    keywords: ['vendor lock-in', 'multi-cloud', 'portability', 'kubernetes',
      'terraform', 'cloud-native', 'egress cost', 'proprietary api',
      'hybrid cloud', 'exit strategy', 'infrastructure as code']
  },
  {
    id: 'tech-ai-autonomous-agents',
    name: 'Autonomous AI Agents in Production & Human-in-the-Loop',
    shortName: 'Autonomous AI Agents',
    domain: 'Agentic AI & Systems Engineering',
    complexity: 3,
    keywords: ['autonomous agents', 'agentic', 'human-in-the-loop', 'tool calling',
      'safety guardrails', 'execution sandbox', 'unintended consequences',
      'audit log', 'delegation', 'deterministic', 'stochastic']
  }
];


export const TECH_TENSIONS = [
  {
    id: 'velocity-vs-reliability',
    name: 'Velocity vs Reliability',
    pole1: 'accelerating feature release velocity',
    pole2: 'maintaining strict system reliability and low error budgets'
  },
  {
    id: 'build-vs-buy',
    name: 'Build In-House vs Buy Vendor SaaS',
    pole1: 'building bespoke in-house software tailored to unique requirements',
    pole2: 'procuring commercial vendor SaaS to minimize time-to-market'
  },
  {
    id: 'technical-purity-vs-pragmatism',
    name: 'Technical Purity vs Pragmatic Delivery',
    pole1: 'rigorous architectural elegance and complete technical debt eradication',
    pole2: 'pragmatic compromises to meet competitive delivery deadlines'
  },
  {
    id: 'innovation-vs-stability',
    name: 'Innovation vs Battle-Tested Stability',
    pole1: 'adopting modern, cutting-edge frameworks and AI capabilities',
    pole2: 'standardizing on mature, battle-tested infrastructure stacks'
  },
  {
    id: 'security-vs-ergonomics',
    name: 'Security Guardrails vs Developer Ergonomics',
    pole1: 'enforcing rigorous zero-trust controls and mandatory compliance gates',
    pole2: 'preserving seamless developer ergonomics and frictionless workflows'
  },
  {
    id: 'automation-vs-human-in-the-loop',
    name: 'Autonomous Automation vs Human In-The-Loop',
    pole1: 'fully autonomous agentic pipelines and automated self-healing mechanisms',
    pole2: 'mandatory human review, sign-offs, and contextual operational oversight'
  }
];

export const TECH_SCOPES = [
  { id: 'team',       label: 'across core engineering squads',         framing: 'for software development teams' },
  { id: 'enterprise', label: 'at the enterprise infrastructure tier',   framing: 'for engineering leadership and enterprise architects' },
  { id: 'cloud',      label: 'across distributed multi-cloud services', framing: 'for cloud infrastructure and platform operations' },
  { id: 'client',     label: 'at the customer-facing SLA level',       framing: 'for enterprise clients and product end-users' }
];

export const TECH_STAKEHOLDERS = [
  { id: 'engineers',   name: 'Software Engineers & Technical Leads' },
  { id: 'sre',         name: 'Site Reliability & DevOps Engineers' },
  { id: 'product',     name: 'Product Management & UX Designers' },
  { id: 'security',    name: 'Information Security & Compliance Officers' },
  { id: 'executives',  name: 'Engineering Leadership (CTO & VP of Engineering)' },
  { id: 'customers',   name: 'Enterprise Customers & End Users' }
];

export const TECH_PROMPT_TYPES = [
  {
    id: 'adr-proposal',
    label: 'Architectural Decision Record (ADR) & Engineering Proposal',
    generate: function(subject, tension, scope, stakeholders) {
      var sh = _stk(stakeholders);
      return 'Draft a formal Architectural Decision Record (ADR) and engineering proposal evaluating whether ' +
        subject.name + ' warrants adoption ' + scope.label + '. Address the concerns of ' + sh + ', critically balancing ' +
        tension.pole1 + ' against ' + tension.pole2 + '.';
    }
  },
  {
    id: 'executive-memo',
    label: 'Executive Leadership Memo',
    generate: function(subject, tension, scope) {
      return 'Synthesise a strategic executive memo directed to the CTO and engineering leadership analyzing the operational implications of ' +
        subject.name + ' ' + scope.framing +
        '. Formulate concrete recommendations resolving the tension between ' + tension.pole1 +
        ' and ' + tension.pole2 + '.';
    }
  },
  {
    id: 'trade-off-critique',
    label: 'Technical Trade-Off & Risk Analysis',
    generate: function(subject, tension, scope) {
      return 'Deliver a rigorous technical critique evaluating ' + subject.name +
        ' ' + scope.label + '. Discuss the extent to which ' + tension.pole1 + ' must be tempered by ' +
        tension.pole2 + '.';
    }
  },
  {
    id: 'system-modernization',
    label: 'System Modernization & Operational Strategy',
    generate: function(subject, tension, scope, stakeholders) {
      var sh = _stk(stakeholders);
      return 'Critically assess the operational viability of adopting ' + subject.name +
        ' ' + scope.framing + '. Deliberate whether ' + tension.pole1 + ' justifies the strategic risks to ' +
        sh + ' when weighed against ' + tension.pole2 + '.';
    }
  }
];

function _buildTechTitle(subject, tension) {
  var subjLabel = subject.shortName || subject.name;
  var patterns = [
    function() { return subject.name; },
    function() { return subject.name + ': ' + tension.name; },
    function() { return subjLabel + ' — ' + tension.name; }
  ];
  return _pick(patterns)();
}

const TECH_COOLDOWN_SIZE = 8;
const _recentTechSubjects = [];

function _markTechUsed(subjectId) {
  _recentTechSubjects.push(subjectId);
  if (_recentTechSubjects.length > TECH_COOLDOWN_SIZE) _recentTechSubjects.shift();
}

function _isTechOnCooldown(subjectId) {
  return _recentTechSubjects.includes(subjectId);
}

export function generateRandomTechTreeTopic(targetLevel, excludeSubjectId, rng, difficultyTier) {
  targetLevel      = targetLevel || 'C1';
  excludeSubjectId = excludeSubjectId || null;
  rng              = rng || Math.random;

  var tier = null;
  if (difficultyTier === 1 || difficultyTier === '1' || difficultyTier === 'easy') tier = 1;
  else if (difficultyTier === 2 || difficultyTier === '2' || difficultyTier === 'medium') tier = 2;
  else if (difficultyTier === 3 || difficultyTier === '3' || difficultyTier === 'hard') tier = 3;

  var profile = DIFFICULTY_PROFILES[targetLevel] || DIFFICULTY_PROFILES.C1;
  var preferredComplexities = tier ? [tier] : (profile.preferredComplexities || [1, 2, 3]);

  // Step 1: pick tech subject (respecting tier, exclusion, and cooldown)
  var eligibleSubjects = TECH_MAIN_SUBJECTS.filter(function(s) {
    var notExcluded = s.id !== excludeSubjectId && !_isTechOnCooldown(s.id);
    return tier ? (notExcluded && s.complexity === tier) : notExcluded;
  });
  if (eligibleSubjects.length === 0) {
    eligibleSubjects = TECH_MAIN_SUBJECTS.filter(function(s) {
      var notExcluded = s.id !== excludeSubjectId;
      return tier ? (notExcluded && s.complexity === tier) : notExcluded;
    });
  }
  if (eligibleSubjects.length === 0) {
    eligibleSubjects = TECH_MAIN_SUBJECTS.filter(function(s) { return s.id !== excludeSubjectId; });
  }
  if (eligibleSubjects.length === 0) {
    eligibleSubjects = TECH_MAIN_SUBJECTS;
  }
  var subject = _weightedPick(
    eligibleSubjects,
    function(s) { return preferredComplexities.includes(s.complexity) ? 2 : 1; },
    rng
  );
  _markTechUsed(subject.id);

  // Step 2: tension
  var tension = _pick(TECH_TENSIONS, rng);

  // Step 3: scope
  var scope = _pick(TECH_SCOPES, rng);

  // Step 4: stakeholders (2 distinct)
  var shuffled = TECH_STAKEHOLDERS.slice().sort(function() { return rng() - 0.5; });
  var stakeholders = shuffled.slice(0, 1 + Math.floor(rng() * 2) + 1);

  // Step 5: prompt type
  var promptType = _pick(TECH_PROMPT_TYPES, rng);

  var directive = promptType.generate(subject, tension, scope, stakeholders);
  var title = _buildTechTitle(subject, tension);
  var id = 'tech-tree-' + subject.id;

  var topic = {
    id: id,
    title: title,
    directive: directive,
    mainSubject: subject,
    complexity: subject.complexity || 2,
    complexityLabel: subject.complexity === 1 ? 'Easy' : (subject.complexity === 2 ? 'Medium' : 'Hard'),
    category: subject.domain || 'Software Engineering & Enterprise Tech',
    type: targetLevel === 'C2' ? 'C2 Tech Executive Strategic Brief' : 'C1 Professional Tech Proposal & Architecture Review',
    cefrTarget: profile.cefrTarget,
    recommendedTime: profile.recommendedTime,
    tension: tension,
    scope: scope,
    stakeholders: stakeholders,
    promptType: promptType,
    targetLevel: targetLevel,
    isTechTopic: true,
    seed: {
      subjectId: subject.id,
      tensionId: tension.id,
      promptTypeId: promptType.id,
      scopeId: scope.id,
      stakeholderIds: stakeholders.map(function(s) { return s.id; }),
      targetLevel: targetLevel
    }
  };

  return topic;
}

// =============================================================================
// 15. LEGACY SEED TOPICS (backward compat)
// =============================================================================

export const TOPICS = [
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'artificial-intelligence'; }),
    'C1',
    {
      id: 'ai-ethics-autonomy',
      customTitle: 'Artificial Intelligence & Moral Agency',
      customDirective: 'Write an academic essay examining the influence of Artificial Intelligence on morality and human agency. Discuss whether algorithmic delegation threatens societal autonomy.',
      tension: TENSIONS.find(function(t) { return t.id === 'convenience-vs-independence'; }),
      scope: SCOPES.find(function(s) { return s.id === 'individual'; }),
      stakeholders: [STAKEHOLDERS[0], STAKEHOLDERS[2]]
    }
  ),
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'algorithms'; }),
    'C1',
    {
      id: 'algorithms-social-media-addiction',
      customTitle: 'Algorithmic Systems & Institutional Governance',
      customDirective: 'Evaluate the effects of algorithmic recommendation architectures on behavioural addiction, and assess the adequacy of current regulatory frameworks.',
      tension: TENSIONS.find(function(t) { return t.id === 'innovation-vs-regulation'; }),
      scope: SCOPES.find(function(s) { return s.id === 'national'; }),
      stakeholders: [STAKEHOLDERS[2], STAKEHOLDERS[1]]
    }
  ),
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'epistemic-authority'; }),
    'C2',
    {
      id: 'epistemic-authority-truth',
      customTitle: 'Epistemic Authority & Post-Empirical Discourse',
      customDirective: 'Deliver a rigorous discursive critique evaluating how the fragmentation of epistemic authority destabilises democratic consensus and discursive integrity.',
      tension: TENSIONS.find(function(t) { return t.id === 'transparency-vs-privacy'; }) || TENSIONS[0],
      scope: SCOPES.find(function(s) { return s.id === 'global'; }) || SCOPES[0],
      stakeholders: [STAKEHOLDERS[1], STAKEHOLDERS[3]]
    }
  ),
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'transhumanism'; }),
    'C2',
    {
      id: 'biotech-transhumanism-ethics',
      customTitle: 'Biotechnological Enhancement & Transhumanism',
      customDirective: 'Synthesise competing philosophical arguments regarding whether transhumanist augmentation preserves or dismantles human identity and existential ethics.',
      tension: TENSIONS.find(function(t) { return t.id === 'human-vs-machine'; }) || TENSIONS[0],
      scope: SCOPES.find(function(s) { return s.id === 'global'; }) || SCOPES[0],
      stakeholders: [STAKEHOLDERS[0], STAKEHOLDERS[4]]
    }
  )
];

// =============================================================================
// 15. CEFR DESCRIPTORS
// =============================================================================

export const CEFR_DESCRIPTORS = {
  C2: {
    band: 'Band 5 (C2 - Mastery)',
    minScore: 85,
    summary: 'Exceeds C1 requirements. Demonstrates effortless command of complex syntax, nuanced academic register, sophisticated idiomatic collocations, and masterful cohesion.',
    badgeClass: 'badge-c2'
  },
  C1: {
    band: 'Band 4 (Estimated C1 Level)',
    minScore: 70,
    summary: 'Meets full C1 standard. Sustained formal academic register, flexible use of complex structures (inversions, clefts), precise lexical choice, clear paragraph architecture.',
    badgeClass: 'badge-c1'
  },
  B2: {
    band: 'Band 2-3 (B2 - Vantage / Upper-Intermediate)',
    minScore: 50,
    summary: 'Competent communication, but lacks sufficient C1 syntactic complexity, range of academic collocations, or sustained formal register.',
    badgeClass: 'badge-b2'
  },
  B1: {
    band: 'Band 1 (B1 - Threshold)',
    minScore: 0,
    summary: 'Significantly below C1 standard. Repetitive vocabulary, basic sentence structures, and lack of advanced cohesive linkers.',
    badgeClass: 'badge-b1'
  }
};
