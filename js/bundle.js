/**
 * FluentEdge: C1â€“C2 English Training - Standalone Unified Bundle
 * Works directly on file:// as well as localhost http://
 */

(function() {
  'use strict';

  // ==========================================
  // 1. VOCABULARY LEXICON (2,100+ C1/C2 WORDS)
  // ==========================================
/**
 * FluentEdge C1/C2 Vocabulary Lexicon
 * Auto-generated from data/vocabulary.csv
 * Total entries: 2136
 */
const VOCABULARY_LEXICON = [
  {
    "headword": "exterior",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the outer surface, external boundary, or outward appearance"
  },
  {
    "headword": "cloak",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a loose outer garment, or a disguise concealing something"
  },
  {
    "headword": "timid",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing a lack of courage, confidence, and easily frightened"
  },
  {
    "headword": "reluctantly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with hesitation, reluctance, or unwillingness"
  },
  {
    "headword": "complexity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of being intricate or composed of interconnected parts"
  },
  {
    "headword": "concur",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to agree with an opinion, or occur at the same time"
  },
  {
    "headword": "avid",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing a keen interest in or enthusiasm for"
  },
  {
    "headword": "marvel",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to be filled with wonder, astonishment, or admiration"
  },
  {
    "headword": "wing",
    "pos": "noun",
    "cefr": "C1",
    "definition": "lateral section or annex of a larger structure or organization"
  },
  {
    "headword": "enviable",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "arousing or likely to arouse envy; highly desirable"
  },
  {
    "headword": "organizational",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to structured coordination, management, and planning"
  },
  {
    "headword": "psychiatrist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a medical physician specializing in mental disorders"
  },
  {
    "headword": "psychiatric",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to the diagnosis and treatment of mental illness"
  },
  {
    "headword": "clinical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to medical diagnosis, or detached and unemotional"
  },
  {
    "headword": "corps",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an organized subdivision of military forces or specialists"
  },
  {
    "headword": "forensic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to scientific methods applied in crime investigation"
  },
  {
    "headword": "juvenile",
    "pos": "noun",
    "cefr": "C1",
    "definition": "youthful, immature, or a person not yet an adult"
  },
  {
    "headword": "juvenile",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "youthful, immature, or a person not yet an adult"
  },
  {
    "headword": "jurisdiction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the official power to make legal decisions and enforce laws"
  },
  {
    "headword": "accustomed",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "customary or usual; thoroughly familiar with something"
  },
  {
    "headword": "trauma",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a deeply distressing or disturbing experience; physical wound"
  },
  {
    "headword": "traumatic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "emotionally disturbing or distressing; causing psychological wound"
  },
  {
    "headword": "constraint",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a limitation, restriction, or stricture upon freedom"
  },
  {
    "headword": "revealing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "making interesting or significant information clearly known"
  },
  {
    "headword": "eccentric",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unconventional, slightly strange, and idiosyncratic in behavior"
  },
  {
    "headword": "sanctity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state or quality of being holy, sacred, or inviolable"
  },
  {
    "headword": "conform",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to comply with societal rules, standards, or peer norms"
  },
  {
    "headword": "norms",
    "pos": "noun",
    "cefr": "C1",
    "definition": "standard patterns of social behavior expected within a group"
  },
  {
    "headword": "quirk",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a peculiar behavioral habit, strange aspect, or twist"
  },
  {
    "headword": "oddity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a strange, peculiar, or unusual person, thing, or trait"
  },
  {
    "headword": "compel",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to force, constrain, or powerfully induce an action"
  },
  {
    "headword": "compulsion",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an irresistible, irrational urge to perform an action"
  },
  {
    "headword": "conceive",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to formulate an idea in the mind, or become pregnant"
  },
  {
    "headword": "conceivable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "capable of being imagined, grasped, or mentally believed"
  },
  {
    "headword": "assertion",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a confident, decisive, and forceful declaration of fact"
  },
  {
    "headword": "individuality",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality or character that distinguishes a person from all"
  },
  {
    "headword": "psyche",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the human soul, mind, unconscious spirit, or personality"
  },
  {
    "headword": "conformity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "compliance with standards, regulations, or conventional norms"
  },
  {
    "headword": "unconventional",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "not conforming to accepted societal rules or orthodox practices"
  },
  {
    "headword": "congregate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to gather into a crowd, collective assembly, or mass"
  },
  {
    "headword": "rally",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to bring together again in order to inspire renewed effort"
  },
  {
    "headword": "resent",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to feel bitterness or indignation at a person or circumstance"
  },
  {
    "headword": "self-conscious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "feeling unduly aware of oneself, one's appearance, or actions"
  },
  {
    "headword": "wary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "marked by keen vigilance, caution, and prudent suspicion"
  },
  {
    "headword": "stoke",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to encourage, fuel, or incite strong emotions or physical fire"
  },
  {
    "headword": "dynamically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a way that is vigorous, energetic, and constantly changing"
  },
  {
    "headword": "hostess",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a woman who entertains or welcomes guests hospitably"
  },
  {
    "headword": "perpetuate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make something continue indefinitely, especially an error"
  },
  {
    "headword": "naturalness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of being spontaneous, genuine, and unforced"
  },
  {
    "headword": "exhibitionist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who behaves extravagantly to attract public attention"
  },
  {
    "headword": "isolate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to place apart or detach from others in solitude"
  },
  {
    "headword": "isolated",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "far away from others; solitary, remote, or insulated"
  },
  {
    "headword": "humble",
    "pos": "verb",
    "cefr": "C1",
    "definition": "having a modest estimate of one's importance; or to demean"
  },
  {
    "headword": "humble",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having a modest estimate of one's importance; or to demean"
  },
  {
    "headword": "refreshingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an invigorating, pleasantly new, and welcome manner"
  },
  {
    "headword": "effortless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "requiring no apparent effort; easy, natural, and graceful"
  },
  {
    "headword": "vegetation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "plant life considered collectively in a particular habitat"
  },
  {
    "headword": "brief",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to instruct or inform someone thoroughly in advance"
  },
  {
    "headword": "respite",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a short period of rest or relief from something difficult"
  },
  {
    "headword": "suffice",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to be enough or adequate; meet the needs of a situation"
  },
  {
    "headword": "purity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "freedom from adulteration, contamination, or moral guilt"
  },
  {
    "headword": "gruelling",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "extremely tiring, demanding, punishing, and arduous to endure"
  },
  {
    "headword": "cast",
    "pos": "noun",
    "cefr": "C1",
    "definition": "plaster cast, mold"
  },
  {
    "headword": "cast",
    "pos": "verb",
    "cefr": "C1",
    "definition": "hire actors"
  },
  {
    "headword": "cast",
    "pos": "verb",
    "cefr": "C1",
    "definition": "say or suggest something (e.g. doubt)"
  },
  {
    "headword": "comprise",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to consist of, be made up of, or contain elements"
  },
  {
    "headword": "plaster",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a soft mixture used for coating walls, or apply a cast"
  },
  {
    "headword": "plaster",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a soft mixture used for coating walls, or apply a cast"
  },
  {
    "headword": "darkroom",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a light-sealed chamber where photographic film is developed"
  },
  {
    "headword": "induct",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to admit formally into a post, order, or hall of fame"
  },
  {
    "headword": "induction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the process of inducting, or drawing general laws from data"
  },
  {
    "headword": "stock",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to supply with goods or livestock, or have in regular store"
  },
  {
    "headword": "fossil",
    "pos": "noun",
    "cefr": "C1",
    "definition": "preserved petrified remains or impression of prehistoric life"
  },
  {
    "headword": "geological",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to the physical structure, rocks, and history of earth"
  },
  {
    "headword": "geologically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in terms of geology, rock strata, or geological epochs"
  },
  {
    "headword": "house",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to provide accommodation, shelter, or storage space for"
  },
  {
    "headword": "specimen",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an individual animal, plant, piece of mineral used as example"
  },
  {
    "headword": "enormously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to a very great degree, extent, volume, or immense scale"
  },
  {
    "headword": "gem",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a precious stone, or an outstandingly prized person or asset"
  },
  {
    "headword": "explanatory",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "serving to explain, clarify, or elucidate something"
  },
  {
    "headword": "vertical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "standing or pointing straight upward perpendicular to a plane"
  },
  {
    "headword": "knowledgeable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "intelligent and well informed about a subject or culture"
  },
  {
    "headword": "ordinarily",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "under normal circumstances; usually or customary"
  },
  {
    "headword": "hanging",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the suspension of a person by the neck, or decorative tapestry"
  },
  {
    "headword": "hanging",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the suspension of a person by the neck, or decorative tapestry"
  },
  {
    "headword": "tomb",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a large vault, typically an underground one, for burying dead"
  },
  {
    "headword": "formulate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to create, prepare, or express systematically and methodically"
  },
  {
    "headword": "resin",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a sticky flammable organic substance exuded by trees"
  },
  {
    "headword": "sacrifice",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of giving up something valued for a higher objective"
  },
  {
    "headword": "sacrifice",
    "pos": "verb",
    "cefr": "C1",
    "definition": "the act of giving up something valued for a higher objective"
  },
  {
    "headword": "cleanly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a clean, smooth, precise, and unblemished manner"
  },
  {
    "headword": "endorsement",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an act of giving public approval or formal support to"
  },
  {
    "headword": "stretching",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of extending one's limbs or boundaries to maximum"
  },
  {
    "headword": "continuity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the unbroken and consistent existence or operation of something"
  },
  {
    "headword": "shambles",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a state of total disorder, catastrophic chaos, or ruin"
  },
  {
    "headword": "claustrophobic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "inducing or suffering from acute fear of confined places"
  },
  {
    "headword": "claustrophobia",
    "pos": "noun",
    "cefr": "C1",
    "definition": "extreme or irrational fear of confined or enclosed spaces"
  },
  {
    "headword": "headstrong",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "energetically willful, obstinate, and determined to have one's way"
  },
  {
    "headword": "tact",
    "pos": "noun",
    "cefr": "C1",
    "definition": "skill and sensitivity in dealing with others or difficult issues"
  },
  {
    "headword": "tactful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing a sense of what is fitting and considerate"
  },
  {
    "headword": "tactfully",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with skill and sensitivity in dealing with people and feelings"
  },
  {
    "headword": "blister",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to swell, bubble, or harshly denounce and criticize"
  },
  {
    "headword": "blister",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to swell, bubble, or harshly denounce and criticize"
  },
  {
    "headword": "sponsorship",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the position of being a sponsor or financial underwriter"
  },
  {
    "headword": "ego",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person's sense of self-esteem, identity, or self-importance"
  },
  {
    "headword": "class",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to categorize, assign, or regard as belonging to a rank"
  },
  {
    "headword": "saloon",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a public bar, gathering hall, or passenger motorcar"
  },
  {
    "headword": "lap",
    "pos": "noun",
    "cefr": "C1",
    "definition": "e.g. run a lap"
  },
  {
    "headword": "beforehand",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "prior to an event; in advance or anticipated earlier"
  },
  {
    "headword": "slob",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a lazy, untidy, and boorish or slovenly person"
  },
  {
    "headword": "coverage",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the extent to which something deals with or reports an issue"
  },
  {
    "headword": "unplug",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to disconnect from an electrical source or digital routine"
  },
  {
    "headword": "gadget",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a small mechanical or electronic device with a practical use"
  },
  {
    "headword": "rediscover",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to find or become aware of something once again"
  },
  {
    "headword": "subtly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner so delicate or precise as to be difficult to analyze"
  },
  {
    "headword": "brainwash",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to pressurize someone into adopting radically different beliefs"
  },
  {
    "headword": "brainwashing",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the systematic process of indoctrinating someone forcibly"
  },
  {
    "headword": "implicate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to show someone to be involved in a crime or fault"
  },
  {
    "headword": "craft",
    "pos": "verb",
    "cefr": "C1",
    "definition": "an activity involving skill in making things by hand; art"
  },
  {
    "headword": "malfunction",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to fail to function normally or properly; breakdown"
  },
  {
    "headword": "dependent",
    "pos": "noun",
    "cefr": "C1",
    "definition": "contingent on or determined by an external entity"
  },
  {
    "headword": "wayside",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the border, verge, or edge beside a road or path"
  },
  {
    "headword": "expire",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to come to an end, cease to be valid, or breathe one's last"
  },
  {
    "headword": "con",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a persuasive trick or scam; or an argument against a proposal"
  },
  {
    "headword": "con",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a persuasive trick or scam; or an argument against a proposal"
  },
  {
    "headword": "puzzle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to cause someone to feel confused or perplexed; an enigma"
  },
  {
    "headword": "damply",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a moist, clammy, humid, or slightly soggy manner"
  },
  {
    "headword": "ghostly",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "resembling, or characteristic of, a ghost; pale and spectral"
  },
  {
    "headword": "carrier",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person, entity, or mechanism that conveys or transmits something"
  },
  {
    "headword": "washtub",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a deep basin or vessel used for washing garments"
  },
  {
    "headword": "apt",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "appropriate or suitable in the circumstances; quick to learn"
  },
  {
    "headword": "apt to",
    "pos": "verb",
    "cefr": "C1",
    "definition": "having a natural tendency or inclination to do something"
  },
  {
    "headword": "portable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "easily carried or moved around; lightweight in design"
  },
  {
    "headword": "portable",
    "pos": "noun",
    "cefr": "C1",
    "definition": "easily carried or moved around; lightweight in design"
  },
  {
    "headword": "ornamental",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "serving or intended as an artistic or aesthetic decoration"
  },
  {
    "headword": "placid",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "not easily upset or excited; calm, tranquil, and peaceful"
  },
  {
    "headword": "placidly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a calm, tranquil, serene, and undisturbed manner"
  },
  {
    "headword": "unmanageable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "exceedingly difficult or recalcitrant to direct or control"
  },
  {
    "headword": "appliance",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a device or piece of equipment designed for household tasks"
  },
  {
    "headword": "relinquish",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to voluntarily cease to claim or give up rights or assets"
  },
  {
    "headword": "tedious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "too long, slow, or dull; tiresome, monotonous, and boring"
  },
  {
    "headword": "tedium",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of being tedious, monotonous, and wearisome; boredom"
  },
  {
    "headword": "exert",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to apply or bring to bear a force, influence, or effort"
  },
  {
    "headword": "extortion",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the practice of obtaining money or advantages through coercion"
  },
  {
    "headword": "alleviate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make suffering, deficiency, or a problem less severe"
  },
  {
    "headword": "elaborate",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "detailed and complicated in design, or to develop in detail"
  },
  {
    "headword": "elaborate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "detailed and complicated in design, or to develop in detail"
  },
  {
    "headword": "elaboration",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of adding detail, or an intricate development"
  },
  {
    "headword": "detest",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to feel intense abhorrence, antipathy, or hatred toward"
  },
  {
    "headword": "detestable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "deserving of intense hatred, loathing, and disgust"
  },
  {
    "headword": "suds",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the froth made from soap and water; lather or foam"
  },
  {
    "headword": "agreeable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "pleasant, enjoyable, or willing to assent to something"
  },
  {
    "headword": "prowl",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to move around stealthily in search of prey or opportunity"
  },
  {
    "headword": "speculate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to form a theory or conjecture about a subject without proof"
  },
  {
    "headword": "speculation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the forming of a theory or conjecture without firm evidence"
  },
  {
    "headword": "speculative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "engaged in or based on conjecture rather than knowledge"
  },
  {
    "headword": "peacock",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a male peafowl with brilliant plumage, or a vain person"
  },
  {
    "headword": "disdain",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the feeling that someone is unworthy of one's consideration"
  },
  {
    "headword": "reenact",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to act out a past event again in theatrical form"
  },
  {
    "headword": "torment",
    "pos": "verb",
    "cefr": "C1",
    "definition": "severe physical or mental suffering, or cause severe distress"
  },
  {
    "headword": "torment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "severe physical or mental suffering, or cause severe distress"
  },
  {
    "headword": "extravagance",
    "pos": "noun",
    "cefr": "C1",
    "definition": "lack of restraint in spending money or excessive indulgence"
  },
  {
    "headword": "exploit",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make full use of, or treat someone unfairly for benefit"
  },
  {
    "headword": "exploitation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of making unfair use of someone or resources"
  },
  {
    "headword": "mechanism",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a system of moving parts, or method of achieving a result"
  },
  {
    "headword": "hence",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "as a consequence; for this reason; or from this time forward"
  },
  {
    "headword": "offspring",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person's child or an animal's young; progeny"
  },
  {
    "headword": "implicate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to show someone to be involved in a crime or fault"
  },
  {
    "headword": "fit",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "appropriate"
  },
  {
    "headword": "oblige",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make someone legally or morally bound to an action"
  },
  {
    "headword": "drive",
    "pos": "verb",
    "cefr": "C1",
    "definition": "an innate biological urge, high ambition, or motivated energy"
  },
  {
    "headword": "drive",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an innate biological urge, high ambition, or motivated energy"
  },
  {
    "headword": "collaborate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to work jointly on an intellectual or creative endeavor"
  },
  {
    "headword": "collaborator",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who works jointly on a project or with an occupier"
  },
  {
    "headword": "collaboration",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of working together to produce a shared outcome"
  },
  {
    "headword": "collaborative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "produced by or involving two or more parties working jointly"
  },
  {
    "headword": "showy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having a striking, extravagant, or ostentatious appearance"
  },
  {
    "headword": "wrangle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to engage in a protracted, noisy, or acrimonious dispute"
  },
  {
    "headword": "premise",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a previous statement or proposition from which another is inferred"
  },
  {
    "headword": "advantageous",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "involving or creating favorable circumstances for success"
  },
  {
    "headword": "parasite",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an organism that lives on or in another organism at its cost"
  },
  {
    "headword": "fanciful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "over-imaginative, unrealistic, quaint, or whimsical in design"
  },
  {
    "headword": "poise",
    "pos": "noun",
    "cefr": "C1",
    "definition": "graceful and elegant bearing in a person; composure"
  },
  {
    "headword": "customary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "according to established custom, habit, or standard etiquette"
  },
  {
    "headword": "insightful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing an accurate and deep understanding"
  },
  {
    "headword": "notable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "worthy of attention or notice; remarkable and prominent"
  },
  {
    "headword": "vicious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "deliberately cruel, savage, malicious, or spiteful"
  },
  {
    "headword": "viciously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a fiercely brutal, malicious, or savage manner"
  },
  {
    "headword": "pupil",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a student, or the dark circular opening in center of iris"
  },
  {
    "headword": "withdrawn",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "socially introverted, reserved, and reluctant to communicate"
  },
  {
    "headword": "withdrawal",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of removing, retreating, or disengaging from a sphere"
  },
  {
    "headword": "torturous",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "characterized by, involving, or causing excruciating pain or torture"
  },
  {
    "headword": "depict",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to represent or portray by art, painting, or vivid prose"
  },
  {
    "headword": "depiction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a portrayal, illustration, or rendering of a subject"
  },
  {
    "headword": "upheaval",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a sudden, violent disruption or radical structural upheaval"
  },
  {
    "headword": "shortlist",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a list of selected candidates from which a winner is chosen"
  },
  {
    "headword": "shortlist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a list of selected candidates from which a winner is chosen"
  },
  {
    "headword": "uneventful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "marked by tranquility and an absence of striking incidents"
  },
  {
    "headword": "pertinent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relevant or applicable to a particular matter; apposite"
  },
  {
    "headword": "pertain to",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to be appropriate, related, or applicable to a subject"
  },
  {
    "headword": "daydream",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a pleasant visionary contemplation or reverie while awake"
  },
  {
    "headword": "daydream",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a pleasant visionary contemplation or reverie while awake"
  },
  {
    "headword": "protagonist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the leading character in a drama, or active proponent"
  },
  {
    "headword": "simplicity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality or condition of being easy to understand or unadorned"
  },
  {
    "headword": "blockbuster",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a thing of great power or huge commercial and popular success"
  },
  {
    "headword": "resonate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to produce a deep, reverberating sound, or evoke empathy"
  },
  {
    "headword": "sequel",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a published work that continues the narrative of an earlier one"
  },
  {
    "headword": "irony",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an incongruity between expectation and reality, or dry wit"
  },
  {
    "headword": "acidic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "containing acid, tasting sour, or sharply critical"
  },
  {
    "headword": "align",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to place in a line or bring into cooperation and agreement"
  },
  {
    "headword": "alignment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "arrangement in a straight line or alliance with a faction"
  },
  {
    "headword": "manipulation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of manipulating, handling, or scheming unfairly"
  },
  {
    "headword": "suitor",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a man who pursues a relationship with a woman with a view to marriage"
  },
  {
    "headword": "deceit",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the practice of misleading, lying, or concealing truth"
  },
  {
    "headword": "alienate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to cause someone to feel isolated, estranged, or hostile"
  },
  {
    "headword": "persuasively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a convincing manner that wins agreement or compliance"
  },
  {
    "headword": "compel",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to force, constrain, or powerfully induce an action"
  },
  {
    "headword": "confinement",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of being restricted, imprisoned, or immobilized"
  },
  {
    "headword": "minutiae",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the small, precise, or trivial details of something"
  },
  {
    "headword": "peasant",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a poor smallholder or agricultural laborer of low status"
  },
  {
    "headword": "inexplicable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unable to be explained, justified, or accounted for"
  },
  {
    "headword": "inexplicably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that defies rational explanation or logic"
  },
  {
    "headword": "pigeon",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a stout-bodied bird, or an easily swindled target"
  },
  {
    "headword": "harass",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to subject someone to aggressive pressure, torment, or intimidation"
  },
  {
    "headword": "harassment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "aggressive pressure, unwanted intimidation, or persistent torment"
  },
  {
    "headword": "believably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that inspires rational credence and plausibility"
  },
  {
    "headword": "readable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "clear and easy to read; enjoyable and engaging in prose"
  },
  {
    "headword": "cleverness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of being ingenious, quick-witted, or mentally sharp"
  },
  {
    "headword": "persecute",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to subject someone to hostility and ill-treatment systematically"
  },
  {
    "headword": "persecution",
    "pos": "noun",
    "cefr": "C1",
    "definition": "hostility and ill-treatment, especially because of race or faith"
  },
  {
    "headword": "smug",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing an excessive pride in oneself or achievements"
  },
  {
    "headword": "smugly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an irritatingly self-satisfied, complacent manner"
  },
  {
    "headword": "ferocious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "savagely fierce, cruel, violent, or intensely aggressive"
  },
  {
    "headword": "ferociously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a savagely fierce, ruthless, or aggressively intense way"
  },
  {
    "headword": "hostile",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing or feeling active opposition, animosity, or enmity"
  },
  {
    "headword": "hostility",
    "pos": "noun",
    "cefr": "C1",
    "definition": "unfriendly or aggressive behavior, antagonism, or animosity"
  },
  {
    "headword": "dismay",
    "pos": "verb",
    "cefr": "C1",
    "definition": "consternation, distress, and grief caused by unexpected crisis"
  },
  {
    "headword": "dismay",
    "pos": "noun",
    "cefr": "C1",
    "definition": "consternation, distress, and grief caused by unexpected crisis"
  },
  {
    "headword": "methodical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "done according to a systematic, established, orderly form"
  },
  {
    "headword": "ruthless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing no pity or compassion for others"
  },
  {
    "headword": "ruthlessness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of having no pity, mercy, or compassion"
  },
  {
    "headword": "talkative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "fond of or given to talking; garrulous and loquacious"
  },
  {
    "headword": "awe",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a feeling of reverential respect mixed with fear or wonder"
  },
  {
    "headword": "clan",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a group of close-knit, interrelated families or united faction"
  },
  {
    "headword": "privileged",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having special rights, advantages, or immunities"
  },
  {
    "headword": "crumble",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to disintegrate gradually into small fragments or collapse"
  },
  {
    "headword": "crumb",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a tiny fragment of bread, cake, or small trace of something"
  },
  {
    "headword": "pace",
    "pos": "verb",
    "cefr": "C1",
    "definition": "speed in walking, running, or moving; or a single step"
  },
  {
    "headword": "closeness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "intimacy, proximity, or high density of mutual affection"
  },
  {
    "headword": "rarity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state or quality of being rare, scarce, or unique"
  },
  {
    "headword": "evoke",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to bring or recall a feeling, memory, or image to mind"
  },
  {
    "headword": "repel",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to drive or force back, or cause feelings of revulsion"
  },
  {
    "headword": "repellant",
    "pos": "noun",
    "cefr": "C1",
    "definition": "causing disgust, or able to repel a particular substance"
  },
  {
    "headword": "repellant",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "causing disgust, or able to repel a particular substance"
  },
  {
    "headword": "aqua",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "a light greenish-blue color resembling clear ocean water"
  },
  {
    "headword": "aquarium",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a transparent tank of water in which aquatic animals are kept"
  },
  {
    "headword": "insightful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing an accurate and deep understanding"
  },
  {
    "headword": "insightfully",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with perceptive, profound, and penetrating understanding"
  },
  {
    "headword": "flashback",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a sudden vivid memory of an event in the past"
  },
  {
    "headword": "self-worth",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a sense of one's own value, competence, and self-respect"
  },
  {
    "headword": "agonize",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to undergo extreme mental anguish or worry intensely"
  },
  {
    "headword": "cite",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to refer to a book, author, or passage as academic evidence"
  },
  {
    "headword": "citation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a quotation or formal reference to an authoritative source"
  },
  {
    "headword": "recite",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to repeat aloud or declaim a poem or passage from memory"
  },
  {
    "headword": "ecstasy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an overwhelming feeling of immense joy or rapturous delight"
  },
  {
    "headword": "ecstatic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "feeling or expressing overwhelming happiness or joyful excitement"
  },
  {
    "headword": "ecstatically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with boundless, rapturous joy and overwhelming delight"
  },
  {
    "headword": "pleasurable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "giving a sense of enjoyment, satisfaction, or delight"
  },
  {
    "headword": "nature",
    "pos": "noun",
    "cefr": "C1",
    "definition": "basic quality of a noun"
  },
  {
    "headword": "substantially",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to a great or significant extent; for the most part"
  },
  {
    "headword": "favorably/favourably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with approval, endorsement, or in a manner producing advantage"
  },
  {
    "headword": "diversity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of having many different forms, types, or ideas"
  },
  {
    "headword": "elitist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "advocating leadership by an elite, or snobbishly superior"
  },
  {
    "headword": "grumble",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to complain about something in a bad-tempered, muttering way"
  },
  {
    "headword": "rumble",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make a continuous deep, resonant sound, or brawl"
  },
  {
    "headword": "rumble",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to make a continuous deep, resonant sound, or brawl"
  },
  {
    "headword": "neglectful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "not giving proper care or attention to someone or something"
  },
  {
    "headword": "roundup",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a systematic gathering together of people, animals, or facts"
  },
  {
    "headword": "conscientious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "wishing to do what is right, thorough, and scrupulous"
  },
  {
    "headword": "conscientiously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with diligent, scrupulous care and moral responsibility"
  },
  {
    "headword": "indefinite",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "lasting for an unknown length; not clearly defined"
  },
  {
    "headword": "indefinitely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "for an unlimited or unspecified period of time"
  },
  {
    "headword": "atmospheric",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "creating a distinctive mood, aesthetic tone, or ambience"
  },
  {
    "headword": "fuse",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to join or blend together to form a single entity; melt"
  },
  {
    "headword": "fusion",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the process or result of joining two or more things together"
  },
  {
    "headword": "robust",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "strong and healthy; vigorous and resilient against failure"
  },
  {
    "headword": "robustly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a sturdy, vigorous, resilient, and forceful manner"
  },
  {
    "headword": "dismal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "gloomy, depressing, cheerless, or miserably dreadful"
  },
  {
    "headword": "dismally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a gloomy, dispiriting, or terribly inadequate manner"
  },
  {
    "headword": "crave",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to feel a powerful, urgent, or insatiable desire for"
  },
  {
    "headword": "craving",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a powerful, compelling desire or appetite for something"
  },
  {
    "headword": "prospective",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "expected or expecting to be something specified in future"
  },
  {
    "headword": "swap",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to take part in an exchange of goods, positions, or roles"
  },
  {
    "headword": "remotely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "from a distance, without human contact, or in the least"
  },
  {
    "headword": "splatter",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to splash with a liquid, or a spot of liquid scattered"
  },
  {
    "headword": "automatic",
    "pos": "verb",
    "cefr": "C1",
    "definition": "working by itself with little or no direct human control"
  },
  {
    "headword": "automatically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "spontaneously, involuntarily, or via mechanized procedure"
  },
  {
    "headword": "exhaust",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to drain of physical strength, or consume entirely"
  },
  {
    "headword": "violet",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having a distinct bluish-purple or deep violet hue"
  },
  {
    "headword": "bubbly",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "vivacious, cheerful, and effervescent; or producing bubbles"
  },
  {
    "headword": "chaotically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a wildly disordered, confused, and turbulent manner"
  },
  {
    "headword": "apprehensive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "anxious, fearful, or uneasy that something bad will happen"
  },
  {
    "headword": "settee",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a long upholstered seat with a back and arms for two or more"
  },
  {
    "headword": "trampoline",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a piece of gymnastic equipment consisting of resilient fabric"
  },
  {
    "headword": "stamina",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the ability to sustain prolonged physical or mental effort"
  },
  {
    "headword": "ploy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a cunning plan or action designed to turn a situation to advantage"
  },
  {
    "headword": "dither",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to be indecisive, vacillate, or tremble with hesitation"
  },
  {
    "headword": "overalls",
    "pos": "noun",
    "cefr": "C1",
    "definition": "loose protective trousers or garment worn over clothes"
  },
  {
    "headword": "unison",
    "pos": "noun",
    "cefr": "C1",
    "definition": "simultaneous action, harmonious concurrence, or unison performance"
  },
  {
    "headword": "snail",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a slow-moving mollusk with a spiral shell, or sluggish person"
  },
  {
    "headword": "bliss",
    "pos": "noun",
    "cefr": "C1",
    "definition": "supreme happiness, heavenly joy, and complete contentment"
  },
  {
    "headword": "inexhaustible",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "impossible to finish, drain, or consume completely; tireless"
  },
  {
    "headword": "acre",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a unit of land area equal to 4,840 square yards"
  },
  {
    "headword": "calf",
    "pos": "noun",
    "cefr": "C1",
    "definition": "young cow"
  },
  {
    "headword": "heifer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a young female cow that has not borne a calf"
  },
  {
    "headword": "ewe",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a mature female sheep"
  },
  {
    "headword": "adversary",
    "pos": "noun",
    "cefr": "C1",
    "definition": "one's opponent in a contest, conflict, or dispute"
  },
  {
    "headword": "victorious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having triumphed or emerged supreme in a competition or conflict"
  },
  {
    "headword": "victoriously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a celebratory, triumphant, or prevailing manner"
  },
  {
    "headword": "profound",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "very great or intense; having deep intellectual insight"
  },
  {
    "headword": "profoundly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to an extreme degree; with deep intellectual or emotional insight"
  },
  {
    "headword": "baldly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "plainly, bluntly, and without mitigating nuance or apology"
  },
  {
    "headword": "bald",
    "pos": "verb",
    "cefr": "C1",
    "definition": "plain, blunt, and unvarnished; or lacking hair or covering"
  },
  {
    "headword": "bearded",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having a growth of facial hair on the chin and cheeks"
  },
  {
    "headword": "professionalism",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the competence or skill expected of a trained professional"
  },
  {
    "headword": "artistically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a way that demonstrates skill, creative taste, or art"
  },
  {
    "headword": "popularization",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of making something widely known or accessible"
  },
  {
    "headword": "pendulum",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a weight hung from a fixed point swinging freely"
  },
  {
    "headword": "predecessor",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who held a job or office before the current holder"
  },
  {
    "headword": "boast",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to talk with excessive pride and self-satisfaction; possess"
  },
  {
    "headword": "lapse",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a brief failure of memory or concentration, or interval"
  },
  {
    "headword": "ceaseless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "constant, continuous, and never-ending; incessant"
  },
  {
    "headword": "ceaselessly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "without stopping or pausing; continuously and relentlessly"
  },
  {
    "headword": "climax",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the most intense, decisive, or culminating point of an event"
  },
  {
    "headword": "climactic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "forming or creating an exciting, decisive, and peak climax"
  },
  {
    "headword": "anticlimactic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "causing disappointment at the end of an exciting buildup"
  },
  {
    "headword": "scramble",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to move hurriedly or awkwardly, or struggle frantically to get"
  },
  {
    "headword": "forfeit",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to lose or be deprived of property, rights, or privileges"
  },
  {
    "headword": "twitch",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to give or cause to give a short, sudden jerking movement"
  },
  {
    "headword": "twitch",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to give or cause to give a short, sudden jerking movement"
  },
  {
    "headword": "intellect",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the faculty of reasoning, conceptualizing, and objective thought"
  },
  {
    "headword": "descent",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an act of moving downward, or lineage and ancestral origin"
  },
  {
    "headword": "shed",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to discard, cast off, or allow tears or blood to flow"
  },
  {
    "headword": "exodus",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a mass departure of people, especially emigrants or refugees"
  },
  {
    "headword": "immortalize",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to confer enduring fame or perpetual remembrance upon"
  },
  {
    "headword": "genome",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the complete set of genes or genetic material in an organism"
  },
  {
    "headword": "fraction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a small or tiny part, portion, or division of a whole"
  },
  {
    "headword": "faction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a small organized dissenting group within a larger faction"
  },
  {
    "headword": "physique",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the form, size, and development of a person's body"
  },
  {
    "headword": "utensil",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an implement, tool, or vessel employed for practical use"
  },
  {
    "headword": "otter",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a semiaquatic fish-eating mammal with dense fur"
  },
  {
    "headword": "clammy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unpleasantly damp, slimy, and cool to the touch"
  },
  {
    "headword": "absolute",
    "pos": "noun",
    "cefr": "C1",
    "definition": "not qualified or diminished in any way; total and certain"
  },
  {
    "headword": "dispense",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to distribute or provide a service or medication to consumers"
  },
  {
    "headword": "dispensable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to be replaced or done without; nonessential"
  },
  {
    "headword": "dispensary",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a clinic or room where medicines are prepared and dispensed"
  },
  {
    "headword": "indispensable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "absolutely necessary, essential, and impossible to manage without"
  },
  {
    "headword": "diverge",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to separate from a route and go in a different direction"
  },
  {
    "headword": "divergence",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the process of drawing apart, differing, or varying from norms"
  },
  {
    "headword": "divergent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "tending to be different or develop in distinct directions"
  },
  {
    "headword": "burst",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to break open or break out suddenly; explode with energy"
  },
  {
    "headword": "superficial",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "existing or occurring at the surface; lacking depth of insight"
  },
  {
    "headword": "superficially",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "as far as outward appearance or apparent qualities indicate"
  },
  {
    "headword": "aesthetic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "concerned with beauty, artistic taste, and appreciation"
  },
  {
    "headword": "aesthetically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner relating to beauty or artistic refinement"
  },
  {
    "headword": "scrutinize/scrutinise",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to examine or inspect closely, critically, and thoroughly"
  },
  {
    "headword": "scrutiny",
    "pos": "noun",
    "cefr": "C1",
    "definition": "critical observation, rigorous examination, or close inspection"
  },
  {
    "headword": "quip",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a witty, clever, or pithy remark made spontaneously"
  },
  {
    "headword": "quip",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a witty, clever, or pithy remark made spontaneously"
  },
  {
    "headword": "woo",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to solicit the favor, alliance, or affection of someone"
  },
  {
    "headword": "criteria",
    "pos": "noun",
    "cefr": "C1",
    "definition": "principles or standards by which something may be judged"
  },
  {
    "headword": "plausible",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "seeming reasonable, probable, credible, and worthy of belief"
  },
  {
    "headword": "plausibility",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of seeming reasonable, believable, or probable"
  },
  {
    "headword": "plausibly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a credible, persuasive, and reasonably believable manner"
  },
  {
    "headword": "instinctive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "prompted by natural instinct; unthinking and automatic"
  },
  {
    "headword": "instinctively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "without conscious thought; by innate, intuitive reaction"
  },
  {
    "headword": "stylistic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to the distinctive style or art of an author or genre"
  },
  {
    "headword": "stylistically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in terms of literary style, aesthetic design, or artistic form"
  },
  {
    "headword": "inheritance",
    "pos": "noun",
    "cefr": "C1",
    "definition": "assets, property, or genetic traits passed from predecessors"
  },
  {
    "headword": "inherent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "existing in something as a permanent, essential constituent"
  },
  {
    "headword": "inherently",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an innate, essential, and fundamentally inseparable manner"
  },
  {
    "headword": "tune",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a melody, or adjust a musical instrument or engine performance"
  },
  {
    "headword": "spontaneous",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "performed or occurring as a result of a sudden impulse"
  },
  {
    "headword": "spontaneously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "as a result of a sudden impulse and without premeditation"
  },
  {
    "headword": "honk",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to emit a loud, harsh sound like a goose or automobile horn"
  },
  {
    "headword": "honk",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to emit a loud, harsh sound like a goose or automobile horn"
  },
  {
    "headword": "goose",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a large waterbird, or to poke playfully and stimulate"
  },
  {
    "headword": "innovate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make changes in something established by introducing novelties"
  },
  {
    "headword": "innovation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a new method, idea, product, or transformative creation"
  },
  {
    "headword": "innovative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "featuring new, creative, and advanced methods or ideas"
  },
  {
    "headword": "connoisseur",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an expert judge in matters of taste and fine art"
  },
  {
    "headword": "abstraction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a conceptual idea not grounded in concrete reality"
  },
  {
    "headword": "tantrum",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an uncontrolled outburst of anger and frustration, typically in young"
  },
  {
    "headword": "institute",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to set in motion, establish, or initiate an inquiry"
  },
  {
    "headword": "discard",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to cast aside, reject, or dispose of as useless"
  },
  {
    "headword": "fatality",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an occurrence of death by accident, in war, or from disease"
  },
  {
    "headword": "angle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to direct, position, or present from a specific viewpoint"
  },
  {
    "headword": "stiffen",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make or become stiff, rigid, or firmer and unyielding"
  },
  {
    "headword": "wooded",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "covered densely with trees or flourishing forest growth"
  },
  {
    "headword": "hostile",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing or feeling active opposition, animosity, or enmity"
  },
  {
    "headword": "hostility",
    "pos": "noun",
    "cefr": "C1",
    "definition": "unfriendly or aggressive behavior, antagonism, or animosity"
  },
  {
    "headword": "flatter",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to lavish insincere praise upon someone to further an aim"
  },
  {
    "headword": "flattery",
    "pos": "noun",
    "cefr": "C1",
    "definition": "excessive, insincere praise given to further one's interests"
  },
  {
    "headword": "aimless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "without purpose, direction, or clear objectives"
  },
  {
    "headword": "aimlessly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "without clear purpose, intention, or trajectory"
  },
  {
    "headword": "meaningless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having no meaning, significance, purpose, or sense"
  },
  {
    "headword": "meaninglessly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a futile, pointless, or completely senseless manner"
  },
  {
    "headword": "candid",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "truthful, frank, straightforward, and sincere in expression"
  },
  {
    "headword": "candidly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an honest, open, and frank or blunt manner"
  },
  {
    "headword": "vitality",
    "pos": "noun",
    "cefr": "C1",
    "definition": "abundant physical, mental, or creative vigor and resilience"
  },
  {
    "headword": "provoke",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to stimulate, incite, or give rise to an emotion or reaction"
  },
  {
    "headword": "provocative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "causing annoyance, anger, or strong intellectual reaction"
  },
  {
    "headword": "provocatively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a way that causes controversy, anger, or interest"
  },
  {
    "headword": "clench",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to close tightly or grasp firmly with hands, teeth, or fists"
  },
  {
    "headword": "haggle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to dispute or bargain persistently over the cost of an item"
  },
  {
    "headword": "scorn",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the feeling that someone or something is completely worthless"
  },
  {
    "headword": "scornful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "feeling or expressing contempt or derision; disdainful"
  },
  {
    "headword": "scornfully",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with deep contempt, disdain, and mocking derision"
  },
  {
    "headword": "animatedly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a lively, spirited, and energetically animated manner"
  },
  {
    "headword": "obscure",
    "pos": "verb",
    "cefr": "C1",
    "definition": "not discovered or known about; uncertain and unclear"
  },
  {
    "headword": "obscure",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "not discovered or known about; uncertain and unclear"
  },
  {
    "headword": "obscurely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an unclear, enigmatic, or little-known manner"
  },
  {
    "headword": "elevate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to lift to a higher position, or promote in moral stature"
  },
  {
    "headword": "elevation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of elevating, an elevated height, or architectural view"
  },
  {
    "headword": "pose",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to present or constitute a problem, or assume a posture"
  },
  {
    "headword": "tedious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "too long, slow, or dull; tiresome, monotonous, and boring"
  },
  {
    "headword": "tediously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a boring, tiresome, long-winded, and monotonous manner"
  },
  {
    "headword": "succession",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a number of people or things sharing a specified characteristic in order"
  },
  {
    "headword": "formality",
    "pos": "noun",
    "cefr": "C1",
    "definition": "rigid adherence to established rules, etiquette, or legal custom"
  },
  {
    "headword": "jog",
    "pos": "verb",
    "cefr": "C1",
    "definition": "cause to remember"
  },
  {
    "headword": "mountaineer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who climbs mountains as an athletic discipline"
  },
  {
    "headword": "pioneer",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a person who is among the first to explore or develop a field"
  },
  {
    "headword": "pioneer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who is among the first to explore or develop a field"
  },
  {
    "headword": "quest",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a long or arduous search for something of great value"
  },
  {
    "headword": "transatlantic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "crossing or concerning both sides of the Atlantic Ocean"
  },
  {
    "headword": "rudiments",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the first principles or basic rudimentary elements of study"
  },
  {
    "headword": "rudimentary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "involving or limited to basic principles; undeveloped"
  },
  {
    "headword": "paddle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to propel a vessel with a paddle, or dabble in water"
  },
  {
    "headword": "immense",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "extremely large, vast, great, or boundless in scale"
  },
  {
    "headword": "immensely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to a very great or immense degree; exceedingly"
  },
  {
    "headword": "advisory",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or exercising the power to make recommendations"
  },
  {
    "headword": "trying",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "hard to endure; challenging, taxing, and testing one's patience"
  },
  {
    "headword": "adrenaline",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a hormone that increases circulation and prepares for action"
  },
  {
    "headword": "tinker",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to attempt to repair or improve something in a casual way"
  },
  {
    "headword": "tinker",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to attempt to repair or improve something in a casual way"
  },
  {
    "headword": "lavatory",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a room equipped with a toilet, washbasin, and facilities"
  },
  {
    "headword": "expedition",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a journey undertaken by an organized group with a purpose"
  },
  {
    "headword": "pinnacle",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the most successful point; culmination or peak peak"
  },
  {
    "headword": "insecure",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "uncertain or anxious about oneself; not firmly fixed"
  },
  {
    "headword": "insecurely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "without firmness, safety, or confident emotional stability"
  },
  {
    "headword": "reassure",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to say or do something to remove the doubts and fears of"
  },
  {
    "headword": "reassurance",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of removing someone's doubts and fears"
  },
  {
    "headword": "insensitive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing or feeling no concern for others' feelings"
  },
  {
    "headword": "insensitively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an unfeeling, thoughtless, and callous manner"
  },
  {
    "headword": "profess",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to claim or affirm openly, or declare religious faith"
  },
  {
    "headword": "drawback",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a feature that renders something less acceptable; disadvantage"
  },
  {
    "headword": "resort",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to turn to and adopt a strategy, or a vacation retreat"
  },
  {
    "headword": "resort",
    "pos": "noun",
    "cefr": "C1",
    "definition": "course of action"
  },
  {
    "headword": "oversee",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to supervise, manage, or direct personnel and processes"
  },
  {
    "headword": "overseer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who supervises others, especially manual workers"
  },
  {
    "headword": "estimation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a judgment, evaluation, or rough calculation of value"
  },
  {
    "headword": "commission",
    "pos": "verb",
    "cefr": "C1",
    "definition": "an official instruction, command, or duty given to a person"
  },
  {
    "headword": "commission",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an official instruction, command, or duty given to a person"
  },
  {
    "headword": "liaison",
    "pos": "noun",
    "cefr": "C1",
    "definition": "communication or cooperation facilitating a close working link"
  },
  {
    "headword": "stressfully",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that produces severe psychological tension and strain"
  },
  {
    "headword": "loom",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to appear as a shadowy, threatening, or impending form"
  },
  {
    "headword": "notwithstanding",
    "pos": "preposition",
    "cefr": "C1",
    "definition": "in spite of, despite, or although something has occurred"
  },
  {
    "headword": "structurally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with regard to the underlying physical or conceptual framework"
  },
  {
    "headword": "structural",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to or forming part of the structure of a building"
  },
  {
    "headword": "chauffer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to drive a private passenger vehicle on behalf of another"
  },
  {
    "headword": "chauffer",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to drive a private passenger vehicle on behalf of another"
  },
  {
    "headword": "sedentary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "tending to spend much time seated; somewhat inactive"
  },
  {
    "headword": "rapport",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a close and harmonious relationship in which groups understand"
  },
  {
    "headword": "landscape",
    "pos": "verb",
    "cefr": "C1",
    "definition": "all visible features of an area of land, or depict it"
  },
  {
    "headword": "consultation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a formal meeting for discussion, deliberation, or diagnosis"
  },
  {
    "headword": "consultancy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a professional firm that provides expert specialized advice"
  },
  {
    "headword": "bloom",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to produce flowers, flourish, or achieve optimal beauty"
  },
  {
    "headword": "engineer",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to design and build, or skillfully orchestrate and bring about"
  },
  {
    "headword": "retention",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the continued possession, use, or control of something"
  },
  {
    "headword": "quarry",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an excavation pit for stone, or an animal pursued by hunter"
  },
  {
    "headword": "specification",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an act of identifying something precisely, or stated requirement"
  },
  {
    "headword": "contract",
    "pos": "verb",
    "cefr": "C1",
    "definition": "hire"
  },
  {
    "headword": "contract",
    "pos": "verb",
    "cefr": "C1",
    "definition": "catch (as in a disease)"
  },
  {
    "headword": "contractor",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person or firm that undertakes an agreement to furnish labor"
  },
  {
    "headword": "query",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a question, especially one expressing doubt or requesting data"
  },
  {
    "headword": "possessor",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who owns, possesses, or controls something"
  },
  {
    "headword": "chill",
    "pos": "verb",
    "cefr": "C1",
    "definition": "an unpleasant feeling of coldness, or to cool down"
  },
  {
    "headword": "chill",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an unpleasant feeling of coldness, or to cool down"
  },
  {
    "headword": "chilly",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unpleasantly cold, or unfriendly and aloof in demeanor"
  },
  {
    "headword": "frost",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a deposit of minute ice crystals, or a chilly cold demeanor"
  },
  {
    "headword": "frosty",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "cold enough to produce frost; or aloof, unfriendly, and frigid"
  },
  {
    "headword": "frostily",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a cold, aloof, unfriendly, or sternly formal manner"
  },
  {
    "headword": "man",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to furnish with staff, or take up position at a station"
  },
  {
    "headword": "unmanned",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "functioning autonomously without human presence on board"
  },
  {
    "headword": "impersonal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "not influenced by personal feelings; detached or objective"
  },
  {
    "headword": "impersonally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an objective, detached, or coldly neutral manner"
  },
  {
    "headword": "impersonate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to pretend to be another person for entertainment or fraud"
  },
  {
    "headword": "impersonator",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an entertainer who mimics famous voices and personas"
  },
  {
    "headword": "impersonation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an act of pretending to be another person convincingly"
  },
  {
    "headword": "buzzer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an electrical device that makes a buzzing noise as a signal"
  },
  {
    "headword": "desert",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to abandon a person, duty, or cause without permission"
  },
  {
    "headword": "desertion",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of abandoning an allegiance, duty, or companion"
  },
  {
    "headword": "unoccupied",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "vacant, uninhibited, or free from occupants or duties"
  },
  {
    "headword": "stuffy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "lacking fresh air or ventilation; or narrow-minded and prim"
  },
  {
    "headword": "stuffily",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a prudish, old-fashioned, or poorly ventilated manner"
  },
  {
    "headword": "stuffiness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "lack of fresh air, or excessive formality and narrowness"
  },
  {
    "headword": "gape",
    "pos": "verb",
    "cefr": "C1",
    "definition": "look at something"
  },
  {
    "headword": "gape",
    "pos": "verb",
    "cefr": "C1",
    "definition": "be or become open"
  },
  {
    "headword": "repute",
    "pos": "verb",
    "cefr": "C1",
    "definition": "the opinion generally held of someone or something; status"
  },
  {
    "headword": "toughness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the ability to withstand adverse conditions or rough handling"
  },
  {
    "headword": "recall",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to bring a fact, event, or situation back into one's mind"
  },
  {
    "headword": "recollection",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of remembering something; a memory recalled"
  },
  {
    "headword": "plumbing",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the system of pipes and fixtures installed in a building"
  },
  {
    "headword": "usher",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an official guide who directs and conducts people to seats"
  },
  {
    "headword": "glum",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "looking or feeling dejected, sullen, morose, and gloomy"
  },
  {
    "headword": "glumly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a dejected, morose, sullen, or dispirited manner"
  },
  {
    "headword": "gamely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a brave, resolute, spirited, and determined manner"
  },
  {
    "headword": "dissect",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to methodically cut apart, examine, or analyze in minute detail"
  },
  {
    "headword": "dissection",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of cutting apart to analyze anatomical or logical parts"
  },
  {
    "headword": "commend",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to praise formally or present as suitable and worthy"
  },
  {
    "headword": "commendation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "formal praise, official approval, or recognized award"
  },
  {
    "headword": "thereby",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "by that means; as a result of that action or occurrence"
  },
  {
    "headword": "flick",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to move with a sudden light, quick movement, or light blow"
  },
  {
    "headword": "flicker",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to shine with an unsteady, intermittent light, or waver"
  },
  {
    "headword": "unenviable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "burdensome, unappealing, or unwelcome to undergo"
  },
  {
    "headword": "unenviably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an unappealing, grueling, or disadvantageous manner"
  },
  {
    "headword": "voice",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to give audible or deliberate expression to an opinion or sentiment"
  },
  {
    "headword": "tread",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to walk in a specified way, or step down on a surface"
  },
  {
    "headword": "allege",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to claim that someone did something illegal without proof"
  },
  {
    "headword": "allegation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a formal claim or assertion that someone did wrong"
  },
  {
    "headword": "bribe",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to dishonestly persuade someone to act in one's favor by payment"
  },
  {
    "headword": "bribe",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to dishonestly persuade someone to act in one's favor by payment"
  },
  {
    "headword": "bribery",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the giving or offering of bribes to influence official conduct"
  },
  {
    "headword": "inclusion",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action or state of including within a group or structure"
  },
  {
    "headword": "inclusive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "containing or including everything, or open to all"
  },
  {
    "headword": "inclusively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a comprehensive manner embracing all varied participants"
  },
  {
    "headword": "unconvincing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "failing to elicit belief or impart genuine credibility"
  },
  {
    "headword": "unconvincingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an implausible or unpersuasive manner"
  },
  {
    "headword": "recharge",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to restore electric charge in a battery, or replenish energy"
  },
  {
    "headword": "facilitation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of assisting the progress or smooth execution of"
  },
  {
    "headword": "condition",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to train, accustom, or govern the terms of an agreement"
  },
  {
    "headword": "conditional",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "subject to one or more requirements being fulfilled"
  },
  {
    "headword": "conditionally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "subject to specific stipulations, covenants, or clauses"
  },
  {
    "headword": "tone",
    "pos": "verb",
    "cefr": "C1",
    "definition": "the general character or attitude of a place, piece of writing"
  },
  {
    "headword": "align",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to place in a line or bring into cooperation and agreement"
  },
  {
    "headword": "alignment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "arrangement in a straight line or alliance with a faction"
  },
  {
    "headword": "supple",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "bending and moving easily and gracefully; flexible and pliant"
  },
  {
    "headword": "manicure",
    "pos": "noun",
    "cefr": "C1",
    "definition": "cosmetic treatment of the hands and fingernails"
  },
  {
    "headword": "manicure",
    "pos": "verb",
    "cefr": "C1",
    "definition": "cosmetic treatment of the hands and fingernails"
  },
  {
    "headword": "pedicure",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a cosmetic treatment of the feet and toenails"
  },
  {
    "headword": "facial",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "pertaining to the face, facial anatomy, or facial expression"
  },
  {
    "headword": "facial",
    "pos": "noun",
    "cefr": "C1",
    "definition": "pertaining to the face, facial anatomy, or facial expression"
  },
  {
    "headword": "bouquet",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an attractively arranged bunch of flowers or distinct scent"
  },
  {
    "headword": "refurbish",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to renovate and redecorate something to restore pristine condition"
  },
  {
    "headword": "refurbishment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the renovation and redecoration of a building or asset"
  },
  {
    "headword": "grounds",
    "pos": "noun",
    "cefr": "C1",
    "definition": "outdoor area"
  },
  {
    "headword": "grounds",
    "pos": "noun",
    "cefr": "C1",
    "definition": "coffee grounds"
  },
  {
    "headword": "grounds",
    "pos": "noun",
    "cefr": "C1",
    "definition": "reason"
  },
  {
    "headword": "ground",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to base on something"
  },
  {
    "headword": "lethargy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a lack of energy, vigor, and enthusiasm; sluggish torpor"
  },
  {
    "headword": "lethargic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "affected by lethargy; sluggish, tired, and apathetic"
  },
  {
    "headword": "lethargically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a sluggish, torpid, indifferent, and weary manner"
  },
  {
    "headword": "stately",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having a dignified, unhurried, and grand manner; majestic"
  },
  {
    "headword": "conserve",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to protect from harm, decay, waste, or environmental loss"
  },
  {
    "headword": "conservatory",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a greenhouse for plants, or academy of music and fine arts"
  },
  {
    "headword": "disquieting",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "inducing feelings of anxiety, worry, or acute unease"
  },
  {
    "headword": "fiercely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a powerfully intense, aggressive, or ferocious manner"
  },
  {
    "headword": "grapefruit",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a large round yellow citrus fruit with tart juicy pulp"
  },
  {
    "headword": "exotic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "originating in or characteristic of a distant foreign country"
  },
  {
    "headword": "exotically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an unusual, alluringly foreign, or strikingly novel manner"
  },
  {
    "headword": "flask",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a narrow-necked bottle used in laboratory chemistry or travel"
  },
  {
    "headword": "spacious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having ample space; roomy, broad, and voluminous inside"
  },
  {
    "headword": "gourmet",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "a connoisseur of good food, or fine food of high quality"
  },
  {
    "headword": "gourmet",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a connoisseur of good food, or fine food of high quality"
  },
  {
    "headword": "rich",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "containing a lot of fat/flavor"
  },
  {
    "headword": "conjure",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to summon or evoke a mental image or magical appearance"
  },
  {
    "headword": "creamy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "smooth, rich, and containing cream or resemblance thereto"
  },
  {
    "headword": "sauna",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a small room used as a hot-air or steam bath for relaxation"
  },
  {
    "headword": "remedial",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "giving or intended as a remedy or cure; educational support"
  },
  {
    "headword": "posture",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the position in which someone holds their body; or stance"
  },
  {
    "headword": "sedate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "calm, dignified, and unhurried; or quiet with medication"
  },
  {
    "headword": "sedately",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a quiet, unhurried, composed, and dignified manner"
  },
  {
    "headword": "sedate",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "calm, dignified, and unhurried; or quiet with medication"
  },
  {
    "headword": "clutch",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to grasp or seize tightly and eagerly with hands or claws"
  },
  {
    "headword": "clutch",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to grasp or seize tightly and eagerly with hands or claws"
  },
  {
    "headword": "stagger",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to walk or move unsteadily, or astonish and overwhelm someone"
  },
  {
    "headword": "staggering",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "deeply shocking, astonishing, or extraordinary in scale"
  },
  {
    "headword": "dutiful",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "conscientiously or obediently fulfilling one's duty"
  },
  {
    "headword": "dutifully",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a conscientious, obedient, and respectful manner"
  },
  {
    "headword": "calorie",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a unit of energy measuring food fuel or heat capacity"
  },
  {
    "headword": "firm",
    "pos": "verb",
    "cefr": "C1",
    "definition": "strongly established, resolute, unyielding, or a company"
  },
  {
    "headword": "fabulously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to an extraordinarily impressive degree, or in a legendary way"
  },
  {
    "headword": "premise",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a previous statement or proposition from which another is inferred"
  },
  {
    "headword": "premises",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a house or building together with its land and outbuildings"
  },
  {
    "headword": "eclectic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "deriving ideas, taste, or style from a broad, diverse range"
  },
  {
    "headword": "eclectic",
    "pos": "noun",
    "cefr": "C1",
    "definition": "deriving ideas, taste, or style from a broad, diverse range"
  },
  {
    "headword": "eclectically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a diverse manner drawing upon varied genres or origins"
  },
  {
    "headword": "revere",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to feel deep respect or admiration for someone or something"
  },
  {
    "headword": "harbor/harbour",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to give shelter to, or maintain a secret thought or malice"
  },
  {
    "headword": "recognizable/recognisable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to be recognized or identified from past knowledge"
  },
  {
    "headword": "recognizably/recognisably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that is clearly identifiable or apparent"
  },
  {
    "headword": "batter",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to strike repeatedly with hard blows; damage severely"
  },
  {
    "headword": "battery",
    "pos": "noun",
    "cefr": "C1",
    "definition": "assault and battery"
  },
  {
    "headword": "batter",
    "pos": "noun",
    "cefr": "C1",
    "definition": "pancake batter"
  },
  {
    "headword": "batter",
    "pos": "",
    "cefr": "C1",
    "definition": "one who bats"
  },
  {
    "headword": "unreliably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an undependable, erratic, or inconsistent fashion"
  },
  {
    "headword": "waterfront",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the boundary of land or commercial development along water"
  },
  {
    "headword": "amply",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "enough or more than enough; plentifully and convincingly"
  },
  {
    "headword": "amplification",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of enlarging, expanding, or increasing intensity"
  },
  {
    "headword": "battered",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "beat up"
  },
  {
    "headword": "battered",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "covered in batter before frying"
  },
  {
    "headword": "comply",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to act in accordance with a wish, statute, or command"
  },
  {
    "headword": "compliance",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of conforming to a rule, standard, or requirement"
  },
  {
    "headword": "compliant",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "disposed to agree with others or obey statutory rules"
  },
  {
    "headword": "compliantly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an obedient, submissive, or yielding manner"
  },
  {
    "headword": "blankness",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of having no expression, marks, or contents"
  },
  {
    "headword": "exuberant",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "filled with or characterized by lively, energetic excitement"
  },
  {
    "headword": "exuberance",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of being full of energy, excitement, and cheer"
  },
  {
    "headword": "exuberantly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an energetic, enthusiastically cheerful, and lively manner"
  },
  {
    "headword": "linear",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "arranged in or extending along a straight line; sequential"
  },
  {
    "headword": "linearly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a direct, sequential, or directly proportionate manner"
  },
  {
    "headword": "flourish",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to grow or develop in a healthy, vigorous, or prosperous way"
  },
  {
    "headword": "flourish",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to grow or develop in a healthy, vigorous, or prosperous way"
  },
  {
    "headword": "anchor",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to secure firmly in position, or provide a stable foundation"
  },
  {
    "headword": "anchored",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "firmly fastened, fixed, or rooted to a secure base"
  },
  {
    "headword": "domination",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the exercise of supreme control or paramount influence"
  },
  {
    "headword": "dominant",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "most important, powerful, or influential; governing"
  },
  {
    "headword": "dominantly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an overwhelmingly powerful or prevailing manner"
  },
  {
    "headword": "interject",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to say something abruptly as an interruption or aside"
  },
  {
    "headword": "interjection",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an abrupt remark or interruption inserted into dialogue"
  },
  {
    "headword": "gush",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to flow out in a rapid, plentiful stream; praise effusively"
  },
  {
    "headword": "gushing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "praising someone with excessive enthusiasm; or pouring out"
  },
  {
    "headword": "gush",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to flow out in a rapid, plentiful stream; praise effusively"
  },
  {
    "headword": "gushingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with extravagant, effusive, and unrestrained emotional praise"
  },
  {
    "headword": "voracious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "consuming food or knowledge with ravenous, insatiable zeal"
  },
  {
    "headword": "voraciously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with enormous, insatiable enthusiasm or boundless appetite"
  },
  {
    "headword": "sketchbook",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a book of blank pages on which artists make preliminary sketches"
  },
  {
    "headword": "sketch",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a rough or unfinished drawing or outline of an idea"
  },
  {
    "headword": "prop",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to support by placing against something; or a theater object"
  },
  {
    "headword": "prop",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to support by placing against something; or a theater object"
  },
  {
    "headword": "imp",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a mischievous, playful child or small mythical goblin"
  },
  {
    "headword": "impish",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "inclined to do slightly naughty things for fun; mischievous"
  },
  {
    "headword": "impishly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a playful, mischievous, or impudently teasing manner"
  },
  {
    "headword": "wicked",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "morally degenerate, vicious, or playfully mischievous"
  },
  {
    "headword": "wickedly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an immoral, malicious, or cleverly subversive manner"
  },
  {
    "headword": "macabre",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "disturbing, horrifying, and gruesome because of death motifs"
  },
  {
    "headword": "gusto",
    "pos": "noun",
    "cefr": "C1",
    "definition": "enthusiastic enjoyment, zest, and vigorous enthusiasm in doing"
  },
  {
    "headword": "tantamount",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "equivalent in seriousness to; virtually the same as"
  },
  {
    "headword": "antics",
    "pos": "noun",
    "cefr": "C1",
    "definition": "foolish, outrageous, or playfully eccentric behavior"
  },
  {
    "headword": "lapse",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a brief failure of memory or concentration, or interval"
  },
  {
    "headword": "lapse",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a brief failure of memory or concentration, or interval"
  },
  {
    "headword": "relapse",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to deteriorate after a period of improvement; recurrence"
  },
  {
    "headword": "relapse",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to deteriorate after a period of improvement; recurrence"
  },
  {
    "headword": "impede",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to delay, obstruct, or prevent progress and movement"
  },
  {
    "headword": "impediment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a hindrance or obstruction in doing something; defect"
  },
  {
    "headword": "taut",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "stretched or pulled tight; not slack; concise and tense"
  },
  {
    "headword": "tautly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a tight, strained, tense, or rigorously disciplined way"
  },
  {
    "headword": "jersey",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a knitted garment with sleeves, or distinctive cycling shirt"
  },
  {
    "headword": "jersey",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "a knitted garment with sleeves, or distinctive cycling shirt"
  },
  {
    "headword": "startling",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "very surprising, astonishing, or remarkable; shocking"
  },
  {
    "headword": "startlingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a very surprising, astonishing, or remarkable manner"
  },
  {
    "headword": "slack",
    "pos": "verb",
    "cefr": "C1",
    "definition": "not taut or held tightly in position; loose or sluggish"
  },
  {
    "headword": "slack",
    "pos": "noun",
    "cefr": "C1",
    "definition": "not taut or held tightly in position; loose or sluggish"
  },
  {
    "headword": "slack",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "not taut or held tightly in position; loose or sluggish"
  },
  {
    "headword": "slackly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a loose, negligent, careless, or sluggish manner"
  },
  {
    "headword": "unwavering",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "steadfast, resolute, and immune to hesitation or doubt"
  },
  {
    "headword": "unwaveringly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a resolute, steadfast, and unyielding manner"
  },
  {
    "headword": "removed",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "distant, separated by distance, or distinct in relationship"
  },
  {
    "headword": "buffoon",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a ridiculous but amusing person; a clownish jester"
  },
  {
    "headword": "beguiling",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "charming, enchanting, or disarming, often in a deceptive way"
  },
  {
    "headword": "beguilingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a charming, captivating, or deceptively alluring manner"
  },
  {
    "headword": "blithely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a casual, cheerful, and unconcerned or indifferent manner"
  },
  {
    "headword": "stray",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to move away aimlessly from a group or proper path"
  },
  {
    "headword": "stray",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "to move away aimlessly from a group or proper path"
  },
  {
    "headword": "stray",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to move away aimlessly from a group or proper path"
  },
  {
    "headword": "mythological",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to, based on, or appearing in ancient myths"
  },
  {
    "headword": "mythology",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a collection of myths belonging to a particular cultural tradition"
  },
  {
    "headword": "venerate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to regard with profound deference, respect, and reverence"
  },
  {
    "headword": "veneration",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a profound feeling of deep respect, reverence, and awe"
  },
  {
    "headword": "ethical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to moral principles or the branch of ethics"
  },
  {
    "headword": "ethically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner consistent with moral principles of right conduct"
  },
  {
    "headword": "heroine",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a woman admired for her courage, outstanding feats, or noble traits"
  },
  {
    "headword": "refreshing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "welcomely new or different; stimulating and restorative"
  },
  {
    "headword": "refresh",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to give new strength or energy to; update display of"
  },
  {
    "headword": "refreshingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an invigorating, pleasantly new, and welcome manner"
  },
  {
    "headword": "zany",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "eccentrically ludicrous, amusingly bizarre, or clownish"
  },
  {
    "headword": "devotee",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an ardent follower, admirer, or enthusiast of an art or cause"
  },
  {
    "headword": "salve",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an ointment used to promote healing of skin or soothe mind"
  },
  {
    "headword": "salvation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "deliverance from harm, ruin, loss, or spiritual damnation"
  },
  {
    "headword": "salvage",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to rescue a wrecked or disabled ship or its cargo from loss"
  },
  {
    "headword": "staccato",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "composed of short, sharp, distinct musical sounds or words"
  },
  {
    "headword": "staccato",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "composed of short, sharp, distinct musical sounds or words"
  },
  {
    "headword": "verve",
    "pos": "noun",
    "cefr": "C1",
    "definition": "vivacity, vigor, enthusiasm, and animated stylistic energy"
  },
  {
    "headword": "motley",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "incongruously varied in appearance or character; disparate"
  },
  {
    "headword": "preach",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to deliver a sermon, or advocate moral beliefs earnestly"
  },
  {
    "headword": "preacher",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who preaches, especially an ordained minister"
  },
  {
    "headword": "behind",
    "pos": "preposition",
    "cefr": "C1",
    "definition": "the cause of"
  },
  {
    "headword": "continuity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the unbroken and consistent existence or operation of something"
  },
  {
    "headword": "justly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "according to moral justice, fairness, and valid desert"
  },
  {
    "headword": "wry",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "dryly humorous, ironically sardonic, or contorted"
  },
  {
    "headword": "wryly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with dry, sardonic, or understated grim amusement"
  },
  {
    "headword": "poetess",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a female poet who composes verses of literary art"
  },
  {
    "headword": "confide",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to trust someone by imparting private or secret matters"
  },
  {
    "headword": "sentient",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to perceive or feel things; endowed with consciousness"
  },
  {
    "headword": "sentiment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a view of or attitude toward an event; emotion or opinion"
  },
  {
    "headword": "sentimental",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "prompted by feelings of tenderness, sadness, or nostalgia"
  },
  {
    "headword": "sentimentally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a nostalgic, tender, or emotionally indulgent manner"
  },
  {
    "headword": "tangle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to twist together into a confused mass, or an entangled knot"
  },
  {
    "headword": "tangle",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to twist together into a confused mass, or an entangled knot"
  },
  {
    "headword": "tangled",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "twisted, intertwined, or complicated in an intricate mess"
  },
  {
    "headword": "untangle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to unravel knots or clarify intricate, perplexing dilemmas"
  },
  {
    "headword": "untangled",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "freed from physical entanglements or cognitive confusion"
  },
  {
    "headword": "perceptive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing sensitive insight, discernment, and perception"
  },
  {
    "headword": "perceptively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with acute discernment, sharp intuition, and deep insight"
  },
  {
    "headword": "outset",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the start, inception, or initial beginning of an enterprise"
  },
  {
    "headword": "tycoon",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a wealthy, powerful person in business or industry; magnate"
  },
  {
    "headword": "launch",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to set in motion, initiate, or propel a vessel or product"
  },
  {
    "headword": "engross",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to absorb all the attention, focus, or interest of someone"
  },
  {
    "headword": "engrossing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "absorbing all one's attention, interest, or mental focus"
  },
  {
    "headword": "plague",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a contagious disease, or to cause continual distress to"
  },
  {
    "headword": "orphan",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a child whose parents are deceased, or deprive of parents"
  },
  {
    "headword": "detritus",
    "pos": "noun",
    "cefr": "C1",
    "definition": "waste, debris, or disintegrating particles of organic matter"
  },
  {
    "headword": "detriment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of being harmed, damaged, or impaired in quality"
  },
  {
    "headword": "detrimental",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "tending to cause harm, injury, or disadvantage to someone"
  },
  {
    "headword": "detrimentally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that produces severe harm or disadvantage"
  },
  {
    "headword": "domestically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner relating to the home, household, or one's country"
  },
  {
    "headword": "domesticate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to tame an animal or adapt a plant for human cultivation"
  },
  {
    "headword": "domestication",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the process of taming wildlife for domestic human cultivation"
  },
  {
    "headword": "eccentric",
    "pos": "noun",
    "cefr": "C1",
    "definition": "unconventional, slightly strange, and idiosyncratic in behavior"
  },
  {
    "headword": "eccentric",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unconventional, slightly strange, and idiosyncratic in behavior"
  },
  {
    "headword": "eccentrically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an idiosyncratic, unconventional, or quirky manner"
  },
  {
    "headword": "render",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to provide or give a service, or cause to become in state"
  },
  {
    "headword": "rendering",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a performance of a piece of music or art, or translation"
  },
  {
    "headword": "pathos",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a quality that evokes pity, compassion, or profound sadness"
  },
  {
    "headword": "tailor",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to adapt or adjust for a particular purpose or person; clothier"
  },
  {
    "headword": "tailor",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to adapt or adjust for a particular purpose or person; clothier"
  },
  {
    "headword": "personalize/personalise",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to design or tailor something to meet someone's requirements"
  },
  {
    "headword": "personalization/personalisation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of designing or tailoring to produce custom fit"
  },
  {
    "headword": "personification",
    "pos": "noun",
    "cefr": "C1",
    "definition": "attribution of human characteristics to something non-human"
  },
  {
    "headword": "limitless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "without end, boundary, or limit; infinite in scale"
  },
  {
    "headword": "apprentice",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person learning a trade from a skilled employer"
  },
  {
    "headword": "apprentice",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a person learning a trade from a skilled employer"
  },
  {
    "headword": "apprenticeship",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the position or period of learning under a master craftsman"
  },
  {
    "headword": "precision",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality, condition, or fact of being exact and accurate"
  },
  {
    "headword": "swap",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to take part in an exchange of goods, positions, or roles"
  },
  {
    "headword": "swap",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to take part in an exchange of goods, positions, or roles"
  },
  {
    "headword": "perfect",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make something completely free from faults or defects"
  },
  {
    "headword": "silhouette",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the dark shape and outline of someone or something against light"
  },
  {
    "headword": "nondescript",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "lacking distinctive or interesting features or characteristics"
  },
  {
    "headword": "signal",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a gesture, action, or sound conveying a notice or order"
  },
  {
    "headword": "negligible",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "so small or unimportant as to be not worth considering"
  },
  {
    "headword": "negligent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "failing to take proper care over something; derelict"
  },
  {
    "headword": "negligently",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a careless, inattentive, or neglectful manner"
  },
  {
    "headword": "principally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "for the most part; chiefly, primarily, and mainly"
  },
  {
    "headword": "altruism",
    "pos": "noun",
    "cefr": "C1",
    "definition": "disinterested and selfless concern for the welfare of others"
  },
  {
    "headword": "altruistic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing a selfless concern for the well-being of others"
  },
  {
    "headword": "scenario",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a postulated sequence or development of future events"
  },
  {
    "headword": "voluntary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "undertaken out of autonomous personal volition without compulsion"
  },
  {
    "headword": "voluntarily",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "out of uncoerced personal choice and willing agency"
  },
  {
    "headword": "reap",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to harvest crops, or receive as a consequence of actions"
  },
  {
    "headword": "paternal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing a father's affection; related through the father"
  },
  {
    "headword": "maternal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to a mother, especially during pregnancy or childhood"
  },
  {
    "headword": "maternalistic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "displaying maternal authority, protection, and benevolence"
  },
  {
    "headword": "paternalistic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "governing people in a paternal way, providing needs without freedom"
  },
  {
    "headword": "provisions",
    "pos": "noun",
    "cefr": "C1",
    "definition": "foodstuffs"
  },
  {
    "headword": "injustice",
    "pos": "noun",
    "cefr": "C1",
    "definition": "lack of fairness, violation of rights, or unjust conduct"
  },
  {
    "headword": "impoverished",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "reduced to poverty; or exhausted of vital assets"
  },
  {
    "headword": "unsustainable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "incapable of being continued, endured, or ecologically maintained"
  },
  {
    "headword": "unsustainably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that rapidly depletes essential resources"
  },
  {
    "headword": "sustainable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to be maintained at a certain rate or level; eco-friendly"
  },
  {
    "headword": "sustainably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a way that can be maintained without exhausting resources"
  },
  {
    "headword": "bypass",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to avoid or circumvent an obstacle, procedure, or congestion"
  },
  {
    "headword": "imperative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "of vital importance; crucial, authoritative, or essential"
  },
  {
    "headword": "imperative",
    "pos": "noun",
    "cefr": "C1",
    "definition": "of vital importance; crucial, authoritative, or essential"
  },
  {
    "headword": "cynic",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who believes people are motivated purely by self-interest"
  },
  {
    "headword": "cynical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "distrustful of human sincerity, morality, or integrity"
  },
  {
    "headword": "cynically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with profound pessimism, doubt, or sneering skepticism"
  },
  {
    "headword": "cynicism",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an inclination to question motives and distrust human virtue"
  },
  {
    "headword": "sarcasm",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the use of irony to mock or convey contempt"
  },
  {
    "headword": "sarcastic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "marked by or given to using irony in order to mock"
  },
  {
    "headword": "sarcastically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an ironically mocking, derisive, or cutting manner"
  },
  {
    "headword": "misplace",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to put in the wrong location and lose temporarily"
  },
  {
    "headword": "symptomatic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "serving as a symptom or sign, especially of something undesirable"
  },
  {
    "headword": "degrade",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to lower the moral character, quality, or chemical grade of"
  },
  {
    "headword": "degrading",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "causing humiliation or loss of dignity and moral respect"
  },
  {
    "headword": "degradation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the condition or process of degrading or deteriorating"
  },
  {
    "headword": "discourse",
    "pos": "noun",
    "cefr": "C1",
    "definition": "formal written or spoken debate, dialogue, or academic treatise"
  },
  {
    "headword": "amid",
    "pos": "preposition",
    "cefr": "C1",
    "definition": "surrounded by; in the middle or course of an event"
  },
  {
    "headword": "hedgehog",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a small nocturnal spiny mammal capable of rolling into a ball"
  },
  {
    "headword": "nocturnal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "done, occurring, or active during the night hours"
  },
  {
    "headword": "hibernate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to spend winter in a dormant state, or remain inactive"
  },
  {
    "headword": "hibernation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of inactivity and metabolic depression in animals"
  },
  {
    "headword": "convict",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to formally declare guilty of a criminal offense in court"
  },
  {
    "headword": "convict",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to formally declare guilty of a criminal offense in court"
  },
  {
    "headword": "conviction",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a firmly held belief, or formal finding of legal guilt"
  },
  {
    "headword": "latent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "existing but dormant, concealed, or not yet developed"
  },
  {
    "headword": "snooze",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a brief, light sleep, especially one taken during the day"
  },
  {
    "headword": "classy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "stylish, sophisticated, elegant, and fashionable in taste"
  },
  {
    "headword": "wrench",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to pull, twist, or extract suddenly with violent effort"
  },
  {
    "headword": "reminisce",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to indulge in enjoyable recollection of past events"
  },
  {
    "headword": "reminiscent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "tending to remind someone of something; evocative of"
  },
  {
    "headword": "intuit",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to understand or know by instinct rather than conscious logic"
  },
  {
    "headword": "intuition",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the ability to understand something instinctively and immediately"
  },
  {
    "headword": "intuitive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "based on what one feels to be true without rationale"
  },
  {
    "headword": "intuitively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "without conscious reasoning; purely through instinct"
  },
  {
    "headword": "marginal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "of secondary or minor importance; situated at the edge"
  },
  {
    "headword": "marginally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to only a limited extent; slightly, barely, or insignificantly"
  },
  {
    "headword": "crude",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unrefined, raw, or rudimentary and lacking sophistication"
  },
  {
    "headword": "crudely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a rudimentary, unrefined, or blunt and coarse manner"
  },
  {
    "headword": "strap",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a strip of leather or cloth used to fasten or hold things"
  },
  {
    "headword": "strap",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a strip of leather or cloth used to fasten or hold things"
  },
  {
    "headword": "strapping",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "big, tall, robust, and physically strong"
  },
  {
    "headword": "scoff",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to speak about someone or something in a scornfully derisive way"
  },
  {
    "headword": "fiddly",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "awkward to do or handle because of smallness and complexity"
  },
  {
    "headword": "fiddler",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a violin player, or someone who meddles or tampers idly"
  },
  {
    "headword": "fiddle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to manipulate or touch idly, or dishonestly tamper with data"
  },
  {
    "headword": "fiddle",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to manipulate or touch idly, or dishonestly tamper with data"
  },
  {
    "headword": "unmusical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "devoid of pleasant melodic harmony or rhythm"
  },
  {
    "headword": "unmusically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a dissonant, discordant, or harsh acoustic manner"
  },
  {
    "headword": "repertory",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the performance of varied plays by a permanent company"
  },
  {
    "headword": "concerto",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a musical composition for a solo instrument and orchestra"
  },
  {
    "headword": "premier",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "first in importance, order, or position; leading prime"
  },
  {
    "headword": "premier",
    "pos": "noun",
    "cefr": "C1",
    "definition": "first in importance, order, or position; leading prime"
  },
  {
    "headword": "fanatic",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person filled with excessive, single-minded religious or political zeal"
  },
  {
    "headword": "fanatic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "a person filled with excessive, single-minded religious or political zeal"
  },
  {
    "headword": "fanatically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with extreme, obsessive, and single-minded enthusiasm"
  },
  {
    "headword": "acoustically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in terms of sound properties, hearing, or acoustic fidelity"
  },
  {
    "headword": "acoustic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to sound, the sense of hearing, or non-electric music"
  },
  {
    "headword": "acoustics",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the scientific properties or qualities of sound transmission"
  },
  {
    "headword": "compromised",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "vulnerable, damaged, or adjusted via mutual concessions"
  },
  {
    "headword": "daunt",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to intimidate, subdue the courage of, or dismay someone"
  },
  {
    "headword": "daunting",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "seeming difficult to deal with in anticipation; intimidating"
  },
  {
    "headword": "realist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who accepts a situation as it is and is pragmatic"
  },
  {
    "headword": "realism",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the attitude of accepting a situation as it is; fidelity to life"
  },
  {
    "headword": "recess",
    "pos": "noun",
    "cefr": "C1",
    "definition": "part of a wall that is set back"
  },
  {
    "headword": "recess",
    "pos": "noun",
    "cefr": "C1",
    "definition": "break-time"
  },
  {
    "headword": "recessive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to heritable characteristics masked by dominant genes"
  },
  {
    "headword": "prolific",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "producing much fruit, foliage, or many artistic works"
  },
  {
    "headword": "prolifically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in large quantities, high frequency, or with fertile abundance"
  },
  {
    "headword": "proliferate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to increase rapidly in numbers; multiply and expand"
  },
  {
    "headword": "fragmentation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the process of breaking into small, separate, isolated parts"
  },
  {
    "headword": "campaign",
    "pos": "verb",
    "cefr": "C1",
    "definition": "an organized course of action to achieve a strategic goal"
  },
  {
    "headword": "astray",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "away from the correct path, moral direction, or intention"
  },
  {
    "headword": "duration",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the length of time that something continues or persists"
  },
  {
    "headword": "durable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to withstand wear, pressure, or damage; hard-wearing"
  },
  {
    "headword": "durable",
    "pos": "noun",
    "cefr": "C1",
    "definition": "able to withstand wear, pressure, or damage; hard-wearing"
  },
  {
    "headword": "likelihood",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state or fact of something being probable or likely"
  },
  {
    "headword": "naive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing a lack of experience, wisdom, or sound judgment"
  },
  {
    "headword": "naively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an innocent, gullible, or unsophisticated manner"
  },
  {
    "headword": "naivety",
    "pos": "noun",
    "cefr": "C1",
    "definition": "innocence or lack of informed judgment and experience"
  },
  {
    "headword": "impervious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "unable to be affected, penetrated, or influenced by"
  },
  {
    "headword": "ludicrous",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "so foolish, unreasonable, or out of place as to be amusing"
  },
  {
    "headword": "ludicrously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to an absurd, ridiculous, and laughably foolish degree"
  },
  {
    "headword": "cost-effective",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "yielding advantageous commercial returns for outlay incurred"
  },
  {
    "headword": "gruesome",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "causing shock, repulsiveness, horror, and visceral disgust"
  },
  {
    "headword": "gruesomely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a horrifyingly gruesome, macabre, or revolting manner"
  },
  {
    "headword": "envisage",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to contemplate or conceive of as a future possibility"
  },
  {
    "headword": "screenwriter",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who writes screenplays for motion pictures or TV"
  },
  {
    "headword": "mingle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to mix or cause to mix together; socialize at a gathering"
  },
  {
    "headword": "churn",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to agitate vigorously, or produce mechanically in large volume"
  },
  {
    "headword": "buffer",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a person or thing that prevents incompatible things from clashing"
  },
  {
    "headword": "buffer",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person or thing that prevents incompatible things from clashing"
  },
  {
    "headword": "irate",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "feeling or characterized by intense, fiery anger"
  },
  {
    "headword": "irately",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an extremely angry, incensed, or indignant manner"
  },
  {
    "headword": "docile",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "ready to accept control or instruction; submissive"
  },
  {
    "headword": "docilely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a compliant, gentle, and easily managed manner"
  },
  {
    "headword": "fiend",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an evil spirit, cruel person, or obsessive enthusiast"
  },
  {
    "headword": "fiendish",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "extremely cruel, wicked, or diabolically complicated"
  },
  {
    "headword": "fiendishly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an extremely cruel, diabolical, or difficult manner"
  },
  {
    "headword": "transfix",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to cause someone to become motionless with horror, wonder, or awe"
  },
  {
    "headword": "gypsy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a member of a nomadic people, or free-spirited wanderer"
  },
  {
    "headword": "temperament",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person's nature, especially as it affects their behavior"
  },
  {
    "headword": "temperamental",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to a person's temperament; erratic and moody"
  },
  {
    "headword": "temperamentally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with regard to a person's inborn nature or temperament"
  },
  {
    "headword": "screenplay",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the script of a film, including acting instructions and scenes"
  },
  {
    "headword": "disillusionment",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a feeling of disappointment resulting from shattered ideals"
  },
  {
    "headword": "demise",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person's death, or the permanent termination of an era"
  },
  {
    "headword": "raunchy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "earthy, boisterous, sexually explicit, or provocative"
  },
  {
    "headword": "raunchily",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a provocative, earthy, sexually crude, or boisterous way"
  },
  {
    "headword": "overdraft",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a deficit in a bank account caused by drawing more funds"
  },
  {
    "headword": "overdraft",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a deficit in a bank account caused by drawing more funds"
  },
  {
    "headword": "synopsis",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a brief summary or general survey of something; overview"
  },
  {
    "headword": "renown",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the condition of being known or talked about by many; fame"
  },
  {
    "headword": "contest",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to dispute, oppose, or challenge the legality of a decision"
  },
  {
    "headword": "contested",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "disputed, vigorously challenged, or subject to debate"
  },
  {
    "headword": "verandah",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a roofed, open-sided porch extending alongside an edifice"
  },
  {
    "headword": "occupational",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to a person's job, profession, or career duties"
  },
  {
    "headword": "verdict",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the definitive judgment, finding, or conclusion reached"
  },
  {
    "headword": "ventilate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to admit fresh airflow or voice an grievance openly"
  },
  {
    "headword": "ventilation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the circulation of fresh air or public airing of discourse"
  },
  {
    "headword": "occupant",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who resides, works, or is present in a place"
  },
  {
    "headword": "radiator",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a device for heating a room or cooling an engine"
  },
  {
    "headword": "homely",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "simple, comfortable, and unpretentious; or plain in appearance"
  },
  {
    "headword": "bureaucratic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to rigid, complex administrative systems and rules"
  },
  {
    "headword": "bureaucratically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner overly bound by complex red tape and rules"
  },
  {
    "headword": "adjustable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "capable of being altered or adapted to fit requirements"
  },
  {
    "headword": "fatigue",
    "pos": "noun",
    "cefr": "C1",
    "definition": "extreme tiredness resulting from mental or physical exertion"
  },
  {
    "headword": "muscular",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having well-developed muscles; strong, robust, and athletic"
  },
  {
    "headword": "versatile",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "capable of adapting adroitly to numerous diverse purposes"
  },
  {
    "headword": "versatility",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of possessing multifaceted adaptability and skills"
  },
  {
    "headword": "stimuli",
    "pos": "noun",
    "cefr": "C1",
    "definition": "things that arouse activity or energy in someone or something"
  },
  {
    "headword": "uninspiring",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "lacking imaginative vitality, dull, or pedestrian"
  },
  {
    "headword": "mutually",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with mutual, shared action or reciprocal relation"
  },
  {
    "headword": "somber/sombre",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "dark or dull in color or tone; gloomy and solemn"
  },
  {
    "headword": "somberly/sombrely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a solemn, gloomy, grave, or melancholy manner"
  },
  {
    "headword": "clutter",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a disorderly collection or crowded untidiness of objects"
  },
  {
    "headword": "clutter",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a disorderly collection or crowded untidiness of objects"
  },
  {
    "headword": "lodge",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to stay temporarily, provide accommodation, or formally file"
  },
  {
    "headword": "dislodge",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to knock, force, or dislodge out of a fixed position"
  },
  {
    "headword": "carpenter",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who builds or repairs wooden structures"
  },
  {
    "headword": "carpentry",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the activity or skill of building wooden structures and artifacts"
  },
  {
    "headword": "transit",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the carrying of people, goods, or materials from one place to another"
  },
  {
    "headword": "plummet",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to fall or drop straight down at high velocity; plunge"
  },
  {
    "headword": "circulate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to move continuously through a closed system, or spread widely"
  },
  {
    "headword": "circulation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "movement through a system, or distribution count of periodicals"
  },
  {
    "headword": "demography",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the statistical study of human population changes and metrics"
  },
  {
    "headword": "demographic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to the structure, census, and statistics of populations"
  },
  {
    "headword": "demographic",
    "pos": "noun",
    "cefr": "C1",
    "definition": "relating to the structure, census, and statistics of populations"
  },
  {
    "headword": "demographically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in terms of census, age, income, or population demographics"
  },
  {
    "headword": "phenomenal",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "remarkable, extraordinary, or perceptible by the senses"
  },
  {
    "headword": "phenomenally",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to an extraordinary, remarkable, and exceptional degree"
  },
  {
    "headword": "prophet",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person regarded as an inspired teacher of divine will"
  },
  {
    "headword": "prophetic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "accurately describing or predicting what will happen in future"
  },
  {
    "headword": "paywall",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a digital system preventing access to webpage content without fee"
  },
  {
    "headword": "firewall",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a digital security partition blocking unauthorized networks"
  },
  {
    "headword": "launch",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to set in motion, initiate, or propel a vessel or product"
  },
  {
    "headword": "invoice",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a commercial bill itemizing goods sent or services provided"
  },
  {
    "headword": "demolition",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the deliberate destruction or tearing down of a building"
  },
  {
    "headword": "demo",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a demonstration of a product, prototype, or musical recording"
  },
  {
    "headword": "gig",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a live performance, temporary job, or light two-wheeled carriage"
  },
  {
    "headword": "socialization",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the process of learning to behave in a socially acceptable way"
  },
  {
    "headword": "antiquity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the ancient past, especially the period before the Middle Ages"
  },
  {
    "headword": "antiquated",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "old-fashioned, outdated, or no longer viable"
  },
  {
    "headword": "restoration",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of returning something to a former condition"
  },
  {
    "headword": "restorative",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having the ability to restore health, strength, or well-being"
  },
  {
    "headword": "rotate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to move or cause to move in a circle around an axis"
  },
  {
    "headword": "till",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to prepare and cultivate land for crops, or a cash drawer"
  },
  {
    "headword": "coupled",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "linked or combined together with a concurrent phenomenon"
  },
  {
    "headword": "itinerary",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a planned route, schedule, or list of journey destinations"
  },
  {
    "headword": "charter",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a formal document granting sovereign rights, or leased vessel"
  },
  {
    "headword": "charter",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a formal document granting sovereign rights, or leased vessel"
  },
  {
    "headword": "terrain",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a stretch of land, especially with regard to physical features"
  },
  {
    "headword": "resilient",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to withstand or recover quickly from difficult conditions"
  },
  {
    "headword": "resilience",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the capacity to recover quickly from difficulties; toughness"
  },
  {
    "headword": "enterprising",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having or showing initiative, resourcefulness, and daring"
  },
  {
    "headword": "integral",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "necessary to make a whole complete; essential component"
  },
  {
    "headword": "canoe",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a narrow, lightweight boat propelled with a paddle"
  },
  {
    "headword": "magnetic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "having the properties of a magnet, or exerting great charm"
  },
  {
    "headword": "magnetism",
    "pos": "noun",
    "cefr": "C1",
    "definition": "physical magnetic force, or extraordinary personal allure"
  },
  {
    "headword": "magnetically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "by means of magnetic attraction or captivating allure"
  },
  {
    "headword": "credible",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to be believed; convincing, plausible, and sound"
  },
  {
    "headword": "credibly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a convincing, plausible, and trustworthy manner"
  },
  {
    "headword": "credibility",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of being trusted, authentic, and believed in"
  },
  {
    "headword": "credential",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a qualification, achievement, or badge of authority"
  },
  {
    "headword": "acutely",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an intense, sharp, or deeply perceptive manner"
  },
  {
    "headword": "prohibitive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "forbidding, or of a price so high as to prevent purchase"
  },
  {
    "headword": "prohibitively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to a degree that discourages, prevents, or forbids participation"
  },
  {
    "headword": "fissure",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a long, narrow opening, crack, or fracture in rock"
  },
  {
    "headword": "pendulum",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a weight hung from a fixed point swinging freely"
  },
  {
    "headword": "pendulous",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "hanging down loosely and swinging freely; sagging"
  },
  {
    "headword": "suspension",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the action of suspending someone or postponing an activity"
  },
  {
    "headword": "aboard",
    "pos": "preposition",
    "cefr": "C1",
    "definition": "on or into a ship, train, aircraft, or vehicle"
  },
  {
    "headword": "drill",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to pierce with a tool, or instruct via intensive repetition"
  },
  {
    "headword": "drill",
    "pos": "noun",
    "cefr": "C1",
    "definition": "practice of what to do (e.g. in an emergency)"
  },
  {
    "headword": "anthropology",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the scientific study of human biological and cultural history"
  },
  {
    "headword": "anthropologist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an expert in the scientific study of human societies"
  },
  {
    "headword": "squander",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to waste something, especially money or time, in a foolish manner"
  },
  {
    "headword": "munch",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to chew steadily, noisily, and with vigorous mastication"
  },
  {
    "headword": "adjoin",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to be next to and joined with a space or building"
  },
  {
    "headword": "adjoining",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "adjacent, touching, or sharing a common boundary"
  },
  {
    "headword": "wizened",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "shriveled, wrinkled, and weathered with advancing age"
  },
  {
    "headword": "graft",
    "pos": "verb",
    "cefr": "C1",
    "definition": "hard work, insertion of tissue, or corruption in politics"
  },
  {
    "headword": "orchard",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a piece of land planted with fruit trees"
  },
  {
    "headword": "seedling",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a young plant grown from a seed rather than from a cutting"
  },
  {
    "headword": "tract",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an area of land, or a major system of related bodily organs"
  },
  {
    "headword": "folktale",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a traditional story passed on orally among people"
  },
  {
    "headword": "sprout",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to put out shoots, or grow rapidly in large numbers"
  },
  {
    "headword": "sprout",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to put out shoots, or grow rapidly in large numbers"
  },
  {
    "headword": "hypocrisy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the practice of claiming to possess moral standards one lacks"
  },
  {
    "headword": "hypocrite",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who claims virtues or beliefs they do not practice"
  },
  {
    "headword": "hypocritical",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "behaving in a way that contradicts one's stated moral tenets"
  },
  {
    "headword": "hypocritically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that professes moral virtue while practicing deceit"
  },
  {
    "headword": "midwife",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a health practitioner qualified to assist women in childbirth"
  },
  {
    "headword": "harvest",
    "pos": "verb",
    "cefr": "C1",
    "definition": "the gathering of crops, or acquisition of valuable returns"
  },
  {
    "headword": "commercially",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner regarding business profit or marketplace sales"
  },
  {
    "headword": "uniformity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the state of remaining identical, invariable, and homogeneous"
  },
  {
    "headword": "numb",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "deprived of the power of physical sensation or feeling"
  },
  {
    "headword": "numb",
    "pos": "verb",
    "cefr": "C1",
    "definition": "deprived of the power of physical sensation or feeling"
  },
  {
    "headword": "tastebud",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a nerve ending on the tongue that detects gustatory flavors"
  },
  {
    "headword": "amateur",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who engages in a pursuit without formal payment"
  },
  {
    "headword": "amateur",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "a person who engages in a pursuit without formal payment"
  },
  {
    "headword": "retrace",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to go back over the same route, steps, or history again"
  },
  {
    "headword": "chart",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to map, record, or track the development or progress of"
  },
  {
    "headword": "insubordinate",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "defiant of authority; disobedient to valid orders"
  },
  {
    "headword": "insubordination",
    "pos": "noun",
    "cefr": "C1",
    "definition": "defiance of authority and refusal to obey valid orders"
  },
  {
    "headword": "insubordinately",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a defiant, rebellious, and disobedient manner"
  },
  {
    "headword": "subordinate",
    "pos": "noun",
    "cefr": "C1",
    "definition": "lower in rank or position; subservient to higher authority"
  },
  {
    "headword": "primitively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an unsophisticated, crude, or early prehistoric manner"
  },
  {
    "headword": "embark",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to board a vessel, or commence a major new course of action"
  },
  {
    "headword": "expedite",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make an action or process happen more quickly"
  },
  {
    "headword": "contextual",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "depending on or relating to surrounding circumstances"
  },
  {
    "headword": "contextually",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner determined by surrounding circumstances or text"
  },
  {
    "headword": "whilst",
    "pos": "conjunction",
    "cefr": "C1",
    "definition": "during the period that; or in contrast to the fact that"
  },
  {
    "headword": "maneuver/manoeuvre",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a movement or series of moves requiring skill and care"
  },
  {
    "headword": "maneuver/manoeuvre",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a movement or series of moves requiring skill and care"
  },
  {
    "headword": "riveting",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "completely engrossing, compelling, and fascinating to observe"
  },
  {
    "headword": "plunge",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to jump, dive, or fall rapidly into water or a crisis"
  },
  {
    "headword": "plunge",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to jump, dive, or fall rapidly into water or a crisis"
  },
  {
    "headword": "debut",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person's first formal appearance or performance in public"
  },
  {
    "headword": "debut",
    "pos": "verb",
    "cefr": "C1",
    "definition": "a person's first formal appearance or performance in public"
  },
  {
    "headword": "turmoil",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a state of great disturbance, confusion, or uncertain commotion"
  },
  {
    "headword": "scathing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "witheringly harsh, severely critical, and scornful in tone"
  },
  {
    "headword": "unscathing",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "failing to inflict significant damage, harmless, or unscathed"
  },
  {
    "headword": "convoluted",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "extremely complex, intricate, and difficult to follow"
  },
  {
    "headword": "undaunted",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "courageously resolute and undeterred by adversity or danger"
  },
  {
    "headword": "gutsy",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing courage, bold determination, and fighting spirit"
  },
  {
    "headword": "deprivation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the damaging lack of basic necessities, comfort, or assets"
  },
  {
    "headword": "farce",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an absurd event, or comic dramatic work using buffoonery"
  },
  {
    "headword": "portray",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to depict or represent in a work of art or literature"
  },
  {
    "headword": "portrayal",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a depiction of someone or something in a work of art"
  },
  {
    "headword": "elusive",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "difficult to find, catch, grasp, or achieve; slippery"
  },
  {
    "headword": "elude",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to escape from or avoid by cunning, or fail to be remembered"
  },
  {
    "headword": "incisor",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a narrow-edged tooth at the front adapted for cutting"
  },
  {
    "headword": "incision",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a surgical cut made in skin or flesh, or sharp slit"
  },
  {
    "headword": "chisel",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to cut, sculpt, or carve stone or wood with a blade"
  },
  {
    "headword": "chiselled",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "sharply and clearly defined, especially facial features"
  },
  {
    "headword": "gnaw",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to bite or nibble persistently, or cause persistent anxiety"
  },
  {
    "headword": "elongate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make something longer, or extend in duration or spatial length"
  },
  {
    "headword": "telltale",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "revealing, indicating, or betraying what is not intended"
  },
  {
    "headword": "cavity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an unfilled hollow space within a solid mass or tooth"
  },
  {
    "headword": "rustle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make a soft, muffled crackling sound; or steal cattle"
  },
  {
    "headword": "rustle",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to make a soft, muffled crackling sound; or steal cattle"
  },
  {
    "headword": "glean",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to collect information gradually from various diverse sources"
  },
  {
    "headword": "niche",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a specialized segment of the market or comfortable position"
  },
  {
    "headword": "somersault",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an acrobatic movement in which a person turns heels over head"
  },
  {
    "headword": "somersault",
    "pos": "verb",
    "cefr": "C1",
    "definition": "an acrobatic movement in which a person turns heels over head"
  },
  {
    "headword": "exhilarate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make someone feel very happy, animated, and elated"
  },
  {
    "headword": "exhilarating",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "making one feel very happy, animated, thrilled, or elated"
  },
  {
    "headword": "exhilaration",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a feeling of great excitement, high animation, and happiness"
  },
  {
    "headword": "physicality",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality or state of being physical or bodily robust"
  },
  {
    "headword": "hack",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to cut roughly, gain unauthorized computer access, or endure"
  },
  {
    "headword": "hack",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to cut roughly, gain unauthorized computer access, or endure"
  },
  {
    "headword": "lust",
    "pos": "noun",
    "cefr": "C1",
    "definition": "very strong sexual desire, or overwhelming passion for power"
  },
  {
    "headword": "unsettling",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "disturbing and causing acute emotional or intellectual unease"
  },
  {
    "headword": "unsettle",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to disturb the composure, stability, or certainty of"
  },
  {
    "headword": "suburban",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "relating to or characteristic of a residential suburb; conventional"
  },
  {
    "headword": "suburbia",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the suburbs or their inhabitants regarded collectively"
  },
  {
    "headword": "dramatist",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a person who writes plays; an accomplished playwright"
  },
  {
    "headword": "characterization/characterisation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the description, portrayal, or analysis of distinctive qualities"
  },
  {
    "headword": "quirky",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "characterized by peculiar or unexpected traits; idiosyncratic"
  },
  {
    "headword": "quirky",
    "pos": "noun",
    "cefr": "C1",
    "definition": "characterized by peculiar or unexpected traits; idiosyncratic"
  },
  {
    "headword": "sprawl",
    "pos": "noun",
    "cefr": "C1",
    "definition": "to spread out over a large area in an untidy or irregular way"
  },
  {
    "headword": "sprawl",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to spread out over a large area in an untidy or irregular way"
  },
  {
    "headword": "ingenuity",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality of being clever, inventive, and resourceful"
  },
  {
    "headword": "panorama",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an unbroken view of the whole region surrounding an observer"
  },
  {
    "headword": "panoramic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "with a wide, comprehensive, and unbroken view of a region"
  },
  {
    "headword": "benign",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "gentle and kindly; not causing harm, damage, or disease"
  },
  {
    "headword": "benignly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a gentle, harmless, and benevolent manner"
  },
  {
    "headword": "explosively",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "suddenly, violently, dramatically, or in a bursting manner"
  },
  {
    "headword": "bequeath",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to leave or pass on to a beneficiary or posterity"
  },
  {
    "headword": "legacy",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an amount of money or historical impact left by predecessors"
  },
  {
    "headword": "synthetic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "made by chemical synthesis, especially to imitate natural product"
  },
  {
    "headword": "synthetically",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "by artificial or chemical means rather than natural growth"
  },
  {
    "headword": "lackluster/lacklustre",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "lacking in vitality, brilliance, or enthusiasm; mediocre"
  },
  {
    "headword": "elastic",
    "pos": "noun",
    "cefr": "C1",
    "definition": "able to resume normal shape after contraction; adaptable"
  },
  {
    "headword": "elastic",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "able to resume normal shape after contraction; adaptable"
  },
  {
    "headword": "appall/appal",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to greatly dismay, shock, or horrify someone"
  },
  {
    "headword": "appalling",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "causing shock, dismay, or acute disgust; terrible"
  },
  {
    "headword": "appallingly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "to a shocking, dreadful, or horrifying degree"
  },
  {
    "headword": "pounce",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to spring or swoop suddenly so as to catch prey"
  },
  {
    "headword": "abound",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to exist in large numbers or great quantities"
  },
  {
    "headword": "sap",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the fluid circulating in plants, or to gradually deplete energy"
  },
  {
    "headword": "monotonous",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "dull, tedious, and repetitious; lacking in variety and tone"
  },
  {
    "headword": "monotonously",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a tedious, unvarying, and repetitive single tone"
  },
  {
    "headword": "monotony",
    "pos": "noun",
    "cefr": "C1",
    "definition": "lack of variety and interest; tedious repetition and routine"
  },
  {
    "headword": "turn to",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to apply to someone for help, advice, or solace; consult"
  },
  {
    "headword": "ingenious",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "clever, original, and inventive in mental conception"
  },
  {
    "headword": "plaque",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an ornamental tablet fixed to a wall in commemoration"
  },
  {
    "headword": "neutralize/neutralise",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to render something harmless or ineffective by counteracting it"
  },
  {
    "headword": "neutralization/neutralisation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the act of counteracting or making something harmless"
  },
  {
    "headword": "salivate",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to produce saliva in the mouth, often in anticipation"
  },
  {
    "headword": "cessation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the fact or process of ending or being brought to a cessation"
  },
  {
    "headword": "remorse",
    "pos": "noun",
    "cefr": "C1",
    "definition": "deep regret or guilt for a wrong committed; contrition"
  },
  {
    "headword": "remorseless",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "never abating in severity, or devoid of moral compassion"
  },
  {
    "headword": "remorsefully",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "with deep guilt, sorrowful contrition, and genuine regret"
  },
  {
    "headword": "remorselessly",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in an unyielding, relentless, and mercilessly harsh manner"
  },
  {
    "headword": "inexcusable",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "too bad to be justified, defended, or tolerated"
  },
  {
    "headword": "inexcusably",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a manner that cannot be justified, forgiven, or excused"
  },
  {
    "headword": "inexhaustible",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "impossible to finish, drain, or consume completely; tireless"
  },
  {
    "headword": "unassisted",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "accomplished independently without external aid or collaboration"
  },
  {
    "headword": "heighten",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to make or become more intense, acute, elevated, or sharper"
  },
  {
    "headword": "fixture",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a piece of equipment fixed in place, or regular recurring event"
  },
  {
    "headword": "bulk",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the greater part, magnitude, or large volume of something"
  },
  {
    "headword": "bulky",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "taking up much space, typically inconvenient; unwieldy"
  },
  {
    "headword": "bulk up",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to increase substantially in physical size, weight, or muscle"
  },
  {
    "headword": "digitalize/digitalise",
    "pos": "verb",
    "cefr": "C1",
    "definition": "to convert information into digital computer format"
  },
  {
    "headword": "digitalization/digitalisation",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the conversion of processes, documents, or systems to digital form"
  },
  {
    "headword": "mark-up",
    "pos": "noun",
    "cefr": "C1",
    "definition": "an amount added to the cost price to determine selling price"
  },
  {
    "headword": "complementary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "combining in such a way as to enhance or emphasize qualities"
  },
  {
    "headword": "complimentary",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "expressing praise, or provided free of charge as courtesy"
  },
  {
    "headword": "staple",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a main or important element of something; essential foodstuff"
  },
  {
    "headword": "wares",
    "pos": "noun",
    "cefr": "C1",
    "definition": "manufactured goods, merchandise, or commodities offered for sale"
  },
  {
    "headword": "testament",
    "pos": "noun",
    "cefr": "C1",
    "definition": "something that serves as tangible proof or tribute to a fact"
  },
  {
    "headword": "succulent",
    "pos": "noun",
    "cefr": "C1",
    "definition": "tender, juicy, and tasty; or a plant with fleshy leaves"
  },
  {
    "headword": "succulent",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "tender, juicy, and tasty; or a plant with fleshy leaves"
  },
  {
    "headword": "succulently",
    "pos": "adverb",
    "cefr": "C1",
    "definition": "in a juicy, rich, and mouthwateringly tender manner"
  },
  {
    "headword": "tranquil",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "free from disturbance; calm, peaceful, serene, and quiet"
  },
  {
    "headword": "tranquility",
    "pos": "noun",
    "cefr": "C1",
    "definition": "the quality or state of being tranquil; calm and peace"
  },
  {
    "headword": "spartan",
    "pos": "adjective",
    "cefr": "C1",
    "definition": "showing indifference to comfort or luxury; austere and frugal"
  },
  {
    "headword": "peninsula",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a piece of land almost surrounded by water or projecting out"
  },
  {
    "headword": "billiards",
    "pos": "noun",
    "cefr": "C1",
    "definition": "a tabletop game played with cues and balls on cloth"
  },
  {
    "headword": "exude",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to discharge or radiate an emotion, quality, or liquid slowly"
  },
  {
    "headword": "envisage",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to contemplate or conceive of as a future possibility"
  },
  {
    "headword": "headmistress",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a female principal or headteacher of a private school"
  },
  {
    "headword": "mien",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person's look, facial bearing, or manner indicating character"
  },
  {
    "headword": "timidity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "lack of courage, confidence, or bravery; shy hesitation"
  },
  {
    "headword": "unravel",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to untangle fibers, disintegrate, or solve an enigma"
  },
  {
    "headword": "concurrence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "agreement, concurrence in opinion, or simultaneous occurrence"
  },
  {
    "headword": "unpromising",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "offering scant indication of imminent success or merit"
  },
  {
    "headword": "teem",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to be full of or swarming with living beings or rain"
  },
  {
    "headword": "marvel",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to be filled with wonder, astonishment, or admiration"
  },
  {
    "headword": "outpatient",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a patient receiving medical care without overnight admission"
  },
  {
    "headword": "corpse",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a dead body, especially of a deceased human being"
  },
  {
    "headword": "apprentice",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a person learning a trade from a skilled employer"
  },
  {
    "headword": "constrained",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "severely restricted, stiff, unnatural, or forced"
  },
  {
    "headword": "quirk",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a peculiar behavioral habit, strange aspect, or twist"
  },
  {
    "headword": "indignant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "feeling or showing anger at unfair treatment or insult"
  },
  {
    "headword": "indignantly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an angry, resentful manner triggered by injustice"
  },
  {
    "headword": "eccentricity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an odd, peculiar, or unconventional behavioral habit"
  },
  {
    "headword": "locomotive",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a powered rail vehicle used for pulling trains"
  },
  {
    "headword": "locomotion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "movement or the ability to move from one place to another"
  },
  {
    "headword": "individualism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "habit of being independent and self-reliant; libertarian ethos"
  },
  {
    "headword": "enthuse",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to express or inspire intense enthusiasm, vigor, or interest"
  },
  {
    "headword": "belligerent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "hostile, aggressive, and eager to initiate conflict"
  },
  {
    "headword": "belligerence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "aggressive, hostile, or warlike behavior and disposition"
  },
  {
    "headword": "stoicism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the endurance of pain or hardship without display of feelings"
  },
  {
    "headword": "deliberate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "done consciously and intentionally; carefully unhurried"
  },
  {
    "headword": "recluse",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who lives a solitary life and avoids people"
  },
  {
    "headword": "reclusive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "avoiding the company of other people; solitary and secluded"
  },
  {
    "headword": "metalled",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "paved or surfaced with crushed gravel or road metal"
  },
  {
    "headword": "brief",
    "pos": "noun",
    "cefr": "C2",
    "definition": "legal term"
  },
  {
    "headword": "oblique",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "neither parallel nor at a right angle; indirect or slanting"
  },
  {
    "headword": "facsimile",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an exact copy, replica, or reproduction of a document"
  },
  {
    "headword": "shamble",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to walk with a slow, shuffling, awkward, or unsteady gait"
  },
  {
    "headword": "whir",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to emit a continuous, subdued buzzing or rotary sound"
  },
  {
    "headword": "blight",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a thing that spoils, damages, or severely impairs something"
  },
  {
    "headword": "blight",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a thing that spoils, damages, or severely impairs something"
  },
  {
    "headword": "puritanical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "practicing or affecting strict religious or moral behavior"
  },
  {
    "headword": "brood",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to think deeply about something that makes one unhappy"
  },
  {
    "headword": "brood",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to think deeply about something that makes one unhappy"
  },
  {
    "headword": "disdainful",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "showing contempt, arrogance, or lack of respect"
  },
  {
    "headword": "zoologist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a scientist who investigates animal biology and behavior"
  },
  {
    "headword": "zoology",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the scientific branch dedicated to the study of fauna"
  },
  {
    "headword": "encumbrance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an impediment, heavy burden, or legal liability upon property"
  },
  {
    "headword": "encumber",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to restrict or burden someone or something with impediment"
  },
  {
    "headword": "hypothesis",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a proposed explanation made on the basis of limited evidence"
  },
  {
    "headword": "hypothesize",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to put forward a hypothesis or theoretical supposition"
  },
  {
    "headword": "hypothetical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "based on a possible situation rather than actual reality"
  },
  {
    "headword": "parasitic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "living as a parasite on or in another organism or host"
  },
  {
    "headword": "plumage",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a bird's feathers collectively considered for appearance"
  },
  {
    "headword": "utilitarian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "designed strictly for pragmatic utility rather than ornamentation"
  },
  {
    "headword": "utilize",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to deploy, harness, or convert into practical application"
  },
  {
    "headword": "utility",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being functionally useful, beneficial, or pragmatic"
  },
  {
    "headword": "predilection",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a preference or special liking for something; a bias"
  },
  {
    "headword": "commensurate",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "corresponding in size, extent, amount, or degree; proportionate"
  },
  {
    "headword": "commensurately",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a proportionate, corresponding, or matching manner"
  },
  {
    "headword": "vindicate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to clear from blame, exonerate, or substantiate validity"
  },
  {
    "headword": "vindication",
    "pos": "noun",
    "cefr": "C2",
    "definition": "exoneration, justification, or proof of correctness against doubt"
  },
  {
    "headword": "parable",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a simple story used to illustrate a moral or spiritual lesson"
  },
  {
    "headword": "poise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "graceful and elegant bearing in a person; composure"
  },
  {
    "headword": "minster",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a large or important church, often originally monastic"
  },
  {
    "headword": "wrack",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to inflict ruin, severe torment, or profound mental anguish upon"
  },
  {
    "headword": "ironic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "happening in the opposite way to what is expected"
  },
  {
    "headword": "predecessor",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who held a job or office before the current holder"
  },
  {
    "headword": "ally",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a state or person formally cooperating with another"
  },
  {
    "headword": "callous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "showing or having an insensitive and cruel disregard for others"
  },
  {
    "headword": "callously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an unfeeling, heartless, and ruthlessly indifferent manner"
  },
  {
    "headword": "derelict",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "in a very poor condition as a result of disuse and neglect"
  },
  {
    "headword": "derelict",
    "pos": "noun",
    "cefr": "C2",
    "definition": "in a very poor condition as a result of disuse and neglect"
  },
  {
    "headword": "materialism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "preoccupation with material possessions rather than virtues"
  },
  {
    "headword": "materialistic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "excessively concerned with wealth and material comforts"
  },
  {
    "headword": "ferocity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state or quality of being ferociously fierce or cruel"
  },
  {
    "headword": "utter",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "complete, absolute, unqualified, and total in degree"
  },
  {
    "headword": "utter",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to vocalize, express audibly, or articulate in words"
  },
  {
    "headword": "evokingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner that vividly summons emotional memories or images"
  },
  {
    "headword": "recitation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of repeating something aloud from memory"
  },
  {
    "headword": "equable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not easily disturbed, calm, tranquil, or steady and uniform"
  },
  {
    "headword": "extant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "still in existence; surviving despite historical passage"
  },
  {
    "headword": "denounce",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to publicly declare something to be wrong or reprehensible"
  },
  {
    "headword": "denunciation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a public condemnation of someone or something deemed wicked"
  },
  {
    "headword": "echo",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to reverberate sound, or closely imitate and repeat opinions"
  },
  {
    "headword": "echo",
    "pos": "verb",
    "cefr": "C2",
    "definition": "sound"
  },
  {
    "headword": "echo",
    "pos": "verb",
    "cefr": "C2",
    "definition": "repeat"
  },
  {
    "headword": "requisition",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an official order laying claim to the use of property"
  },
  {
    "headword": "substantiate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to provide evidence to support or prove the truth of an assertion"
  },
  {
    "headword": "inscrutable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "impossible to understand, decipher, or interpret; enigmatic"
  },
  {
    "headword": "stratosphere",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the layer of earth's atmosphere above troposphere; high level"
  },
  {
    "headword": "indulge",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to allow oneself to enjoy the pleasure of something"
  },
  {
    "headword": "indulgence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of indulging, pampering, or gratifying desires"
  },
  {
    "headword": "indulgently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an accommodating, lenient, and gratified manner"
  },
  {
    "headword": "laudatory",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressing praise, high commendation, and hearty acclaim"
  },
  {
    "headword": "laud",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to praise highly, extol, and acclaim in public"
  },
  {
    "headword": "glitz",
    "pos": "noun",
    "cefr": "C2",
    "definition": "extravagant showiness, flashy glamour, and vulgar spectacle"
  },
  {
    "headword": "glitzy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "flashy, showy, and dazzling in an ostentatious manner"
  },
  {
    "headword": "automate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to convert a process to largely automatic operation"
  },
  {
    "headword": "apprehend",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to arrest someone for a crime, or grasp cognitively"
  },
  {
    "headword": "athleticism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the physical qualities and prowess characteristic of athletes"
  },
  {
    "headword": "daunt",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to intimidate, subdue the courage of, or dismay someone"
  },
  {
    "headword": "daunting",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "seeming difficult to deal with in anticipation; intimidating"
  },
  {
    "headword": "acreage",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an extent or total area of land measured in acres"
  },
  {
    "headword": "affectation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "behavior or speech that is pretentious and artificial"
  },
  {
    "headword": "imposition",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an unfair or unwelcome demand, burden, or regulation"
  },
  {
    "headword": "circuit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "series of games/matches"
  },
  {
    "headword": "stipulate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to demand or specify a requirement as part of a formal bargain"
  },
  {
    "headword": "stipulation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a condition, demand, or requirement specified in an agreement"
  },
  {
    "headword": "allot",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to apportion or distribute as a designated share or task"
  },
  {
    "headword": "allotment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an assigned portion, quota, or dedicated piece of land"
  },
  {
    "headword": "anticlimactically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner that falls disappointingly short of expectations"
  },
  {
    "headword": "forfeiture",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the loss or giving up of something as a penalty for wrongdoing"
  },
  {
    "headword": "blitz",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a swift, intensive military or marketing campaign"
  },
  {
    "headword": "blitz",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a swift, intensive military or marketing campaign"
  },
  {
    "headword": "primeval",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "resembling the earliest ages in the history of the world"
  },
  {
    "headword": "tenacity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality or fact of being able to grip firmly; persistence"
  },
  {
    "headword": "tenacious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "tending to keep a firm hold of something; clinging; persistent"
  },
  {
    "headword": "tenaciously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with firm determination, resolute grip, and stubborn perseverance"
  },
  {
    "headword": "exact",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to demand and obtain forcefully, or strictly accurate"
  },
  {
    "headword": "genomic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the structure, mapping, and sequencing of genomes"
  },
  {
    "headword": "genomically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with regard to genetics, DNA sequencing, or the genome"
  },
  {
    "headword": "capacious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having a lot of space inside; roomy and voluminous"
  },
  {
    "headword": "utilitarian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "designed strictly for pragmatic utility rather than ornamentation"
  },
  {
    "headword": "utilization/utilisation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the effective harness or deployment of assets for a purpose"
  },
  {
    "headword": "unequivocal",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "unambiguous, unmistakable, and leaving zero room for doubt"
  },
  {
    "headword": "unequivocally",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an explicit, definitive, and categorical manner"
  },
  {
    "headword": "spontaneity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the condition of being spontaneous, impulsive, and unforced"
  },
  {
    "headword": "provocation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "action or speech that makes someone annoyed or angry"
  },
  {
    "headword": "portraiture",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the graphic art or practice of creating portrait depictions"
  },
  {
    "headword": "tedium",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being tedious, monotonous, and wearisome; boredom"
  },
  {
    "headword": "succeed",
    "pos": "verb",
    "cefr": "C2",
    "definition": "come after somebody/something"
  },
  {
    "headword": "circumnavigate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to sail or travel completely around the world or an obstacle"
  },
  {
    "headword": "circumnavigation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the act of sailing or travelling completely around an entity"
  },
  {
    "headword": "liaise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to establish cooperation and act as a link between groups"
  },
  {
    "headword": "contractual",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "agreed in a binding contract or legally enforceable pact"
  },
  {
    "headword": "contractually",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "by virtue of, or according to, a legally binding contract"
  },
  {
    "headword": "repute",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the opinion generally held of someone or something; status"
  },
  {
    "headword": "abject",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "experienced to the maximum degree, wretched, or utterly hopeless"
  },
  {
    "headword": "sheaf",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a bundle of grain stalks tied together, or ream of papers"
  },
  {
    "headword": "articulation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the clear and distinct expression of an idea in speech"
  },
  {
    "headword": "articulate",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "able to express ideas clearly, coherently, and fluently"
  },
  {
    "headword": "spurious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not being what it purports to be; false or fake"
  },
  {
    "headword": "spuriously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a deceitful, illegitimate, or falsely fabricated manner"
  },
  {
    "headword": "posture",
    "pos": "verb",
    "cefr": "C2",
    "definition": "the position in which someone holds their body; or stance"
  },
  {
    "headword": "calorific",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to heat or generating high dietary calorie value"
  },
  {
    "headword": "fabulate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to invent fantastical stories, legends, or moral fables"
  },
  {
    "headword": "fabulation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the act of inventing fantastical narratives, fables, or myths"
  },
  {
    "headword": "octogenarian",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who is between 80 and 89 years old"
  },
  {
    "headword": "voracity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "insatiable greed, ravenous hunger, or overwhelming desire"
  },
  {
    "headword": "brandish",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to wave or flourish a weapon or tool as a display or threat"
  },
  {
    "headword": "repose",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a state of rest, sleep, or tranquil composure; stillness"
  },
  {
    "headword": "repose",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a state of rest, sleep, or tranquil composure; stillness"
  },
  {
    "headword": "encumber",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to restrict or burden someone or something with impediment"
  },
  {
    "headword": "encumbrance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an impediment, heavy burden, or legal liability upon property"
  },
  {
    "headword": "unencumbered",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "liberated from burdensome liabilities, debts, or obstacles"
  },
  {
    "headword": "buffoonery",
    "pos": "noun",
    "cefr": "C2",
    "definition": "behavior that is ridiculous, clownish, but amusing"
  },
  {
    "headword": "gauche",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lacking social ease, grace, or tact; awkward and clumsy"
  },
  {
    "headword": "domesticity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "home or family life and its typical comforts and routines"
  },
  {
    "headword": "accrue",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to accumulate or receive benefits over time"
  },
  {
    "headword": "proliferation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "rapid increase in numbers or amount of something"
  },
  {
    "headword": "blandishment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "flattering or pleasing statements used to gently coax"
  },
  {
    "headword": "pluck",
    "pos": "noun",
    "cefr": "C2",
    "definition": "courageous readiness to fight or persevere against odds; pull"
  },
  {
    "headword": "anthropological",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the study of human societies and cultures"
  },
  {
    "headword": "anthropologically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "from the perspective of anthropology or human cultural study"
  },
  {
    "headword": "carbonize/carbonise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to convert an organic substance into carbon or charcoal"
  },
  {
    "headword": "monastic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to monks, nuns, or monasteries; secluded and austere"
  },
  {
    "headword": "graft",
    "pos": "noun",
    "cefr": "C2",
    "definition": "e.g. bribery"
  },
  {
    "headword": "midwifery",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the profession or practice of assisting women in childbirth"
  },
  {
    "headword": "adornment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a decorative element, ornament, or embellishment"
  },
  {
    "headword": "adorn",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make more attractive or decorative; embellish"
  },
  {
    "headword": "idle",
    "pos": "verb",
    "cefr": "C2",
    "definition": "avoiding work; lazy, inactive, or without purpose"
  },
  {
    "headword": "conjecture",
    "pos": "verb",
    "cefr": "C2",
    "definition": "an opinion or conclusion formed on the basis of incomplete data"
  },
  {
    "headword": "conjecture",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an opinion or conclusion formed on the basis of incomplete data"
  },
  {
    "headword": "malleable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "able to be hammered or pressed permanently out of shape"
  },
  {
    "headword": "malleability",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the ability to be shaped, hammered, or adaptably molded"
  },
  {
    "headword": "ore",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a naturally occurring mineral containing valuable metals"
  },
  {
    "headword": "gale",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a very strong wind, or an outburst of emotional sound"
  },
  {
    "headword": "promenade",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a paved public walkway, or leisurely walk taken for pleasure"
  },
  {
    "headword": "testimonial",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a formal statement testifying to someone's character or qualities"
  },
  {
    "headword": "distill",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to extract the essential meaning or purify by vaporizing"
  },
  {
    "headword": "distillation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the purification of liquid by vapor, or extraction of essence"
  },
  {
    "headword": "informant",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who gives information to another, often police"
  },
  {
    "headword": "vis-a-vis",
    "pos": "preposition",
    "cefr": "C2",
    "definition": "in direct relation to, as compared with, or opposite to"
  },
  {
    "headword": "overlay",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cover the surface of with a decorative or functional layer"
  },
  {
    "headword": "nostalgia",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sentimental longing or wistful affection for the past"
  },
  {
    "headword": "nostalgic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "feeling, evoking, or characterized by longing for the past"
  },
  {
    "headword": "nostalgically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with affectionate, sentimental longing for past memories"
  },
  {
    "headword": "grievance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a real or perceived cause for complaint, protest, or resentment"
  },
  {
    "headword": "deprivation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the damaging lack of basic necessities, comfort, or assets"
  },
  {
    "headword": "residue",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a small amount of something that remains after main part gone"
  },
  {
    "headword": "residual",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "remaining after the greater part or quantity has gone"
  },
  {
    "headword": "physiological",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the branch of biology dealing with normal functions"
  },
  {
    "headword": "physiologically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with regard to biological functions and organism systems"
  },
  {
    "headword": "familiarize/familiarise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to give someone knowledge or understanding of something"
  },
  {
    "headword": "methodology",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a system of methods used in a particular area of study"
  },
  {
    "headword": "methodological",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the system of methods used in a field of study"
  },
  {
    "headword": "methodologically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner conforming to systematic research methodology"
  },
  {
    "headword": "proportional",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "corresponding in size, degree, or intensity; proportionate"
  },
  {
    "headword": "proportionally",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a way that corresponds in degree, size, or ratio"
  },
  {
    "headword": "habitation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of living in a place, or a residential settlement"
  },
  {
    "headword": "inartistic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lacking artistic taste, visual refinement, or elegance"
  },
  {
    "headword": "ornate",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "made in an intricate shape or decorated with complex patterns"
  },
  {
    "headword": "modernism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a movement in the arts breaking with classical traditions"
  },
  {
    "headword": "presuppose",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to require as a precondition in order to be true"
  },
  {
    "headword": "presupposition",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a thing tacitly assumed beforehand at the start of argument"
  },
  {
    "headword": "centralized/centralised",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "concentrated under single control or a single authority"
  },
  {
    "headword": "envisage",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to contemplate or conceive of as a future possibility"
  },
  {
    "headword": "contextual",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "depending on or relating to surrounding circumstances"
  },
  {
    "headword": "contextually",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner determined by surrounding circumstances or text"
  },
  {
    "headword": "transmitter",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a set of equipment used to generate and transmit radio signals"
  },
  {
    "headword": "regulatory",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "serving or intended to regulate an industry or procedure"
  },
  {
    "headword": "archival",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "pertaining to or contained in historical documents and records"
  },
  {
    "headword": "diffuse",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "spread out over a large area; or verbose and unfocused"
  },
  {
    "headword": "diffuse",
    "pos": "verb",
    "cefr": "C2",
    "definition": "spread out over a large area; or verbose and unfocused"
  },
  {
    "headword": "egalitarian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "believing in or based on the principle that all people are equal"
  },
  {
    "headword": "egalitarian",
    "pos": "noun",
    "cefr": "C2",
    "definition": "believing in or based on the principle that all people are equal"
  },
  {
    "headword": "hindsight",
    "pos": "noun",
    "cefr": "C2",
    "definition": "understanding of a situation only after it has occurred"
  },
  {
    "headword": "materialize/materialise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to become actual fact, happen, or appear in bodily form"
  },
  {
    "headword": "materialization/materialisation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the process of becoming actual fact or visible form"
  },
  {
    "headword": "disperse",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to distribute, scatter, or cause to vanish over a wide area"
  },
  {
    "headword": "dispersal",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of distributing or spreading things over a wide area"
  },
  {
    "headword": "adverse",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "preventing success or development; harmful and unfavorable"
  },
  {
    "headword": "adversely",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a way that prevents success or causes harm; unfavorably"
  },
  {
    "headword": "stabilize/stabilise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make or become unlikely to change, fail, or decline"
  },
  {
    "headword": "pervasive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "spreading widely throughout an area or group of people"
  },
  {
    "headword": "pervasiveness",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being widely diffused, pervasive, or prevalent"
  },
  {
    "headword": "secure",
    "pos": "verb",
    "cefr": "C2",
    "definition": "fixed or fastened so as not to give way, or to obtain"
  },
  {
    "headword": "autonomous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "acting independently or having the freedom for self-governance"
  },
  {
    "headword": "autonomously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with independent authority and self-directed agency"
  },
  {
    "headword": "outmoded",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "old-fashioned, obsolete, and no longer acceptable"
  },
  {
    "headword": "phase",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a distinct period or stage in a process of change"
  },
  {
    "headword": "plum",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "an oval fleshy fruit, or a prize and highly desirable asset"
  },
  {
    "headword": "notorious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "famous or well known, typically for some bad quality"
  },
  {
    "headword": "notoriously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a way that is famously or infamously well known"
  },
  {
    "headword": "notoriety",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being famous or well known for some bad quality"
  },
  {
    "headword": "menial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not requiring much skill and lacking prestige; servile work"
  },
  {
    "headword": "insular",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "ignorant of or uninterested in cultures outside one's own"
  },
  {
    "headword": "antidote",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a remedy to counteract a poison, defect, or unpleasant feeling"
  },
  {
    "headword": "posture",
    "pos": "verb",
    "cefr": "C2",
    "definition": "the position in which someone holds their body; or stance"
  },
  {
    "headword": "postural",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the posture or bearing of the human body"
  },
  {
    "headword": "posturing",
    "pos": "noun",
    "cefr": "C2",
    "definition": "behavior that is deceptive, artificial, and calculated for impression"
  },
  {
    "headword": "revelatory",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "revealing something previously secret or unexpected"
  },
  {
    "headword": "prostrate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "lying stretched out on the ground face downwards; overwhelmed"
  },
  {
    "headword": "prostrate",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lying stretched out on the ground face downwards; overwhelmed"
  },
  {
    "headword": "haphazard",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lacking any obvious principle of organization; random"
  },
  {
    "headword": "haphazardly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a random, disorganized, or chaotic and careless manner"
  },
  {
    "headword": "deficient",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not having enough of a specified quality or ingredient"
  },
  {
    "headword": "deficiently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an incomplete, insufficient, or inadequately equipped manner"
  },
  {
    "headword": "deficit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the amount by which an expenditure exceeds revenue acquired"
  },
  {
    "headword": "delicatessen",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a store selling fine, exotic, or imported prepared foods"
  },
  {
    "headword": "muscle-bound",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having overly bulky muscles that impair bodily flexibility"
  },
  {
    "headword": "dive",
    "pos": "noun",
    "cefr": "C2",
    "definition": "run down bar/restaurant"
  },
  {
    "headword": "maneuver/manoeuvre",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a movement or series of moves requiring skill and care"
  },
  {
    "headword": "maneuver/manoeuvre",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a movement or series of moves requiring skill and care"
  },
  {
    "headword": "posit",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to put forward as fact or as a basis for argument"
  },
  {
    "headword": "cocoon",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a protective casing, or to envelop warmly and shield"
  },
  {
    "headword": "chrysalis",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a transitional quiescent pupa state before emerging transformed"
  },
  {
    "headword": "ignominious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "deserving or causing public disgrace, humiliation, or shame"
  },
  {
    "headword": "ignominiously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a humiliating, disgraceful, or dishonorable manner"
  },
  {
    "headword": "euphoria",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a state of intense happiness, confidence, and self-satisfaction"
  },
  {
    "headword": "euphoric",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "characterized by or feeling intense, rapturous excitement"
  },
  {
    "headword": "euphorically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with immense, soaring happiness and energetic delight"
  },
  {
    "headword": "relegate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to consign or dismiss to an inferior rank or position"
  },
  {
    "headword": "succumb",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to fail to resist pressure, temptation, or an overwhelming negative force"
  },
  {
    "headword": "treacherous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "guilty of or involving betrayal or deception; perilous hazard"
  },
  {
    "headword": "treacherously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a deceptive, disloyal, or dangerously hazardous manner"
  },
  {
    "headword": "treachery",
    "pos": "noun",
    "cefr": "C2",
    "definition": "betrayal of trust; deceptive action or treasonous disloyalty"
  },
  {
    "headword": "maggot",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a soft-bodied legless larva of a fly found in decaying matter"
  },
  {
    "headword": "palate",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the roof of the mouth, or a person's appreciation of taste"
  },
  {
    "headword": "palatable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "pleasant to taste, or acceptable and satisfactory to mind"
  },
  {
    "headword": "hermit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person living in solitude as a religious or ascetic discipline"
  },
  {
    "headword": "hermetic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "airtight, completely sealed, or insulated against outside influence"
  },
  {
    "headword": "irrelevancy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of having no bearing on the subject at hand"
  },
  {
    "headword": "mariner",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sailor or seafarer navigating oceanic waters"
  },
  {
    "headword": "rift",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a crack, split, break in friendly relations, or fissure"
  },
  {
    "headword": "mere",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "that is solely or no more or better than what is specified"
  },
  {
    "headword": "helm",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a position of leadership and control, or tiller of a ship"
  },
  {
    "headword": "autopilot",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a device or state of operating without conscious attention"
  },
  {
    "headword": "eminence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "fame or recognized superiority within a particular sphere"
  },
  {
    "headword": "eminent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "famous and respected within a particular profession or field"
  },
  {
    "headword": "preeminent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "surpassing all others; very distinguished in some sphere"
  },
  {
    "headword": "mold/mould",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to shape into a particular form, or fungal growth"
  },
  {
    "headword": "unsuspected",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not previously imagined, anticipated, or regarded with suspicion"
  },
  {
    "headword": "abolish",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to formally put an end to a system, practice, or institution"
  },
  {
    "headword": "paralyze/paralyse",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cause a person or part of the body to become immobile"
  },
  {
    "headword": "paralysis",
    "pos": "noun",
    "cefr": "C2",
    "definition": "loss of the ability to move in part or most of the body"
  },
  {
    "headword": "paralyzingly/paralysingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "to an extent that completely immobilizes or renders powerless"
  },
  {
    "headword": "glory in",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to take immense, joyful pride and profound satisfaction in"
  },
  {
    "headword": "decentralize/decentralise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to distribute administrative powers away from a central hub"
  },
  {
    "headword": "preoccupation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state or condition of being engrossed with something"
  },
  {
    "headword": "preoccupy",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to dominate or engross the mind of someone to exclusion"
  },
  {
    "headword": "prolong",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to extend the duration or spatial length of something"
  },
  {
    "headword": "audit",
    "pos": "verb",
    "cefr": "C2",
    "definition": "an official inspection of an individual's or firm's accounts"
  },
  {
    "headword": "audit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an official inspection of an individual's or firm's accounts"
  },
  {
    "headword": "drudgery",
    "pos": "noun",
    "cefr": "C2",
    "definition": "hard, menial, tedious, or monotonous exhausting work"
  },
  {
    "headword": "pressurize",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to produce artificial atmospheric pressure, or coerce someone"
  },
  {
    "headword": "pressurization",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the maintenance of artificial atmospheric pressure in a vessel"
  },
  {
    "headword": "intermediary",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who acts as a mediator or liaison between parties"
  },
  {
    "headword": "hotelier",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who owns or manages a residential hotel"
  },
  {
    "headword": "denote",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to be a sign of, indicate, or designate specifically"
  },
  {
    "headword": "denotation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the primary literal meaning of a word, opposed to connotation"
  },
  {
    "headword": "profitability",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the degree to which a business or activity yields profit"
  },
  {
    "headword": "jargon",
    "pos": "noun",
    "cefr": "C2",
    "definition": "special words or technical expressions used by a profession"
  },
  {
    "headword": "declination",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the downward angular deviation or celestial tilt"
  },
  {
    "headword": "vocational",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "directed toward training for a specific occupation or trade"
  },
  {
    "headword": "spatial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to, occupying, or having the character of space"
  },
  {
    "headword": "spatially",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with regard to physical space, dimension, or positioning"
  },
  {
    "headword": "punctual",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "happening or doing something at the agreed or proper time"
  },
  {
    "headword": "punctuality",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the characteristic of being on time and never tardy"
  },
  {
    "headword": "integration",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action or process of combining into an integral whole"
  },
  {
    "headword": "curriculum",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the subjects comprising an entire educational course of study"
  },
  {
    "headword": "extracurricular",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "pursued in addition to the normal course of study"
  },
  {
    "headword": "extracurricular",
    "pos": "noun",
    "cefr": "C2",
    "definition": "pursued in addition to the normal course of study"
  },
  {
    "headword": "encompass",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to surround, enclose, or include comprehensively within scope"
  },
  {
    "headword": "all-encompassing",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "including or covering every single element or aspect"
  },
  {
    "headword": "accountability",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the obligation to accept responsibility and account for actions"
  },
  {
    "headword": "frolic",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to play and move about cheerfully, playfully, or exuberantly"
  },
  {
    "headword": "minefield",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an area strewn with explosive mines, or hazardous situation"
  },
  {
    "headword": "side-step",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to avoid having to deal with an unpleasant or complex issue"
  },
  {
    "headword": "abundant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "existing or available in large, generous quantities"
  },
  {
    "headword": "abundantly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in large quantities; extremely or unequivocally"
  },
  {
    "headword": "abundance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a very large quantity or plentiful supply of something"
  },
  {
    "headword": "anarchic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "with no controlling rules or principles; lawless"
  },
  {
    "headword": "crystallize/crystallise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to solidify into crystalline structure, or make lucidly clear"
  },
  {
    "headword": "crystallization/crystallisation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the formation of mineral crystals, or emergence of clarity"
  },
  {
    "headword": "prescriptive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "enforcing rules, directives, or giving definitive instructions"
  },
  {
    "headword": "slab",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a large, thick, flat piece of stone, concrete, or wood"
  },
  {
    "headword": "retrospect",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a survey or review of a past course of events or period"
  },
  {
    "headword": "retrospective",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "looking back on or dealing with past events; exhibition"
  },
  {
    "headword": "retrospection",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of looking back on or reviewing the past"
  },
  {
    "headword": "wordage",
    "pos": "noun",
    "cefr": "C2",
    "definition": "verbal phrasing, lexical composition, or total word count"
  },
  {
    "headword": "brevity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "concise and exact use of words in writing or speech"
  },
  {
    "headword": "uncanny",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "mysteriously strange, eerie, or beyond regular comprehension"
  },
  {
    "headword": "tactic",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an action or strategy carefully planned to achieve a specific end"
  },
  {
    "headword": "tactical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "showing adroit planning; aiming at an end beyond immediate gain"
  },
  {
    "headword": "tactically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with tactical planning, foresight, and strategic calculation"
  },
  {
    "headword": "tactile",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "connected with the sense of touch; tangible and perceptible"
  },
  {
    "headword": "gambit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an act, remark, or maneuver calculated to gain an advantage"
  },
  {
    "headword": "babble",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to talk rapidly and continuously in a foolish, excited way"
  },
  {
    "headword": "bauble",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a small, showy trinket or decoration of little real value"
  },
  {
    "headword": "correlate",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to have a mutual relationship or connection of dependence"
  },
  {
    "headword": "correlation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a mutual, reciprocal relationship or interdependence"
  },
  {
    "headword": "correlate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to have a mutual relationship or connection of dependence"
  },
  {
    "headword": "combustion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the process of burning something through rapid oxidation"
  },
  {
    "headword": "painstaking",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "done with or employing great care, rigor, and thoroughness"
  },
  {
    "headword": "painstakingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with extreme care, meticulous attention, and diligence"
  },
  {
    "headword": "contraption",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a machine or device that appears strange or needlessly complex"
  },
  {
    "headword": "mesh",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to entangle, interlock smoothly, or harmonize effectively"
  },
  {
    "headword": "enabler",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person or thing that makes something possible, often negatively"
  },
  {
    "headword": "fluctuate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to rise and fall irregularly in number, level, or value"
  },
  {
    "headword": "fluctuation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an irregular rising and falling variation in number or value"
  },
  {
    "headword": "lyricist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who writes the words to songs or theatrical tunes"
  },
  {
    "headword": "lyrical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressing emotions in an imaginative, poetic, melodic way"
  },
  {
    "headword": "lyrically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an emotional, melodic, and poetically evocative manner"
  },
  {
    "headword": "bona fide",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "neither counterfeit nor fraudulent; authentic and in good faith"
  },
  {
    "headword": "moribund",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "at the point of death; in terminal decline or stagnation"
  },
  {
    "headword": "perch",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to settle or balance on an elevated spot; or a fish"
  },
  {
    "headword": "perch",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a high seat or position"
  },
  {
    "headword": "perch",
    "pos": "noun",
    "cefr": "C2",
    "definition": "kind of fish"
  },
  {
    "headword": "solicit",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to ask for or try to obtain something from someone earnestly"
  },
  {
    "headword": "vocalist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a performing singer who renders musical melodies vocally"
  },
  {
    "headword": "philanthropy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the desire to promote welfare through generous donations"
  },
  {
    "headword": "philanthropist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who seeks to promote welfare through donations"
  },
  {
    "headword": "philanthropic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "seeking to promote the welfare of others through donations"
  },
  {
    "headword": "philanthropically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "out of charitable benevolence and selfless generosity"
  },
  {
    "headword": "precocious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having developed abilities or propensities at an earlier age"
  },
  {
    "headword": "precociously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner displaying premature intellectual or artistic maturity"
  },
  {
    "headword": "wordsmith",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a proficient, dexterous craftsman of verbal or written expression"
  },
  {
    "headword": "connote",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to imply or suggest an associated secondary meaning"
  },
  {
    "headword": "connotation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an implied emotional nuance in addition to literal meaning"
  },
  {
    "headword": "herald",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to signal, proclaim, or inaugurate the arrival of something"
  },
  {
    "headword": "herald",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to signal, proclaim, or inaugurate the arrival of something"
  },
  {
    "headword": "philistine",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who is hostile or indifferent to culture and arts"
  },
  {
    "headword": "innuendo",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an allusive or oblique remark, typically suggestive or disparaging"
  },
  {
    "headword": "induce",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to succeed in persuading, leading, or bringing about"
  },
  {
    "headword": "inducement",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a thing that persuades or influences someone to act"
  },
  {
    "headword": "anthology",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a published collection of poems, essays, or literary pieces"
  },
  {
    "headword": "lament",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to express passionate grief, sorrow, or profound regret"
  },
  {
    "headword": "lamentation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the passionate expression of grief, mourning, or sorrow"
  },
  {
    "headword": "conduit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a channel for conveying water, fluid, or information"
  },
  {
    "headword": "chronology",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the arrangement of events or dates in the order of occurrence"
  },
  {
    "headword": "chronological",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "arranged in the order of occurrence in time"
  },
  {
    "headword": "chronologically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "according to the temporal order of events as they unfolded"
  },
  {
    "headword": "equilibrium",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a state in which opposing forces or influences are balanced"
  },
  {
    "headword": "rebound",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to bounce back through collision, or recover from adversity"
  },
  {
    "headword": "rebound",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to bounce back through collision, or recover from adversity"
  },
  {
    "headword": "proposition",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a statement or assertion that expresses a judgment or plan"
  },
  {
    "headword": "flagging",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "becoming tired, declining in vigor, or losing momentum"
  },
  {
    "headword": "electrode",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a conductor through which electricity enters or leaves an object"
  },
  {
    "headword": "caffeinate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to stimulate or supply with caffeine"
  },
  {
    "headword": "cosmic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the universe or cosmos, or immeasurably vast"
  },
  {
    "headword": "interlude",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an intervening period of time, or pause between events"
  },
  {
    "headword": "haven",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a place of refuge, sanctuary, safety, or tranquil retreat"
  },
  {
    "headword": "beneficiary",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person or institution that derives advantage from something"
  },
  {
    "headword": "recuperate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to recover from illness or exertion; regain lost strength"
  },
  {
    "headword": "recuperation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "recovery from illness, trauma, exhaustion, or setback"
  },
  {
    "headword": "recuperative",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having the effect of restoring health, vigor, or strength"
  },
  {
    "headword": "cultish",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "resembling, or characteristic of, a fringe dogmatic sect"
  },
  {
    "headword": "seismic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to earthquakes or other earth vibrations; momentous"
  },
  {
    "headword": "irrevocably",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a definitive way that can never be reversed or undone"
  },
  {
    "headword": "irrevocable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not able to be changed, reversed, or recalled; final"
  },
  {
    "headword": "slither",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to move smoothly over a surface with a twisting or sliding motion"
  },
  {
    "headword": "unnerve",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to deprive of poise, confidence, fortitude, or resolve"
  },
  {
    "headword": "unnerving",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "disconcerting, unnerving, or eroding inner composure"
  },
  {
    "headword": "unnervingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a disconcertingly eerie or disquieting manner"
  },
  {
    "headword": "protrude",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to extend beyond or above a surface; stick out"
  },
  {
    "headword": "protrusion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "something that projects out from a surface or boundary"
  },
  {
    "headword": "qualitative",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to, measuring, or measured by the quality of assets"
  },
  {
    "headword": "procedural",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to an established or official way of doing something"
  },
  {
    "headword": "procedural",
    "pos": "noun",
    "cefr": "C2",
    "definition": "relating to an established or official way of doing something"
  },
  {
    "headword": "demystify",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make a difficult or esoteric subject intelligible to all"
  },
  {
    "headword": "demystification",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the process of making an obscure subject clear and lucid"
  },
  {
    "headword": "proprietary",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to an owner or ownership; protected by patent"
  },
  {
    "headword": "proprietorial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "behaving as if one owns something or someone; possessive"
  },
  {
    "headword": "tantamount",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "equivalent in seriousness to; virtually the same as"
  },
  {
    "headword": "floodgates",
    "pos": "noun",
    "cefr": "C2",
    "definition": "gates used to control water flow, or barriers against torrents"
  },
  {
    "headword": "imperceptible",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "so slight, gradual, or subtle as not to be perceived"
  },
  {
    "headword": "imperceptibly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner so subtle that it escapes conscious detection"
  },
  {
    "headword": "hapless",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "unfortunate, unlucky, and plagued by persistent misfortune"
  },
  {
    "headword": "catastrophic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "involving or causing sudden, disastrous, and irreversible damage"
  },
  {
    "headword": "catastrophically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with disastrous, ruinous, and fatal consequences"
  },
  {
    "headword": "commission",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an official instruction, command, or duty given to a person"
  },
  {
    "headword": "commission",
    "pos": "verb",
    "cefr": "C2",
    "definition": "an official instruction, command, or duty given to a person"
  },
  {
    "headword": "wayward",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "erratic, unruly, willful, and resistant to discipline"
  },
  {
    "headword": "blurb",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a short promotional description on a book jacket or media"
  },
  {
    "headword": "provincial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "concerning a province; or narrow-minded and unsophisticated"
  },
  {
    "headword": "indolent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "wanting to avoid activity or exertion; sluggishly lazy"
  },
  {
    "headword": "indolently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a relaxed, sluggish, or habitually lazy manner"
  },
  {
    "headword": "indolence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "avoidance of activity or exertion; habitual laziness"
  },
  {
    "headword": "taste-maker",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who influences what is or will become fashionable"
  },
  {
    "headword": "deviant",
    "pos": "noun",
    "cefr": "C2",
    "definition": "departing significantly from accepted societal norms"
  },
  {
    "headword": "deviant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "departing significantly from accepted societal norms"
  },
  {
    "headword": "deviantly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner that diverges sharply from normative standards"
  },
  {
    "headword": "engender",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cause or give rise to a feeling, situation, or condition"
  },
  {
    "headword": "emolument",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a salary, fee, or financial profit derived from employment"
  },
  {
    "headword": "munificence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality or action of being lavishly generous in giving"
  },
  {
    "headword": "posterity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "all future generations of people collectively considered"
  },
  {
    "headword": "venomous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "secreting lethal poison, or deeply spiteful and toxic"
  },
  {
    "headword": "venomously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with deep spite, acidic hostility, or lethal toxicity"
  },
  {
    "headword": "choreography",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the sequence of steps and movements in dance or design"
  },
  {
    "headword": "choreographical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the art of arranging dances and ballets"
  },
  {
    "headword": "archetype",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a very typical example of a certain thing; original model"
  },
  {
    "headword": "archetypal",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "very typical of a certain kind of person, role, or concept"
  },
  {
    "headword": "dissension",
    "pos": "noun",
    "cefr": "C2",
    "definition": "disagreement that leads to discord and factional conflict"
  },
  {
    "headword": "exalted",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "at a high or powerful level; noble, elevated, or joyous"
  },
  {
    "headword": "exaltedly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an elevated, noble, majestic, or ecstatic manner"
  },
  {
    "headword": "adept",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "highly skilled, proficient, or expert at something"
  },
  {
    "headword": "adept",
    "pos": "noun",
    "cefr": "C2",
    "definition": "highly skilled, proficient, or expert at something"
  },
  {
    "headword": "inert",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lacking the ability or strength to move; chemical unreactive"
  },
  {
    "headword": "hitherto",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "until now or until the particular point in time being discussed"
  },
  {
    "headword": "angst",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a persistent feeling of deep anxiety, dread, or insecurity"
  },
  {
    "headword": "angsty",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "feeling or expressing persistent anxiety, gloom, or dread"
  },
  {
    "headword": "drabness",
    "pos": "noun",
    "cefr": "C2",
    "definition": "dullness, cheerless lack of color, or monotonous gloom"
  },
  {
    "headword": "melodious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having a pleasant tune; sweet-sounding and tuneful"
  },
  {
    "headword": "melodiously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a sweet-sounding, tuneful, and musical manner"
  },
  {
    "headword": "magpie",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a bird with long tail, or one who compulsively collects"
  },
  {
    "headword": "lark",
    "pos": "noun",
    "cefr": "C2",
    "definition": "type of bird"
  },
  {
    "headword": "lark",
    "pos": "noun",
    "cefr": "C2",
    "definition": "thing you do for fun"
  },
  {
    "headword": "melancholy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a deep, pensive, and long-lasting sadness without cause"
  },
  {
    "headword": "melancholy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "a deep, pensive, and long-lasting sadness without cause"
  },
  {
    "headword": "meteorology",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the branch of science concerned with atmospheric weather"
  },
  {
    "headword": "meteorological",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the science of weather patterns and atmosphere"
  },
  {
    "headword": "brink",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the extreme edge of land, or point immediately before a crisis"
  },
  {
    "headword": "unsurpassed",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "superior to all alternatives; unmatched and peerless"
  },
  {
    "headword": "loiter",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to stand or wait around idly without apparent purpose"
  },
  {
    "headword": "topple",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to overbalance or become unsteady and fall; overthrow leadership"
  },
  {
    "headword": "intrinsic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "belonging naturally; essential, innate, and foundational"
  },
  {
    "headword": "intrinsically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an essential, innate, and natural manner; fundamentally"
  },
  {
    "headword": "merit",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality of being particularly good or worthy of praise"
  },
  {
    "headword": "merit",
    "pos": "verb",
    "cefr": "C2",
    "definition": "the quality of being particularly good or worthy of praise"
  },
  {
    "headword": "promotable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "capable or worthy of being promoted to higher rank"
  },
  {
    "headword": "clinch",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to settle, confirm, or conclude decisively a deal or victory"
  },
  {
    "headword": "anonymity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the condition of being anonymous, unnamed, or unidentified"
  },
  {
    "headword": "splinter",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a small, thin, sharp piece of wood or glass broken off"
  },
  {
    "headword": "reproach",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to address someone in such a way as to express disapproval"
  },
  {
    "headword": "disseminate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to spread or disperse information, tenets, or ideas widely"
  },
  {
    "headword": "dissemination",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the act of spreading news, doctrine, or data broadly"
  },
  {
    "headword": "dissemble",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to conceal one's true motives, beliefs, or feelings"
  },
  {
    "headword": "mangle",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to severely mutilate, disfigure, or damage by tearing"
  },
  {
    "headword": "bereft",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "deprived of or lacking something valuable or essential"
  },
  {
    "headword": "bereftly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a sorrowful, desolate, and utterly deprived manner"
  },
  {
    "headword": "soliloquy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an act of speaking one's thoughts aloud when by oneself in drama"
  },
  {
    "headword": "solipsism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the philosophical theory that the self is the only known reality"
  },
  {
    "headword": "soliloquize",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to talk to oneself or utter a monologue in a dramatic play"
  },
  {
    "headword": "mutinous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "refusing to obey the orders of a person in authority"
  },
  {
    "headword": "mutinously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an open, rebellious, and defiantly insubordinate manner"
  },
  {
    "headword": "prissy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "fussily and prudishly respectable; overly prim"
  },
  {
    "headword": "reptilian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to reptiles, or coldly cruel and predatory"
  },
  {
    "headword": "diminish",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make or become less, smaller, or reduced in stature"
  },
  {
    "headword": "undiminishing",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "maintaining steadfast intensity without decline or waning"
  },
  {
    "headword": "contagion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the communication of disease, emotion, or doctrine by contact"
  },
  {
    "headword": "homestead",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a farmhouse and adjoining land, or to settle as a homestead"
  },
  {
    "headword": "computerize/computerise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to convert a system to operation by electronic computer"
  },
  {
    "headword": "incumbent",
    "pos": "noun",
    "cefr": "C2",
    "definition": "necessary as a duty, or currently holding an official post"
  },
  {
    "headword": "incumbent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "necessary as a duty, or currently holding an official post"
  },
  {
    "headword": "recumbent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lying down in a comfortable or indolent position; horizontal"
  },
  {
    "headword": "nonchalant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "feeling or appearing casually calm and unenthusiastic"
  },
  {
    "headword": "nonchalantly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an unconcerned, indifferent, or casually calm manner"
  },
  {
    "headword": "mesmeric",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "causing a person to be completely fascinated or spellbound"
  },
  {
    "headword": "stultify",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cause to lose enthusiasm and initiative; render futile"
  },
  {
    "headword": "stultifyingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "to a degree that deadens initiative, enthusiasm, or energy"
  },
  {
    "headword": "wallow",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to roll indolently in mud, or indulge excessively in distress"
  },
  {
    "headword": "ponderous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "slow and clumsy because of great weight; dull and solemn"
  },
  {
    "headword": "ponderously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a heavy, laborious, ungracefully clumsy manner"
  },
  {
    "headword": "lassitude",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a state of physical or mental weariness; lack of energy"
  },
  {
    "headword": "vicinity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the surrounding adjacent area, neighborhood, or proximity"
  },
  {
    "headword": "ebb",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to recede, flow back, or gradually decline and diminish"
  },
  {
    "headword": "wax",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to increase progressively in size, intensity, or fullness"
  },
  {
    "headword": "wane",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to diminish gradually in power, luminescence, or prestige"
  },
  {
    "headword": "antediluvian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "ridiculously old-fashioned, archaic, or primitive"
  },
  {
    "headword": "ostensible",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "stated or appearing to be true, but not necessarily so"
  },
  {
    "headword": "ostensibly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "apparently or purportedly, but perhaps not in actual fact"
  },
  {
    "headword": "interlocking",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "connecting together so that the parts cannot move apart"
  },
  {
    "headword": "plane",
    "pos": "noun",
    "cefr": "C2",
    "definition": "flat surface"
  },
  {
    "headword": "undemonstrative",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "restrained in exhibiting emotion or affectionate feelings"
  },
  {
    "headword": "undemonstratively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a reserved, emotionally subdued, and discreet manner"
  },
  {
    "headword": "menace",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person or thing that is likely to cause harm; threat"
  },
  {
    "headword": "menacing",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "suggesting the presence of danger; threatening and ominous"
  },
  {
    "headword": "menacingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a sinister, ominous, or threateningly hostile manner"
  },
  {
    "headword": "calamity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an event causing great and often sudden damage, distress, or ruin"
  },
  {
    "headword": "calamitous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "causing catastrophic disaster, severe misfortune, or widespread ruin"
  },
  {
    "headword": "calamitously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a disastrous, catastrophic, or ruinsome manner"
  },
  {
    "headword": "nigh",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "near in time or place; almost or approaching"
  },
  {
    "headword": "austere",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "severe or strict in manner, attitude, or appearance; frugal"
  },
  {
    "headword": "austerely",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a strict, severely simple, or unadorned manner"
  },
  {
    "headword": "austerity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "sternness or severity of manner; strict economic reduction"
  },
  {
    "headword": "idiosyncrasy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a distinctive, peculiar behavioral trait or characteristic"
  },
  {
    "headword": "idiosyncratic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "peculiar, unique, and characteristic of an individual"
  },
  {
    "headword": "idiomatic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "using expressions natural to a native language speaker"
  },
  {
    "headword": "idiomatically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a natural, characteristic linguistic and idiomatic manner"
  },
  {
    "headword": "kinetic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to, resulting from, or produced by physical motion"
  },
  {
    "headword": "kinetically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in terms of physical movement, kinetic energy, or motion"
  },
  {
    "headword": "unmediated",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "direct, authentic, and without intervening interpretive layers"
  },
  {
    "headword": "mediate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to intervene between parties in a dispute to reconcile them"
  },
  {
    "headword": "mediation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "intervention in a dispute in order to resolve it equitably"
  },
  {
    "headword": "unharried",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "unhurried, calm, and untroubled by frantic pressures"
  },
  {
    "headword": "figurative",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "departing from a literal use of words; metaphorical"
  },
  {
    "headword": "figuratively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "metaphorically, symbolically, and not in the literal sense"
  },
  {
    "headword": "exorcism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the religious expulsion of alleged evil spirits from a person"
  },
  {
    "headword": "exorcist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who expels or is believed to expel evil spirits"
  },
  {
    "headword": "mundanity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the condition of being dull, commonplace, and ordinary"
  },
  {
    "headword": "mediocrity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being only of moderate or ordinary quality"
  },
  {
    "headword": "dubiously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with hesitation, skepticism, or doubtful hesitation"
  },
  {
    "headword": "curate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to select, organize, and present cultural or artistic items"
  },
  {
    "headword": "curator",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a keeper, custodian, or artistic director of a museum"
  },
  {
    "headword": "antithesis",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person or thing that is the direct opposite of another"
  },
  {
    "headword": "antithetical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "directly opposed or mutually incompatible in nature"
  },
  {
    "headword": "parameter",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a numerical or other measurable factor defining a system"
  },
  {
    "headword": "detract",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to diminish the worth, value, or beauty of a quality"
  },
  {
    "headword": "interrogate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to question someone systematically and aggressively"
  },
  {
    "headword": "interrogation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of interrogating or being questioned intensely"
  },
  {
    "headword": "interrogative",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having the form or character of a question; questioning"
  },
  {
    "headword": "interrogatively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a questioning, inquiring, or interrogating manner"
  },
  {
    "headword": "perverse",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "showing deliberate desire to behave in an unacceptable way"
  },
  {
    "headword": "perversity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a deliberate desire to behave unreasonably or wrongly"
  },
  {
    "headword": "attainment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the achievement of a goal, distinction, or elevated status"
  },
  {
    "headword": "opaque",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not able to be seen through; not transparent or clear"
  },
  {
    "headword": "opacity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the condition of lacking transparency or being obscure"
  },
  {
    "headword": "remit",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cancel or refrain from demanding debts; scope of work"
  },
  {
    "headword": "remittance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sum of money sent in payment or as a gift abroad"
  },
  {
    "headword": "recourse",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a source of help in a difficult situation; legal option"
  },
  {
    "headword": "pedestal",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the base or support on which a statue is mounted"
  },
  {
    "headword": "pedestrian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lacking inspiration or excitement; dull and commonplace"
  },
  {
    "headword": "lurid",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "very vivid in color, or presenting shocking sensational details"
  },
  {
    "headword": "luridly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an unpleasantly vivid, sensational, or gruesome manner"
  },
  {
    "headword": "fallacy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a mistaken belief, especially one based on unsound argument"
  },
  {
    "headword": "rife",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "of common or widespread occurrence, especially something bad"
  },
  {
    "headword": "grumble",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to complain about something in a bad-tempered, muttering way"
  },
  {
    "headword": "mercenary",
    "pos": "noun",
    "cefr": "C2",
    "definition": "primarily concerned with making money at expense of ethics"
  },
  {
    "headword": "polysyllabic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having more than three syllables in linguistic form"
  },
  {
    "headword": "syllabic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to or based on syllables in spoken words"
  },
  {
    "headword": "superfluous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "unnecessary, especially through being more than enough; excess"
  },
  {
    "headword": "superfluously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner that is redundant, unnecessary, or extravagant"
  },
  {
    "headword": "snippet",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a small piece or brief extract of information or music"
  },
  {
    "headword": "practitioner",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person actively engaged in an art, discipline, or profession"
  },
  {
    "headword": "ephemeral",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lasting for a very short, transient, or fleeting time"
  },
  {
    "headword": "ephemera",
    "pos": "noun",
    "cefr": "C2",
    "definition": "items of collectible or transitory interest meant to last briefly"
  },
  {
    "headword": "ephemerality",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the concept or quality of existing only briefly and fleetingly"
  },
  {
    "headword": "summarily",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a summary manner; without customary legal formalities"
  },
  {
    "headword": "skim",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to read or glance through quickly, or remove scum from liquid"
  },
  {
    "headword": "infallibly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "without fail, reliably, and immune from all error"
  },
  {
    "headword": "infallible",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "incapable of making mistakes or being wrong; unerring"
  },
  {
    "headword": "infallibility",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the inability to be wrong, make mistakes, or fail"
  },
  {
    "headword": "depravity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "moral corruption, licentiousness, and wicked behavior"
  },
  {
    "headword": "depraved",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "morally corrupt, perverted, and wicked in behavior"
  },
  {
    "headword": "deprecate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to express earnest disapproval of, or belittle modest merit"
  },
  {
    "headword": "deprecatingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a self-effacing, apologetic, or critical manner"
  },
  {
    "headword": "revile",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to criticize or speak about abusively and insults"
  },
  {
    "headword": "revulsion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sense of disgust, repugnance, and loathing in response"
  },
  {
    "headword": "meager/meagre",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "lacking in quantity or quality; lean, scant, and inadequate"
  },
  {
    "headword": "arcane",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "understood by few; mysterious, obscure, and esoteric"
  },
  {
    "headword": "arcanely",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an obscure, mysterious, or esoteric manner"
  },
  {
    "headword": "porten",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to be a sign or warning that something momentous will happen"
  },
  {
    "headword": "divination",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the practice of seeking knowledge of the future via augury"
  },
  {
    "headword": "flit",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to move swiftly and lightly from one position to another"
  },
  {
    "headword": "hitch",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a temporary difficulty or problem, or to fasten with a knot"
  },
  {
    "headword": "prone",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "likely or liable to suffer from or do something undesirable"
  },
  {
    "headword": "scavenger",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an animal that feeds on carrion, or one who salvages refuse"
  },
  {
    "headword": "vermin",
    "pos": "noun",
    "cefr": "C2",
    "definition": "parasitic pests, noxious animals, or contemptible humans"
  },
  {
    "headword": "totemic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "serving as an emblem, symbolic protector, or revered icon"
  },
  {
    "headword": "emulate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to match or surpass a person or achievement, often by imitation"
  },
  {
    "headword": "emulation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the effort to match or surpass a person, model, or standard"
  },
  {
    "headword": "avian",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to, characteristic of, or resembling birds"
  },
  {
    "headword": "vestigial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "surviving as a degenerate remnant of an earlier ancestor"
  },
  {
    "headword": "vestigially",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in the form of an antiquated or rudimentary trace"
  },
  {
    "headword": "barometer",
    "pos": "noun",
    "cefr": "C2",
    "definition": "something that reflects, gauges, or indicates changes"
  },
  {
    "headword": "lament",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to express passionate grief, sorrow, or profound regret"
  },
  {
    "headword": "lamentation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the passionate expression of grief, mourning, or sorrow"
  },
  {
    "headword": "brouhaha",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a noisy and overexcited reaction or public uproar"
  },
  {
    "headword": "magnate",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a wealthy and influential person, especially in business"
  },
  {
    "headword": "magnanimous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "generous, noble, and forgiving toward rivals or the defeated"
  },
  {
    "headword": "magnanimously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a noble, generous, and forgiving or gracious manner"
  },
  {
    "headword": "magnanimity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "generosity, nobility of spirit, and readiness to forgive"
  },
  {
    "headword": "whirlwind",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a rapidly rotating atmospheric column or tempestuous sequence"
  },
  {
    "headword": "strait",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a narrow passage of water connecting two seas; or distress"
  },
  {
    "headword": "secular",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "denoting attitudes or activities that have no religious basis"
  },
  {
    "headword": "secularly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a non-religious, worldly, or civil manner"
  },
  {
    "headword": "euphemism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a mild or indirect word substituted for one considered harsh"
  },
  {
    "headword": "euphemistic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "using polite, mild terms to soften an unpleasant truth"
  },
  {
    "headword": "euphemistically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "by means of a euphemism or softened linguistic phrasing"
  },
  {
    "headword": "condensation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "conversion of vapor to liquid, or concise distillation"
  },
  {
    "headword": "redundant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not or no longer needed or useful; superfluous in speech"
  },
  {
    "headword": "redundancy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being no longer needed, useful, or employed"
  },
  {
    "headword": "redundantly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an unnecessary, repetitive, or superfluous manner"
  },
  {
    "headword": "colloquial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "used in ordinary or informal conversation; not formal"
  },
  {
    "headword": "colloquium",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an academic conference, seminar, or symposium of specialists"
  },
  {
    "headword": "colloquially",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an informal, conversational, or non-academic manner"
  },
  {
    "headword": "allusion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an indirect or passing reference to an external subject"
  },
  {
    "headword": "allude",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to suggest or call attention to indirectly; hint at"
  },
  {
    "headword": "disparage",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to regard or represent as being of little worth; belittle"
  },
  {
    "headword": "disparaging",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressing the opinion that something is of little worth"
  },
  {
    "headword": "disparagingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a belittling, depreciatory, and derogatory manner"
  },
  {
    "headword": "disparagement",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the act of depreciating, belittling, or speaking slightingly"
  },
  {
    "headword": "huddle",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to crowd closely together, or confer privately in consultation"
  },
  {
    "headword": "huddle",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to crowd closely together, or confer privately in consultation"
  },
  {
    "headword": "topography",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the arrangement of the natural and artificial physical features of land"
  },
  {
    "headword": "topographical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the arrangement of the physical features of an area"
  },
  {
    "headword": "topographically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with regard to physical terrain, elevation, and contour maps"
  },
  {
    "headword": "confabulate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to engage in casual talk, or invent fabricated memories"
  },
  {
    "headword": "confabulation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an informal chat, or psychological fabrication of memories"
  },
  {
    "headword": "surrealist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an artist or writer associated with the surrealism movement"
  },
  {
    "headword": "surrealism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a 20th-century avant-garde movement releasing creative unconscious"
  },
  {
    "headword": "contrive",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to create, orchestrate, or bring about by deliberate artifice"
  },
  {
    "headword": "malice",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the intention or desire to do evil, harm, or ill to others"
  },
  {
    "headword": "malicious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "characterized by malice; intending or intended to do harm"
  },
  {
    "headword": "maliciously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with deliberate intent to cause harm, injury, or distress"
  },
  {
    "headword": "cinematography",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the art or science of motion-picture photography and lighting"
  },
  {
    "headword": "cinematographer",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a chief camera operator and lighting director in filmmaking"
  },
  {
    "headword": "maverick",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an unorthodox, independent-minded person who refuses conformity"
  },
  {
    "headword": "diligent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having or showing care and conscientious conscientiousness"
  },
  {
    "headword": "diligence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "careful, persistent, and conscientious effort and work"
  },
  {
    "headword": "diligently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with persistent, attentive effort and meticulous care"
  },
  {
    "headword": "turret",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a small tower on top of a larger tower or castle wall"
  },
  {
    "headword": "impressionistic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "based on subjective impression rather than precise facts"
  },
  {
    "headword": "impressionistically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "through broad, evocative personal impressions rather than detail"
  },
  {
    "headword": "snobbery",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the character or quality of being a snob; arrogant elitism"
  },
  {
    "headword": "parochial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having a limited or narrow outlook; small-minded"
  },
  {
    "headword": "gravitate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to be drawn toward a person, place, or thing by attraction"
  },
  {
    "headword": "gravitational",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the physical force of attraction between masses"
  },
  {
    "headword": "gravitationally",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "by means of the force of physical gravity or attraction"
  },
  {
    "headword": "consternation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "feelings of anxiety, alarm, or dismay at something unexpected"
  },
  {
    "headword": "haughty",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "arrogantly superior, disdainful, and dismissive toward others"
  },
  {
    "headword": "haughtily",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an arrogantly superior, disdainful, and condescending manner"
  },
  {
    "headword": "axiom",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a statement or proposition regarded as self-evidently true"
  },
  {
    "headword": "axiomatic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "self-evident, unquestionable, or universally recognized"
  },
  {
    "headword": "attrition",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the process of gradually reducing strength through sustained attack"
  },
  {
    "headword": "enduringly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a permanent, lasting, and resilient manner over time"
  },
  {
    "headword": "reissue",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to supply or publish an item or decree again"
  },
  {
    "headword": "sulphur",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a pale yellow nonmetallic element burning with blue flame"
  },
  {
    "headword": "sulphuric",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "containing sulfur, especially in higher oxidation states; acidic"
  },
  {
    "headword": "phantom",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a ghost, figment of imagination, or illusory apparition"
  },
  {
    "headword": "moor",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an expanse of open uncultivated land, or tie up a vessel"
  },
  {
    "headword": "solitary",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "done or existing alone; single, isolated, and secluded"
  },
  {
    "headword": "solitary",
    "pos": "noun",
    "cefr": "C2",
    "definition": "done or existing alone; single, isolated, and secluded"
  },
  {
    "headword": "solitariness",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being solitary, alone, or secluded from others"
  },
  {
    "headword": "solitude",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state or situation of being alone, especially peacefully"
  },
  {
    "headword": "adhere",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to stick fast to a surface, or faithfully follow a principle"
  },
  {
    "headword": "adhesion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action or process of sticking fast to a surface"
  },
  {
    "headword": "proscribe",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to forbid, prohibit, or ban by formal decree or law"
  },
  {
    "headword": "proscription",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of forbidding something; a ban or decree"
  },
  {
    "headword": "crony",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a close friend or companion, especially in political favors"
  },
  {
    "headword": "dribble",
    "pos": "verb",
    "cefr": "C2",
    "definition": "pour slowly"
  },
  {
    "headword": "dribble",
    "pos": "verb",
    "cefr": "C2",
    "definition": "bounce a basketball"
  },
  {
    "headword": "dribble",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to fall in small drops, trickle, or guide a ball with steps"
  },
  {
    "headword": "ingrate",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an ungrateful, unappreciative person"
  },
  {
    "headword": "prise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to use force in order to move, separate, or open something"
  },
  {
    "headword": "rickety",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "poorly made and likely to collapse; shaky and unsteady"
  },
  {
    "headword": "consign",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to deliver to a person's custody or commit to an undesirable fate"
  },
  {
    "headword": "consignment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a batch of goods sent to an agent for delivery or sale"
  },
  {
    "headword": "fete",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a public festival or outdoor celebration with entertainment"
  },
  {
    "headword": "dole out",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to distribute shares of food, money, or goods sparingly"
  },
  {
    "headword": "opulent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "ostentatiously rich, lavish, and characterized by luxury"
  },
  {
    "headword": "opulence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "great wealth, lavish abundance, or luxurious splendor"
  },
  {
    "headword": "opulently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a richly luxurious, lavish, and magnificent manner"
  },
  {
    "headword": "plutocrat",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person whose power derives entirely from their great wealth"
  },
  {
    "headword": "averse",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having a strong dislike of or deep opposition to something"
  },
  {
    "headword": "edify",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to instruct or improve someone morally or intellectually"
  },
  {
    "headword": "edification",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the moral, intellectual, or spiritual improvement of a person"
  },
  {
    "headword": "converse",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "to engage in conversation, or the opposite of a proposition"
  },
  {
    "headword": "converse",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to engage in conversation, or the opposite of a proposition"
  },
  {
    "headword": "sterility",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being sterile, barren, or devoid of bacteria"
  },
  {
    "headword": "rhetoric",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the art of persuasive speaking or writing; hollow speech"
  },
  {
    "headword": "rhetorical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressed in terms intended to persuade, or art of discourse"
  },
  {
    "headword": "rhetorically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in terms of rhetoric or persuasive oratorical speech"
  },
  {
    "headword": "flighty",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "fickle, irresponsible, and easily excited or distracted"
  },
  {
    "headword": "flightiness",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality of being fickle, irresponsible, or volatile"
  },
  {
    "headword": "brimstone",
    "pos": "noun",
    "cefr": "C2",
    "definition": "sulfur, traditionally associated with subterranean fire"
  },
  {
    "headword": "impeccable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "in accordance with the highest standards; faultless and flawless"
  },
  {
    "headword": "impeccably",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an exemplary, flawless, and perfectly faultless manner"
  },
  {
    "headword": "romp",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to play roughly and energetically, or win easily"
  },
  {
    "headword": "romper",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a one-piece garment worn by young children for play"
  },
  {
    "headword": "meticulous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "showing great attention to detail; very careful and precise"
  },
  {
    "headword": "meticulously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with extreme, scrupulous attention to detail and accuracy"
  },
  {
    "headword": "ingratiate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to bring oneself into favor with someone by deliberate flattery"
  },
  {
    "headword": "ingratiating",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "intended to gain approval or favor; sycophantic"
  },
  {
    "headword": "ingratiatingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a flattering manner calculated to win unearned favor"
  },
  {
    "headword": "shimmer",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to shine with a soft, slightly wavering, tremulous light"
  },
  {
    "headword": "hull",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the main body of a ship, or outer covering of a seed"
  },
  {
    "headword": "cull",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to select, reduce, or slaughter surplus members of a group"
  },
  {
    "headword": "swivel",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to turn around a central point or axis, or a pivot joint"
  },
  {
    "headword": "relinquish",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to voluntarily cease to claim or give up rights or assets"
  },
  {
    "headword": "quiver",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to tremble or shake with a slight rapid motion; arrow case"
  },
  {
    "headword": "quiver",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to tremble or shake with a slight rapid motion; arrow case"
  },
  {
    "headword": "sandwiched",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "compressed or inserted tightly between two surfaces"
  },
  {
    "headword": "mottled",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "marked with spots, blotches, or smears of contrasting color"
  },
  {
    "headword": "epoxy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a tough, synthetic thermosetting polymer used as adhesive"
  },
  {
    "headword": "resin",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sticky flammable organic substance exuded by trees"
  },
  {
    "headword": "sedately",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a quiet, unhurried, composed, and dignified manner"
  },
  {
    "headword": "angular",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having sharp angles, lean features, or rigid contours"
  },
  {
    "headword": "angularity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the condition of possessing sharp, prominent corners or angles"
  },
  {
    "headword": "dampen",
    "pos": "verb",
    "cefr": "C2",
    "definition": "reduce the sound of something"
  },
  {
    "headword": "buccaneer",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a pirate, or a daring and ruthless enterprise adventurer"
  },
  {
    "headword": "buccaneer",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a pirate, or a daring and ruthless enterprise adventurer"
  },
  {
    "headword": "conglomerate",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a multi-industry corporation comprising distinct business entities"
  },
  {
    "headword": "cay",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a low bank or reef of coral, sand, or rock"
  },
  {
    "headword": "singe",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to burn superficially or slightly, especially along edges"
  },
  {
    "headword": "cordon",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a barrier erected to isolate or safeguard a defined area"
  },
  {
    "headword": "fabled",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "renowned through mythological story, celebrated, or fictitious"
  },
  {
    "headword": "glint",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to give out or reflect small flashes of bright light"
  },
  {
    "headword": "glint",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to give out or reflect small flashes of bright light"
  },
  {
    "headword": "infernal",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to hell, or irritating, tiresome, and infuriating"
  },
  {
    "headword": "infernally",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an infernal, diabolical, or exasperatingly annoying way"
  },
  {
    "headword": "presentational",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the display, appearance, and public presentation"
  },
  {
    "headword": "embed",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to fix firmly and deeply in a surrounding solid mass"
  },
  {
    "headword": "plume",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a long, soft feather, or cloud of smoke spreading upward"
  },
  {
    "headword": "happenstance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a chance circumstance, coincidence, or fortuitous event"
  },
  {
    "headword": "venture",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a risky, audacious undertaking or commercial enterprise"
  },
  {
    "headword": "reconcile",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to restore friendly relations between factions, or make consistent"
  },
  {
    "headword": "reconciliation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the restoration of friendly relations or harmony of ideas"
  },
  {
    "headword": "conciliatory",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "intended to placate, pacify, or appease hostilities"
  },
  {
    "headword": "conciliation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of mediating or stopping factions from disputing"
  },
  {
    "headword": "preconception",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an opinion formed beforehand without adequate evidence"
  },
  {
    "headword": "baroque",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "highly ornate, extravagantly complex, and richly detailed"
  },
  {
    "headword": "virginal",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "pure, untouched, uncorrupted, and pristine in origin"
  },
  {
    "headword": "spire",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a tapering conical or pyramidal structure on the top of a tower"
  },
  {
    "headword": "elephantine",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "resembling an elephant; clumsy, ponderous, and enormous"
  },
  {
    "headword": "agency",
    "pos": "noun",
    "cefr": "C2",
    "definition": "ability to act"
  },
  {
    "headword": "condone",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to accept or permit behavior that is considered wrong"
  },
  {
    "headword": "commodity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a raw material, primary product, or useful commercial item"
  },
  {
    "headword": "commode",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a movable washstand or enclosed toilet basin"
  },
  {
    "headword": "unobtrusive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "discreet, self-effacing, and attracting no undesirable attention"
  },
  {
    "headword": "unobtrusively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an unassuming, discreet, and modest manner"
  },
  {
    "headword": "unobtrusiveness",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the attribute of blending discreetly into an environment"
  },
  {
    "headword": "compellingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a powerfully captivating, persuasive, or irresistible way"
  },
  {
    "headword": "hauntingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a poignant, evocative, and unforgettable memorable manner"
  },
  {
    "headword": "brim",
    "pos": "verb",
    "cefr": "C2",
    "definition": "the projecting rim of a hat, or the top edge of a vessel"
  },
  {
    "headword": "hazard",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a danger, risk, or peril that threatens safety or success"
  },
  {
    "headword": "authenticity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality of being genuine, verifiable, and authentic"
  },
  {
    "headword": "scholarly",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "involving or relating to serious academic study and research"
  },
  {
    "headword": "accessibility",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality of being readily reached, understood, or used"
  },
  {
    "headword": "cognitive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to the mental processes of perception and reasoning"
  },
  {
    "headword": "artifact",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an object made by a human being of historical interest"
  },
  {
    "headword": "preservationist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who advocates for the preservation of heritage"
  },
  {
    "headword": "qualm",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an uneasy feeling of doubt, worry, or moral compunction"
  },
  {
    "headword": "besiege",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to crowd around oppressively, overwhelm, or lay siege to"
  },
  {
    "headword": "cloister",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a covered monastic walkway, or secluded spiritual retreat"
  },
  {
    "headword": "cloistered",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "sheltered, secluded, and insulated from the outside world"
  },
  {
    "headword": "annex",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to append or add an extra part, especially a territory"
  },
  {
    "headword": "annex",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to append or add an extra part, especially a territory"
  },
  {
    "headword": "resuscitate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to revive someone from unconsciousness or apparent death"
  },
  {
    "headword": "resuscitation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of reviving someone from unconsciousness or death"
  },
  {
    "headword": "ravish",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to fill someone with intense delight; enrapture or charm"
  },
  {
    "headword": "fabricate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to invent or concoct deceitfully, or construct mechanically"
  },
  {
    "headword": "fabrication",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an invented untruth or the process of manufacturing goods"
  },
  {
    "headword": "patchy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "existing or happening in small, isolated areas; irregular"
  },
  {
    "headword": "patchily",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a fragmented, uneven, or inconsistent spatial manner"
  },
  {
    "headword": "resounding",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "unmistakable, emphatic, and loud in impact or success"
  },
  {
    "headword": "resoundingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an emphatic, unmistakable, and decisive manner"
  },
  {
    "headword": "resound",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to fill a place with sound; be much talked about or acclaimed"
  },
  {
    "headword": "ordain",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to order or decree officially, or invest with ministerial role"
  },
  {
    "headword": "inchoate",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "just begun and so not fully formed or developed; rudimentary"
  },
  {
    "headword": "inchoately",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an embryonic, imperfectly formed, or unorganized manner"
  },
  {
    "headword": "elated",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "ecstatically happy, exhilarated, and jubilant in spirits"
  },
  {
    "headword": "elation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "great happiness, exhilaration, and triumphant high spirits"
  },
  {
    "headword": "hysteria",
    "pos": "noun",
    "cefr": "C2",
    "definition": "exaggerated or uncontrollable emotion or excitement among people"
  },
  {
    "headword": "hysterical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "affected by uncontrolled, wild emotion or hilarious laughter"
  },
  {
    "headword": "hysterically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with wild, uncontrolled emotion or uproarious amusement"
  },
  {
    "headword": "jarring",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "causing a physical shock, or incongruous and discordant"
  },
  {
    "headword": "suffuse",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to gradually spread through or over with a liquid, color, or light"
  },
  {
    "headword": "totter",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to move in a feeble or unsteady way; be close to collapse"
  },
  {
    "headword": "pyre",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a heap of combustible material, especially for burning a corpse"
  },
  {
    "headword": "contemptuous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "scornful, disrespectful, and disdainfully dismissive"
  },
  {
    "headword": "contemptuously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with deep scorn, disdain, and disrespectful derision"
  },
  {
    "headword": "forlorn",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "pitifully sad, abandoned, desolate, or unlikely to succeed"
  },
  {
    "headword": "forlornly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a sad, lonely, abandoned, or despairing manner"
  },
  {
    "headword": "rebuke",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to express sharp disapproval or criticism of someone"
  },
  {
    "headword": "rebuke",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to express sharp disapproval or criticism of someone"
  },
  {
    "headword": "abhorrent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "inspiring disgust and loathing; morally repugnant"
  },
  {
    "headword": "abhor",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to regard with extreme repugnance, disgust, or hatred"
  },
  {
    "headword": "abhorrently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a morally repugnant or detestable manner"
  },
  {
    "headword": "aberration",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a departure from what is normal, standard, or expected"
  },
  {
    "headword": "emulsify",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to disperse one liquid into another immiscible liquid as emulsion"
  },
  {
    "headword": "emulsification",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the process of dispersing two immiscible liquids together"
  },
  {
    "headword": "emulsifier",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a substance that stabilizes an emulsion of oil and water"
  },
  {
    "headword": "additive",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a substance added in small amounts to improve or preserve"
  },
  {
    "headword": "additive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "a substance added in small amounts to improve or preserve"
  },
  {
    "headword": "confection",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an elaborate sweet dish, pastry, or frivolous creation"
  },
  {
    "headword": "proximal",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "situated nearer to the center of the body or point of origin"
  },
  {
    "headword": "vandalize",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to intentionally deface, mutilate, or ruin public property"
  },
  {
    "headword": "vandal",
    "pos": "noun",
    "cefr": "C2",
    "definition": "one who willfully wrecks, despoils, or defaces property"
  },
  {
    "headword": "feign",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to pretend to be affected by an emotion, injury, or state"
  },
  {
    "headword": "paradoxical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "seemingly absurd or self-contradictory yet potentially true"
  },
  {
    "headword": "paradoxically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a seemingly contradictory or self-opposed yet true manner"
  },
  {
    "headword": "laryngitis",
    "pos": "noun",
    "cefr": "C2",
    "definition": "inflammation of the larynx, causing hoarseness or vocal loss"
  },
  {
    "headword": "stringent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "strict, precise, and exacting in statutory requirements"
  },
  {
    "headword": "astringent",
    "pos": "noun",
    "cefr": "C2",
    "definition": "sharply penetrating, severe, or harshly austere in tone"
  },
  {
    "headword": "stringently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a strict, rigorous, and demanding or exacting manner"
  },
  {
    "headword": "standing",
    "pos": "noun",
    "cefr": "C2",
    "definition": "position, status, or reputation in society; or permanence"
  },
  {
    "headword": "economize/economise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to spend less, reduce expenditure, or practice frugality"
  },
  {
    "headword": "breadwinner",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who earns money to support a family household"
  },
  {
    "headword": "cosset",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to pamper, indulge, or coddle with excessive tenderness"
  },
  {
    "headword": "counsel",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to give professional advice, guidance, or legal advocacy"
  },
  {
    "headword": "misdemeanor/misdemanour",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a minor wrongdoing or non-felonious offense"
  },
  {
    "headword": "aptitude",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a natural ability, talent, or capacity to acquire a skill"
  },
  {
    "headword": "torrential",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "falling rapidly and in copious, violent quantities; pouring"
  },
  {
    "headword": "banish",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to send away from a country or place as official punishment"
  },
  {
    "headword": "banishment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the punishment of being sent away from a realm permanently"
  },
  {
    "headword": "knack",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an acquired or natural skill, talent, or dexterity"
  },
  {
    "headword": "fruition",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the realization or fulfillment of a plan, project, or desire"
  },
  {
    "headword": "tantalize/tantalise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to torment or tease someone with the sight or promise of unobtainable things"
  },
  {
    "headword": "tantalizingly/tantalisingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a teasingly alluring, provocative, and tempting manner"
  },
  {
    "headword": "maelstrom",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a powerful whirlpool, or state of confused, violent turmoil"
  },
  {
    "headword": "vortex",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a whirling spiral mass drawing surrounding matter into its core"
  },
  {
    "headword": "depressive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "characterized by chronic sadness, gloom, and lack of energy"
  },
  {
    "headword": "shoal",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a large number of fish swimming together, or shallow sandbank"
  },
  {
    "headword": "scroll",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a roll of parchment or paper, or move digital text vertically"
  },
  {
    "headword": "collide",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to hit with forceful impact, or clash in conflict"
  },
  {
    "headword": "collider",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an accelerator in which particles collide at high energies"
  },
  {
    "headword": "edifice",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a large, imposing building or an elaborate conceptual system"
  },
  {
    "headword": "thicket",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a dense group of bushes, small trees, or tangled undergrowth"
  },
  {
    "headword": "leaven",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a fermenting agent, or a pervasive transformative influence"
  },
  {
    "headword": "leavening",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a substance that causes dough to rise, or transforming factor"
  },
  {
    "headword": "ethos",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the characteristic spirit of a culture, era, or community"
  },
  {
    "headword": "exhibitionist",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who behaves extravagantly to attract public attention"
  },
  {
    "headword": "interweave",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to weave or blend together intricately into a fabric"
  },
  {
    "headword": "burgeoning",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "beginning to grow or increase rapidly; flourishing"
  },
  {
    "headword": "indiscrete",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not divided into distinct parts; continuous and unbroken"
  },
  {
    "headword": "indiscretion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "behavior or speech that displays lack of good judgment"
  },
  {
    "headword": "telescopic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having the power to magnify distant objects, or collapsible"
  },
  {
    "headword": "telescopically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "by means of a telescope, or sliding within concentric parts"
  },
  {
    "headword": "amorphous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "without a clearly defined shape, form, or character"
  },
  {
    "headword": "amorphously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner lacking structured shape, clarity, or form"
  },
  {
    "headword": "hamper",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to hinder, obstruct, or impede the movement or progress of"
  },
  {
    "headword": "proliferate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to increase rapidly in numbers; multiply and expand"
  },
  {
    "headword": "proliferation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "rapid increase in numbers or amount of something"
  },
  {
    "headword": "deterrent",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a thing that discourages or restrains an action through fear"
  },
  {
    "headword": "selectivity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality of carefully choosing what is best or suitable"
  },
  {
    "headword": "fractious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "irritable, quarrelsome, difficult to control, and unruly"
  },
  {
    "headword": "mystique",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a fascinating aura of mystery, awe, and enigmatic power"
  },
  {
    "headword": "assimilate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to absorb and integrate information, people, or ideas"
  },
  {
    "headword": "assimilation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the process of integrating into a wider society or culture"
  },
  {
    "headword": "intersperse",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to scatter among or between other things; diversify"
  },
  {
    "headword": "verbatim",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "corresponding word for word exactly to the original utterance"
  },
  {
    "headword": "verbatim",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "corresponding word for word exactly to the original utterance"
  },
  {
    "headword": "verily",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in unequivocal truth, genuine certainty, or absolute reality"
  },
  {
    "headword": "veritable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "genuine, authentic, and rightfully entitled to the title"
  },
  {
    "headword": "verisimilitude",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the appearance or persuasive illusion of truth and reality"
  },
  {
    "headword": "artifice",
    "pos": "noun",
    "cefr": "C2",
    "definition": "clever or cunning devices used to trick, deceive, or create"
  },
  {
    "headword": "advantageous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "involving or creating favorable circumstances for success"
  },
  {
    "headword": "unfeasible",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "impracticable, impossible to accomplish, or unviable"
  },
  {
    "headword": "unfeasibly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "to a degree that renders implementation completely impossible"
  },
  {
    "headword": "behest",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person's authoritative order, urgent command, or request"
  },
  {
    "headword": "virtuoso",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an exceptionally gifted and masterful practitioner of an art"
  },
  {
    "headword": "virtuosity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "dazzling, peerless technical and expressive mastery"
  },
  {
    "headword": "cascade",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to pour downward rapidly and in copious, torrential volume"
  },
  {
    "headword": "cascade",
    "pos": "noun",
    "cefr": "C2",
    "definition": "to pour downward rapidly and in copious, torrential volume"
  },
  {
    "headword": "crippling",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "causing severe, disabling harm, damage, or immobility"
  },
  {
    "headword": "nascent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "just coming into existence and beginning to display potential"
  },
  {
    "headword": "smattering",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a slight, superficial knowledge or small scattered amount of"
  },
  {
    "headword": "corpus",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a comprehensive collection of written texts for analysis"
  },
  {
    "headword": "wheeze",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to breathe with a strained, whistling or rattling sound"
  },
  {
    "headword": "neophyte",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who is new to a subject, skill, or belief"
  },
  {
    "headword": "coax",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to persuade gradually or gently using flattery or patience"
  },
  {
    "headword": "formidably",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner that inspires awe, fear, or profound respect"
  },
  {
    "headword": "formidable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "inspiring fear, apprehension, or respect through prowess"
  },
  {
    "headword": "squint",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to look at someone or something with one or both eyes partly closed"
  },
  {
    "headword": "hoist",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to raise or lift something into position using ropes or pulleys"
  },
  {
    "headword": "flatout",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "at maximum speed, or without reservation and hesitation"
  },
  {
    "headword": "buzzard",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a large carnivorous bird of prey, or a rapacious person"
  },
  {
    "headword": "bogus",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not genuine, spurious, counterfeit, or fraudulent"
  },
  {
    "headword": "derision",
    "pos": "noun",
    "cefr": "C2",
    "definition": "contemptuous ridicule, scoffing mockery, and scorn"
  },
  {
    "headword": "derisive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressing contempt or mockery; scornfully mocking"
  },
  {
    "headword": "derisively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an insolently mocking, scornful, or dismissive manner"
  },
  {
    "headword": "truism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a statement that is obviously true and says nothing interesting"
  },
  {
    "headword": "prurient",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having or encouraging an excessive interest in sexual matters"
  },
  {
    "headword": "wither",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to shrivel, lose vitality, fade, or decline into desuetude"
  },
  {
    "headword": "prurience",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an excessive or morbid interest in sexual matters"
  },
  {
    "headword": "tetchy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "bad-tempered, peevish, irritable, and easily irritated"
  },
  {
    "headword": "agile",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "able to move quickly and easily, or mentally nimble"
  },
  {
    "headword": "agility",
    "pos": "noun",
    "cefr": "C2",
    "definition": "ability to move quickly and easily, or think adaptively"
  },
  {
    "headword": "aghast",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "filled with sudden horror, shock, or dismay"
  },
  {
    "headword": "dwarf",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cause to seem small or insignificant by comparison"
  },
  {
    "headword": "dwarfism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a medical condition causing unusually short stature"
  },
  {
    "headword": "etch",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to engrave by acid on metal, or carve indelibly into memory"
  },
  {
    "headword": "etching",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a print produced by etching a design onto a metal plate"
  },
  {
    "headword": "rapture",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a feeling of intense pleasure or enthusiasm; ecstatic joy"
  },
  {
    "headword": "rapturous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "characterized by, feeling, or expressing ecstatic joy"
  },
  {
    "headword": "rapturously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with great, ecstatic enthusiasm and radiant delight"
  },
  {
    "headword": "ad lib",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "to speak, sing, or act spontaneously without preparation"
  },
  {
    "headword": "ad-lib",
    "pos": "verb",
    "cefr": "C2",
    "definition": "spoken or performed without preparation or rehearsal"
  },
  {
    "headword": "improvisational",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "created spontaneously without formal rehearsal or script"
  },
  {
    "headword": "acrobatics",
    "pos": "noun",
    "cefr": "C2",
    "definition": "spectacular gymnastic feats of agility, balance, and coordination"
  },
  {
    "headword": "acrobatically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with remarkable agility, physical balance, and flexibility"
  },
  {
    "headword": "acrobatic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "performing or involving spectacular gymnastic feats"
  },
  {
    "headword": "arduous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "involving or requiring strenuous effort; difficult and tiring"
  },
  {
    "headword": "ardor/ardour",
    "pos": "noun",
    "cefr": "C2",
    "definition": "enthusiasm, intense passion, or fervent devotion"
  },
  {
    "headword": "arduously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with great exertion, intense difficulty, and perseverance"
  },
  {
    "headword": "counterproductive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "having the opposite of the desired effect; self-defeating"
  },
  {
    "headword": "counterproductively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner that undermines intended goals and generates harm"
  },
  {
    "headword": "proverbial",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "referred to in a proverb or idiom; well known and typical"
  },
  {
    "headword": "instantaneous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "occurring, done, or functioning instantly without delay"
  },
  {
    "headword": "instantaneously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "at once, immediately, and in a fleeting instant"
  },
  {
    "headword": "mull over",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to ponder, contemplate, or think deeply and slowly about"
  },
  {
    "headword": "ruminate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to think deeply about something, or chew the cud"
  },
  {
    "headword": "rumination",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a deep or considered thought about something; reflection"
  },
  {
    "headword": "ruminant",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "a cud-chewing mammal, or contemplative and thoughtful"
  },
  {
    "headword": "ruminative",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressing or manifesting deep, contemplative thought"
  },
  {
    "headword": "hover",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to remain poised in one place in the air, or linger near"
  },
  {
    "headword": "armory/armoury",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a repository where weapons, arms, and ammunition are stored"
  },
  {
    "headword": "apostle",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a vigorous and pioneering advocate of a policy or cause"
  },
  {
    "headword": "blubber",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the fat of sea mammals; or to weep noisily and childishly"
  },
  {
    "headword": "blubbery",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "swollen, soft, or characterized by thick layers of fat"
  },
  {
    "headword": "merger",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a combination of two things, especially commercial companies"
  },
  {
    "headword": "trifle",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a thing of very little value or importance; dessert dish"
  },
  {
    "headword": "trifle",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a thing of very little value or importance; dessert dish"
  },
  {
    "headword": "eke out",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make a living or supplement something with great difficulty"
  },
  {
    "headword": "paramount",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "more important than anything else; supreme in rank"
  },
  {
    "headword": "squirm",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to wriggle or twist the body from side to side; feel discomfort"
  },
  {
    "headword": "squirmy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "tending to squirm, wriggle, or fidget restlessly"
  },
  {
    "headword": "floe",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a large sheet of floating ice detached from a larger mass"
  },
  {
    "headword": "embody",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to be an expression of or give a tangible form to an idea"
  },
  {
    "headword": "embodiment",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a tangible or visible form of an idea, quality, or feeling"
  },
  {
    "headword": "wistful",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "permeated by melancholy, pensive yearning, and regret"
  },
  {
    "headword": "wistfully",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "with poignant longing, melancholy nostalgia, or yearning"
  },
  {
    "headword": "mercantile",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to trade or commerce; commercial in orientation"
  },
  {
    "headword": "skew",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to suddenly change direction, or bias and distort facts"
  },
  {
    "headword": "subsist",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to maintain or support oneself, especially at a minimal level"
  },
  {
    "headword": "subsistence",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action or fact of maintaining or supporting oneself minimally"
  },
  {
    "headword": "subsidy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sum of money granted by state to keep prices competitive"
  },
  {
    "headword": "subsidize",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to support financially; pay part of the cost of producing"
  },
  {
    "headword": "legion",
    "pos": "noun",
    "cefr": "C2",
    "definition": "vast in number, or a major military unit of ancient Rome"
  },
  {
    "headword": "confrontational",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "tending toward or inviting aggressive direct conflict"
  },
  {
    "headword": "confrontationally",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an aggressively argumentative, belligerent manner"
  },
  {
    "headword": "bout",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a short period of intense activity, or a sporting contest"
  },
  {
    "headword": "gout",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a painful disease characterized by inflammation of the joints"
  },
  {
    "headword": "hinder",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to create difficulties for, delay, or obstruct progress"
  },
  {
    "headword": "hindrance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a thing that provides resistance, delay, or obstruction"
  },
  {
    "headword": "myriad",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "a countless or extremely great number of people or things"
  },
  {
    "headword": "histrionic",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "overly theatrical, melodramatic, and exaggerated in style"
  },
  {
    "headword": "histrionically",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an exaggeratedly melodramatic or theatrical manner"
  },
  {
    "headword": "marketability",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the ease with which a product can be sold commercially"
  },
  {
    "headword": "promotable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "capable or worthy of being promoted to higher rank"
  },
  {
    "headword": "tacit",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "understood or implied without being stated aloud; unspoken"
  },
  {
    "headword": "tacitly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a way that is understood or implied without being expressed"
  },
  {
    "headword": "taciturn",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "reserved or uncommunicative in speech; saying very little"
  },
  {
    "headword": "taciturnity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the trait of being reserved and uncommunicative in conversation"
  },
  {
    "headword": "surreptitious",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "kept secret, especially because it would not be approved of"
  },
  {
    "headword": "surreptitiously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a secretive, stealthy, and covert or furtive manner"
  },
  {
    "headword": "allegory",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a story, poem, or picture revealing a hidden moral meaning"
  },
  {
    "headword": "allegorical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "containing an underlying spiritual or moral meaning"
  },
  {
    "headword": "seedy",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "run down, untrustworthy"
  },
  {
    "headword": "punitive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "inflicting or intended as a formal judicial punishment"
  },
  {
    "headword": "punitively",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a manner intended to punish, penalize, or discipline"
  },
  {
    "headword": "temper",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to act as a neutralizing or counterbalancing force; disposition"
  },
  {
    "headword": "milieu",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person's social environment, cultural setting, or sphere"
  },
  {
    "headword": "self-aggrandizement/self-aggrandisement",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the action of promoting oneself or increasing one's power"
  },
  {
    "headword": "unadulterated",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "pure, uncorrupted, and completely free from extraneous matter"
  },
  {
    "headword": "adulterate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to render poorer in quality by adding inferior substances"
  },
  {
    "headword": "patronize/patronise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to treat with apparent kindness that betrays condescension"
  },
  {
    "headword": "patronizing/patronising",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "apparently kind or helpful but betraying a feeling of superiority"
  },
  {
    "headword": "patronizingly/patronisingly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a condescending or haughtily superior manner"
  },
  {
    "headword": "cogent",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "clear, logical, persuasive, and forcefully convincing"
  },
  {
    "headword": "cogently",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a clear, logical, and persuasively compelling manner"
  },
  {
    "headword": "relegate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to consign or dismiss to an inferior rank or position"
  },
  {
    "headword": "incongruous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "not in harmony or keeping with the surroundings or aspects"
  },
  {
    "headword": "incongruously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an unsuitable, bizarrely mismatched, or discordant way"
  },
  {
    "headword": "incongruity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the state of being out of harmony or incompatible with surroundings"
  },
  {
    "headword": "deaden",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make less intense, numb, or deprive of physical sensation"
  },
  {
    "headword": "attuned",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "receptive, aware, and responsive to surrounding nuances"
  },
  {
    "headword": "attributive",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "expressing an attribute, characteristic, or syntactic quality"
  },
  {
    "headword": "ecotourism",
    "pos": "noun",
    "cefr": "C2",
    "definition": "tourism directed toward exotic natural environments to support conservation"
  },
  {
    "headword": "surge",
    "pos": "verb",
    "cefr": "C2",
    "definition": "a sudden powerful forward or upward movement or rapid increase"
  },
  {
    "headword": "surge",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a sudden powerful forward or upward movement or rapid increase"
  },
  {
    "headword": "farcical",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to or resembling farce; ludicrous and absurd"
  },
  {
    "headword": "incise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to cut an engraving or mark neatly into a surface"
  },
  {
    "headword": "incipient",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "in an initial stage; beginning to happen or develop"
  },
  {
    "headword": "echolocation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the location of objects by reflected sound pulses in animals"
  },
  {
    "headword": "echolocate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to navigate and detect objects by emitting acoustic pulses"
  },
  {
    "headword": "reverb",
    "pos": "noun",
    "cefr": "C2",
    "definition": "an electronically produced echo effect in acoustic sound"
  },
  {
    "headword": "reverberation",
    "pos": "noun",
    "cefr": "C2",
    "definition": "prolongation of a sound; or far-reaching continuing impact"
  },
  {
    "headword": "reverberate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to be repeated several times as an echo; resonate widely"
  },
  {
    "headword": "ingenuous",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "innocent, unsuspecting, frank, and candid; naive"
  },
  {
    "headword": "ingenuously",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an innocent, open, and candid or naive manner"
  },
  {
    "headword": "impresario",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a person who organizes or finances concerts and operas"
  },
  {
    "headword": "elasticity",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the ability to resume original shape, or economic flexibility"
  },
  {
    "headword": "synthesis",
    "pos": "noun",
    "cefr": "C2",
    "definition": "combination of components or ideas to form a connected whole"
  },
  {
    "headword": "salivary",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "relating to saliva or the glands that secrete it"
  },
  {
    "headword": "hypnotherapy",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the use of hypnosis as a therapeutic medical treatment"
  },
  {
    "headword": "wholly",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "entirely, completely, and without reservation or remainder"
  },
  {
    "headword": "remorseful",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "filled with deep regret, guilt, and sorrow for wrongdoing"
  },
  {
    "headword": "remonstrate",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make a forcefully reproachful protest or complaint"
  },
  {
    "headword": "remonstrance",
    "pos": "noun",
    "cefr": "C2",
    "definition": "a forcefully reproachful protest or formal objection"
  },
  {
    "headword": "unexcused",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "unjustified, unauthorized, and lacking legitimate pardon"
  },
  {
    "headword": "unexceptionally",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in an ordinary, standard, and unremarkable manner"
  },
  {
    "headword": "unexceptional",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "commonplace, pedestrian, and possessing no distinctive traits"
  },
  {
    "headword": "inexorable",
    "pos": "adjective",
    "cefr": "C2",
    "definition": "impossible to stop, prevent, or persuade; relentless"
  },
  {
    "headword": "inexorably",
    "pos": "adverb",
    "cefr": "C2",
    "definition": "in a relentless, unyielding, and unavoidable manner"
  },
  {
    "headword": "inexorability",
    "pos": "noun",
    "cefr": "C2",
    "definition": "the quality of being impossible to stop, prevent, or soften"
  },
  {
    "headword": "tranquilize/tranquilise",
    "pos": "verb",
    "cefr": "C2",
    "definition": "to make a person or animal calm or unconscious by drug"
  }
];
const VOCABULARY_BY_LEVEL = {
  C1: VOCABULARY_LEXICON.filter(v => v.cefr === 'C1'),
  C2: VOCABULARY_LEXICON.filter(v => v.cefr === 'C2')
};

/**
 * Automatically generate common English inflections and stems for headwords
 */
function generateWordStems(rawHeadword, pos = '') {
  if (!rawHeadword) return [];
  const stems = new Set();
  const baseWords = rawHeadword.split('/').map(w => w.trim().toLowerCase()).filter(Boolean);

  for (const base of baseWords) {
    stems.add(base);

    // If multi-word or phrasal (e.g., "mull over", "dole out", "glory in")
    const parts = base.split(/\s+/);
    if (parts.length > 1) {
      const [vHead, ...rest] = parts;
      const vStems = getBasicVerbStems(vHead);
      for (const vs of vStems) {
        stems.add(`${vs} ${rest.join(' ')}`);
        stems.add(vs);
      }
      continue;
    }

    const p = (pos || '').toLowerCase();
    if (p.includes('verb')) {
      getBasicVerbStems(base).forEach(s => stems.add(s));
    } else if (p.includes('noun')) {
      getBasicNounStems(base).forEach(s => stems.add(s));
    } else if (p.includes('adjective')) {
      getBasicAdjStems(base).forEach(s => stems.add(s));
    } else if (p.includes('adverb')) {
      stems.add(base);
    }
  }

  return Array.from(stems);
}

function getBasicVerbStems(verb) {
  const s = new Set([verb]);
  if (verb.endsWith('y') && !/[aeiou]y$/.test(verb)) {
    s.add(verb.slice(0, -1) + 'ies');
  } else if (/(s|sh|ch|x|z)$/.test(verb)) {
    s.add(verb + 'es');
  } else {
    s.add(verb + 's');
  }

  if (verb.endsWith('e')) {
    s.add(verb + 'd');
  } else if (verb.endsWith('y') && !/[aeiou]y$/.test(verb)) {
    s.add(verb.slice(0, -1) + 'ied');
  } else if (/[bcdfghjklmnpqrstvwxyz][aeiou][bdfgklmnprstvz]$/.test(verb) && verb.length <= 5) {
    const last = verb.slice(-1);
    s.add(verb + last + 'ed');
  } else {
    s.add(verb + 'ed');
  }

  if (verb.endsWith('ie')) {
    s.add(verb.slice(0, -2) + 'ying');
  } else if (verb.endsWith('ee')) {
    s.add(verb + 'ing');
  } else if (verb.endsWith('e')) {
    s.add(verb.slice(0, -1) + 'ing');
  } else if (/[bcdfghjklmnpqrstvwxyz][aeiou][bdfgklmnprstvz]$/.test(verb) && verb.length <= 5) {
    const last = verb.slice(-1);
    s.add(verb + last + 'ing');
  } else {
    s.add(verb + 'ing');
  }

  return Array.from(s);
}

function getBasicNounStems(noun) {
  const s = new Set([noun]);
  if (noun.endsWith('y') && !/[aeiou]y$/.test(noun)) {
    s.add(noun.slice(0, -1) + 'ies');
  } else if (/(s|sh|ch|x|z)$/.test(noun)) {
    s.add(noun + 'es');
  } else {
    s.add(noun + 's');
  }
  return Array.from(s);
}

function getBasicAdjStems(adj) {
  const s = new Set([adj]);
  if (adj.endsWith('y')) {
    s.add(adj.slice(0, -1) + 'ier');
    s.add(adj.slice(0, -1) + 'iest');
    s.add(adj.slice(0, -1) + 'ily');
  } else if (adj.endsWith('e')) {
    s.add(adj + 'r');
    s.add(adj + 'st');
    s.add(adj + 'ly');
  } else {
    s.add(adj + 'er');
    s.add(adj + 'est');
    s.add(adj + 'ly');
  }
  return Array.from(s);
}

function sampleUnique(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

/**
 * Select exactly 9 words confined by:
 * - 3 Verbs
 * - 2 Nouns
 * - 2 Adjectives
 * - 2 Adverbs
 * Independent of topics.js.
 */
function getRandomVocabularySet(level = 'C1') {
  const isC2 = (level || '').toUpperCase() === 'C2';
  const pool = (isC2 ? VOCABULARY_BY_LEVEL.C2 : VOCABULARY_BY_LEVEL.C1) || VOCABULARY_LEXICON;

  const verbs = pool.filter(w => (w.pos || '').toLowerCase() === 'verb');
  const nouns = pool.filter(w => (w.pos || '').toLowerCase() === 'noun');
  const adjs = pool.filter(w => (w.pos || '').toLowerCase() === 'adjective');
  const advs = pool.filter(w => (w.pos || '').toLowerCase() === 'adverb');

  const allVerbs = VOCABULARY_LEXICON.filter(w => (w.pos || '').toLowerCase() === 'verb');
  const allNouns = VOCABULARY_LEXICON.filter(w => (w.pos || '').toLowerCase() === 'noun');
  const allAdjs = VOCABULARY_LEXICON.filter(w => (w.pos || '').toLowerCase() === 'adjective');
  const allAdvs = VOCABULARY_LEXICON.filter(w => (w.pos || '').toLowerCase() === 'adverb');

  const selectedVerbs = sampleUnique(verbs.length >= 3 ? verbs : allVerbs, 3);
  const selectedNouns = sampleUnique(nouns.length >= 3 ? nouns : allNouns, 3);
  const selectedAdvs = sampleUnique(advs.length >= 2 ? advs : allAdvs, 2);
  const selectedAdjs = sampleUnique(adjs.length >= 2 ? adjs : allAdjs, 2);

  // Paired 5-row by 2-column layout:
  // Column 1 (Left):  Verb 1, Verb 2, Verb 3, Adverb 1, Adverb 2
  // Column 2 (Right): Noun 1, Noun 2, Noun 3, Adjective 1, Adjective 2
  const selected10 = [
    selectedVerbs[0], selectedNouns[0], // Row 1: Verb 1 | Noun 1
    selectedVerbs[1], selectedNouns[1], // Row 2: Verb 2 | Noun 2
    selectedVerbs[2], selectedNouns[2], // Row 3: Verb 3 | Noun 3
    selectedAdvs[0],  selectedAdjs[0],  // Row 4: Adverb 1 | Adjective 1
    selectedAdvs[1],  selectedAdjs[1]   // Row 5: Adverb 2 | Adjective 2
  ];

  return selected10.map(item => ({
    ...item,
    word: item.headword,
    stems: generateWordStems(item.headword, item.pos)
  }));
}

/**
 * Reroll a single vocabulary word while strictly preserving its Part of Speech (POS).
 * If the user rerolls an adverb, it only draws another adverb;
 * verbs draw verbs, nouns draw nouns, adjectives draw adjectives.
 * Excludes all current active headwords to prevent duplicates.
 *
 * @param {string} pos - Part of speech ('verb', 'noun', 'adjective', 'adverb')
 * @param {Array<string|object>} currentHeadwords - Currently active headwords to exclude
 * @param {string} level - 'C1' or 'C2'
 * @returns {object|null} New word object with stems and headword
 */
function getRandomSingleVocabularyWord(pos, currentHeadwords = [], level = 'C1') {
  const isC2 = (level || '').toUpperCase() === 'C2';
  const pool = (isC2 ? VOCABULARY_BY_LEVEL.C2 : VOCABULARY_BY_LEVEL.C1) || VOCABULARY_LEXICON;
  const targetPos = (pos || '').toLowerCase().trim();

  // Filter candidates strictly matching Part of Speech in current level pool
  let candidates = pool.filter(w => (w.pos || '').toLowerCase() === targetPos);
  if (candidates.length === 0) {
    // Graceful fallback to whole lexicon if current level pool has none
    candidates = VOCABULARY_LEXICON.filter(w => (w.pos || '').toLowerCase() === targetPos);
  }

  // Build exclusion set from currently active words
  const excludeSet = new Set(
    (currentHeadwords || []).map(item => {
      if (!item) return '';
      if (typeof item === 'string') return item.toLowerCase().trim();
      return (item.headword || item.word || '').toLowerCase().trim();
    }).filter(Boolean)
  );

  // Available candidates excluding active set
  const available = candidates.filter(w => !excludeSet.has((w.headword || '').toLowerCase().trim()));
  const chosenPool = available.length > 0 ? available : candidates;

  if (chosenPool.length === 0) return null;

  const item = chosenPool[Math.floor(Math.random() * chosenPool.length)];
  return {
    ...item,
    word: item.headword,
    stems: generateWordStems(item.headword, item.pos)
  };
}



  // ==========================================
  // 2. TOPICS & CEFR DATA
  // ==========================================
/**
 * FluentEdge — Topic-Generation Engine
 * Architecture: SUBJECT x THEME x TENSION x PARAMETERS x PROMPT_TYPE -> WRITING TASK
 *
 * complexity: 1 = Easy (B2/C1 accessible), 2 = Medium (C1), 3 = Hard (C1/C2)
 * keywords[]: terms used for topic-adherence enforcement (client-side, no API)
 */

// =============================================================================
// 1. SUBJECTS
// =============================================================================
const MAIN_SUBJECTS = [

  // ── EASY (complexity: 1) ─────────────────────────────────────────────────

  {
    id: 'social-media-daily',
    name: 'Social Media & Daily Life',
    shortName: 'Social Media',
    domain: 'Digital Sociology',
    complexity: 1,
    keywords: ['social media', 'platform', 'post', 'share', 'online', 'content',
      'feed', 'scroll', 'follower', 'profile', 'digital', 'network', 'app',
      'instagram', 'twitter', 'tiktok', 'facebook', 'interact'],
    compatibleThemes: ['addiction', 'psychological-health', 'identity',
      'society', 'civil-liberties', 'truth-integrity', 'corporate-power']
  },
  {
    id: 'remote-work',
    name: 'Remote Work & Technology',
    shortName: 'Remote Work',
    domain: 'Labour & Technology',
    complexity: 1,
    keywords: ['remote work', 'work from home', 'flexible', 'video call', 'digital',
      'virtual', 'home office', 'collaboration', 'productivity', 'telework',
      'hybrid', 'online meeting', 'workplace', 'commute'],
    compatibleThemes: ['autonomy', 'psychological-health', 'economics',
      'society', 'identity', 'corporate-power']
  },
  {
    id: 'sports-competition',
    name: 'Sports, Competition & Teamwork',
    shortName: 'Sports',
    domain: 'Sport & Sociology',
    complexity: 1,
    keywords: ['sport', 'competition', 'athlete', 'team', 'fitness', 'training',
      'champion', 'coach', 'performance', 'win', 'lose', 'fair play', 'physical',
      'tournament', 'game', 'player', 'exercise'],
    compatibleThemes: ['identity', 'ethics', 'equity', 'society',
      'psychological-health', 'autonomy']
  },
  {
    id: 'travel-exchange',
    name: 'Travel & Cultural Exchange',
    shortName: 'Travel',
    domain: 'Tourism & Anthropology',
    complexity: 1,
    keywords: ['travel', 'tourism', 'culture', 'exchange', 'destination',
      'abroad', 'experience', 'foreign', 'visit', 'tourist', 'trip', 'journey',
      'local', 'language', 'customs', 'tradition'],
    compatibleThemes: ['cultural-preservation', 'identity', 'society',
      'environment', 'economics', 'equity']
  },
  {
    id: 'healthy-lifestyle',
    name: 'Healthy Lifestyle & Well-Being',
    shortName: 'Healthy Living',
    domain: 'Health & Sociology',
    complexity: 1,
    keywords: ['health', 'diet', 'exercise', 'well-being', 'nutrition',
      'lifestyle', 'fitness', 'mental health', 'balance', 'sleep', 'stress',
      'physical', 'food', 'activity', 'habit', 'wellness'],
    compatibleThemes: ['psychological-health', 'autonomy', 'society',
      'identity', 'equity', 'economics']
  },
  {
    id: 'environmental-habits',
    name: 'Environmental Habits & Sustainability',
    shortName: 'Green Habits',
    domain: 'Ecology & Consumer Behaviour',
    complexity: 1,
    keywords: ['recycling', 'reduce', 'reuse', 'waste', 'environment',
      'green', 'sustainable', 'plastic', 'carbon', 'footprint', 'eco',
      'habit', 'pollution', 'energy', 'clean', 'nature'],
    compatibleThemes: ['environment', 'intergenerational-justice', 'society',
      'autonomy', 'corporate-power', 'identity']
  },
  {
    id: 'reading-digital',
    name: 'Reading Habits & Digital Media',
    shortName: 'Reading & Media',
    domain: 'Education & Digital Culture',
    complexity: 1,
    keywords: ['reading', 'book', 'digital', 'media', 'literacy', 'screen',
      'text', 'story', 'knowledge', 'e-book', 'print', 'attention', 'information',
      'library', 'publish', 'author'],
    compatibleThemes: ['truth-integrity', 'identity', 'society', 'autonomy',
      'psychological-health', 'cultural-preservation']
  },
  {
    id: 'volunteering',
    name: 'Volunteering & Community Service',
    shortName: 'Volunteering',
    domain: 'Sociology & Civil Society',
    complexity: 1,
    keywords: ['volunteer', 'community', 'service', 'charity', 'donation',
      'nonprofit', 'help', 'social', 'civic', 'engagement', 'contribution',
      'solidarity', 'local', 'welfare', 'support'],
    compatibleThemes: ['society', 'equity', 'identity', 'ethics',
      'autonomy', 'trust']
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
      'psychological', 'burnout', 'resilience', 'awareness', 'treatment'],
    compatibleThemes: ['psychological-health', 'equity', 'society',
      'identity', 'governance', 'corporate-power', 'addiction']
  },
  {
    id: 'urban-transportation',
    name: 'Urban Transportation & Mobility',
    shortName: 'Urban Mobility',
    domain: 'Urban Planning & Policy',
    complexity: 2,
    keywords: ['transport', 'traffic', 'commute', 'public transport', 'urban',
      'mobility', 'infrastructure', 'congestion', 'electric vehicle', 'bus',
      'metro', 'cycling', 'pedestrian', 'car', 'road', 'emissions', 'city'],
    compatibleThemes: ['environment', 'equity', 'governance', 'economics',
      'intergenerational-justice', 'corporate-power']
  },
  {
    id: 'healthcare-access',
    name: 'Healthcare Access & Inequality',
    shortName: 'Healthcare',
    domain: 'Public Health & Social Policy',
    complexity: 2,
    keywords: ['healthcare', 'access', 'inequality', 'insurance', 'treatment',
      'patient', 'hospital', 'public health', 'universal', 'system', 'doctor',
      'medicine', 'private', 'funding', 'policy', 'preventive'],
    compatibleThemes: ['equity', 'governance', 'corporate-power', 'economics',
      'intergenerational-justice', 'oversight', 'trust']
  },
  {
    id: 'immigration-integration',
    name: 'Immigration & Social Integration',
    shortName: 'Immigration',
    domain: 'Political Sociology & Policy',
    complexity: 2,
    keywords: ['immigration', 'migrant', 'integration', 'refugee', 'border',
      'asylum', 'diversity', 'community', 'host country', 'cultural', 'identity',
      'policy', 'population', 'citizenship', 'minority', 'foreign'],
    compatibleThemes: ['cultural-preservation', 'identity', 'equity', 'society',
      'governance', 'civil-liberties', 'trust']
  },
  {
    id: 'food-security',
    name: 'Food Security & Modern Agriculture',
    shortName: 'Food Security',
    domain: 'Agriculture & Global Policy',
    complexity: 2,
    keywords: ['food security', 'agriculture', 'farming', 'crop', 'hunger',
      'supply chain', 'production', 'distribution', 'drought', 'soil', 'organic',
      'food system', 'pesticide', 'yield', 'nutrition', 'arable'],
    compatibleThemes: ['environment', 'equity', 'intergenerational-justice',
      'governance', 'corporate-power', 'economics', 'oversight']
  },
  {
    id: 'digital-privacy',
    name: 'Digital Privacy & Personal Data',
    shortName: 'Digital Privacy',
    domain: 'Technology & Civil Liberties',
    complexity: 2,
    keywords: ['privacy', 'data', 'personal information', 'tracking', 'consent',
      'breach', 'protection', 'cookie', 'collection', 'surveillance', 'profile',
      'regulation', 'GDPR', 'digital rights', 'platform', 'user data'],
    compatibleThemes: ['civil-liberties', 'oversight', 'trust', 'corporate-power',
      'governance', 'autonomy', 'truth-integrity']
  },
  {
    id: 'gender-equality',
    name: 'Gender Equality & the Workplace',
    shortName: 'Gender Equality',
    domain: 'Gender Studies & Labour Policy',
    complexity: 2,
    keywords: ['gender equality', 'gender', 'workplace', 'discrimination',
      'diversity', 'inclusion', 'pay gap', 'opportunity', 'representation',
      'female', 'male', 'bias', 'sexism', 'leadership', 'career', 'policy'],
    compatibleThemes: ['equity', 'identity', 'ethics', 'governance',
      'corporate-power', 'society', 'autonomy']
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
      'cultural site', 'revenue'],
    compatibleThemes: ['cultural-preservation', 'environment', 'economics',
      'equity', 'governance', 'intergenerational-justice', 'identity']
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
      'decision-making', 'bias', 'language model', 'predictive', 'cognitive'],
    compatibleThemes: ['autonomy', 'ethics', 'oversight', 'equity', 'identity',
      'corporate-power', 'governance', 'psychological-health', 'economics']
  },
  {
    id: 'algorithms',
    name: 'Algorithmic & Automated Systems',
    shortName: 'Algorithms',
    domain: 'Computer Science & Society',
    complexity: 3,
    keywords: ['algorithm', 'automated', 'recommendation', 'filter bubble',
      'amplification', 'ranking', 'curation', 'system', 'platform', 'data',
      'profiling', 'output', 'black box', 'decision', 'bias', 'targeted'],
    compatibleThemes: ['oversight', 'ethics', 'equity', 'governance',
      'corporate-power', 'psychological-health', 'addiction', 'truth-integrity',
      'civil-liberties']
  },
  {
    id: 'biotechnology',
    name: 'Biotechnology & Genetic Engineering',
    shortName: 'Biotechnology',
    domain: 'Bioethics & Medicine',
    complexity: 3,
    keywords: ['biotechnology', 'genetics', 'genetic engineering', 'gene editing',
      'CRISPR', 'genome', 'DNA', 'biomedical', 'hereditary', 'modification',
      'cloning', 'embryo', 'therapy', 'bioethics', 'organism'],
    compatibleThemes: ['ethics', 'equity', 'identity', 'autonomy', 'governance',
      'intergenerational-justice', 'corporate-power', 'oversight']
  },
  {
    id: 'mass-surveillance',
    name: 'Mass Surveillance & Digital Privacy',
    shortName: 'Surveillance',
    domain: 'Civil Liberties & Politics',
    complexity: 3,
    keywords: ['surveillance', 'monitoring', 'facial recognition', 'CCTV',
      'data collection', 'state', 'tracking', 'metadata', 'privacy', 'security',
      'intelligence', 'biometric', 'profiling', 'spying', 'control'],
    compatibleThemes: ['civil-liberties', 'autonomy', 'governance', 'oversight',
      'trust', 'ethics', 'corporate-power', 'truth-integrity']
  },
  {
    id: 'climate-transition',
    name: 'Climate Transition & Renewable Energy',
    shortName: 'Climate Policy',
    domain: 'Ecology & Global Governance',
    complexity: 3,
    keywords: ['climate', 'renewable energy', 'carbon', 'emissions', 'fossil fuel',
      'net zero', 'transition', 'decarbonisation', 'solar', 'wind', 'green energy',
      'warming', 'Paris Agreement', 'policy', 'ecological', 'temperature'],
    compatibleThemes: ['intergenerational-justice', 'governance', 'equity',
      'corporate-power', 'economics', 'oversight', 'environment']
  },
  {
    id: 'sustainable-urbanism',
    name: 'Sustainable Megacities & Urbanism',
    shortName: 'Urbanism',
    domain: 'Architecture & Sociology',
    complexity: 3,
    keywords: ['urbanism', 'megacity', 'urban planning', 'smart city', 'housing',
      'density', 'zoning', 'gentrification', 'infrastructure', 'sustainability',
      'metropolitan', 'land use', 'mixed use', 'municipal', 'sprawl'],
    compatibleThemes: ['environment', 'equity', 'governance', 'economics',
      'intergenerational-justice', 'identity', 'psychological-health']
  },
  {
    id: 'higher-education',
    name: 'Higher Education & Academic Commodification',
    shortName: 'Academia',
    domain: 'Education & Economics',
    complexity: 3,
    keywords: ['higher education', 'university', 'tuition', 'academic', 'degree',
      'commodification', 'student debt', 'credential', 'research', 'faculty',
      'access', 'institutional', 'scholarship', 'knowledge economy', 'campus'],
    compatibleThemes: ['equity', 'corporate-power', 'economics', 'autonomy',
      'truth-integrity', 'identity', 'governance']
  },
  {
    id: 'globalization',
    name: 'Globalization & Cultural Identity',
    shortName: 'Globalization',
    domain: 'Geopolitics & Anthropology',
    complexity: 3,
    keywords: ['globalisation', 'globalization', 'cultural identity', 'homogenisation',
      'trade', 'multinational', 'westernization', 'sovereignty', 'cultural exchange',
      'economic integration', 'migration', 'interdependence', 'diaspora'],
    compatibleThemes: ['cultural-preservation', 'identity', 'equity', 'governance',
      'economics', 'truth-integrity', 'intergenerational-justice']
  },
  {
    id: 'workforce-automation',
    name: 'Workforce Automation & the Future of Labour',
    shortName: 'Automation',
    domain: 'Labour Economics & Policy',
    complexity: 3,
    keywords: ['workforce automation', 'automation', 'labour', 'job displacement',
      'robot', 'manufacturing', 'reskilling', 'unemployment', 'technology',
      'productivity', 'gig economy', 'task', 'human capital', 'disruption'],
    compatibleThemes: ['economics', 'equity', 'psychological-health', 'identity',
      'governance', 'corporate-power', 'autonomy']
  },
  {
    id: 'neurotechnology',
    name: 'Neurotechnology & Cognitive Enhancement',
    shortName: 'Neurotechnology',
    domain: 'Neuroscience & Philosophy',
    complexity: 3,
    keywords: ['neurotechnology', 'brain', 'cognitive enhancement', 'implant',
      'brain-computer interface', 'neural', 'nootropic', 'consciousness',
      'mental augmentation', 'cognition', 'memory', 'neuroscience', 'chip'],
    compatibleThemes: ['identity', 'ethics', 'equity', 'autonomy',
      'corporate-power', 'oversight', 'psychological-health']
  },
  {
    id: 'media-monopolies',
    name: 'Media Monopolies & Disinformation',
    shortName: 'Media',
    domain: 'Media, Politics & Epistemology',
    complexity: 3,
    keywords: ['media monopoly', 'disinformation', 'misinformation', 'fake news',
      'propaganda', 'ownership', 'editorial', 'journalism', 'bias', 'narrative',
      'platform', 'echo chamber', 'censorship', 'press freedom', 'broadcasting'],
    compatibleThemes: ['truth-integrity', 'governance', 'corporate-power',
      'civil-liberties', 'addiction', 'psychological-health', 'equity']
  },
  {
    id: 'circular-economy',
    name: 'The Circular Economy & Consumerism',
    shortName: 'Circular Economy',
    domain: 'Economics & Sustainability',
    complexity: 3,
    keywords: ['circular economy', 'consumerism', 'waste', 'reuse', 'recycle',
      'product lifecycle', 'linear economy', 'manufacturing', 'disposable',
      'sustainable production', 'supply chain', 'material', 'cradle-to-cradle'],
    compatibleThemes: ['environment', 'corporate-power', 'economics', 'equity',
      'intergenerational-justice', 'governance', 'identity']
  },
  {
    id: 'space-exploration',
    name: 'Space Exploration & Resource Exploitation',
    shortName: 'Space Policy',
    domain: 'Science & International Law',
    complexity: 3,
    keywords: ['space exploration', 'space', 'satellite', 'asteroid', 'resource',
      'colonisation', 'NASA', 'private spaceflight', 'Outer Space Treaty', 'orbit',
      'Moon', 'Mars', 'telescope', 'launch', 'interplanetary'],
    compatibleThemes: ['governance', 'equity', 'intergenerational-justice',
      'corporate-power', 'ethics', 'environment', 'oversight']
  },
  {
    id: 'demographic-shifts',
    name: 'Demographic Ageing & Social Welfare',
    shortName: 'Demographics',
    domain: 'Demography & Public Health',
    complexity: 3,
    keywords: ['demographic', 'ageing', 'elderly', 'pension', 'birth rate',
      'fertility', 'social welfare', 'healthcare', 'retirement', 'dependency ratio',
      'longevity', 'geriatric', 'workforce', 'generational', 'immigration'],
    compatibleThemes: ['intergenerational-justice', 'equity', 'governance',
      'economics', 'identity', 'psychological-health', 'autonomy']
  },
  {
    id: 'epistemic-authority',
    name: 'Epistemic Authority & Scientific Consensus',
    shortName: 'Epistemology',
    domain: 'Philosophy of Science',
    complexity: 3,
    keywords: ['epistemic', 'scientific consensus', 'knowledge', 'authority',
      'denial', 'post-truth', 'evidence', 'expert', 'science', 'empirical',
      'credibility', 'misinformation', 'peer review', 'discourse', 'inquiry'],
    compatibleThemes: ['truth-integrity', 'governance', 'trust', 'oversight',
      'civil-liberties', 'identity', 'ethics']
  },
  {
    id: 'social-platforms',
    name: 'Social Media Architectures & Public Discourse',
    shortName: 'Social Platforms',
    domain: 'Digital Sociology',
    complexity: 3,
    keywords: ['social media architecture', 'platform design', 'engagement',
      'virality', 'public discourse', 'moderation', 'algorithm', 'hate speech',
      'amplification', 'content policy', 'user behaviour', 'network effect'],
    compatibleThemes: ['addiction', 'psychological-health', 'truth-integrity',
      'governance', 'civil-liberties', 'corporate-power', 'identity', 'equity']
  },
  {
    id: 'autonomous-weapons',
    name: 'Autonomous Weaponry & Modern Warfare',
    shortName: 'Autonomous Weapons',
    domain: 'Military Ethics & Geopolitics',
    complexity: 3,
    keywords: ['autonomous weapon', 'drone', 'lethal autonomous', 'military AI',
      'warfare', 'international law', 'targeting', 'accountability', 'robot',
      'combat', 'armed conflict', 'treaty', 'geopolitics', 'security'],
    compatibleThemes: ['ethics', 'governance', 'oversight', 'autonomy',
      'intergenerational-justice', 'civil-liberties', 'equity']
  },
  {
    id: 'synthetic-biology',
    name: 'Synthetic Biology & Ecological Intervention',
    shortName: 'Synthetic Biology',
    domain: 'Genetics & Ecology',
    complexity: 3,
    keywords: ['synthetic biology', 'gene drive', 'engineered organism', 'ecosystem',
      'biological', 'intervention', 'microorganism', 'pathogen', 'biodiversity',
      'ecological engineering', 'lab-grown', 'biosafety', 'release'],
    compatibleThemes: ['environment', 'ethics', 'intergenerational-justice',
      'oversight', 'corporate-power', 'equity', 'governance']
  },
  {
    id: 'financialization',
    name: 'Financialization & Global Wealth Disparity',
    shortName: 'Financial Markets',
    domain: 'Macroeconomics & Social Justice',
    complexity: 3,
    keywords: ['financialization', 'wealth disparity', 'inequality', 'capital',
      'stock market', 'asset', 'hedge fund', 'fiscal policy', 'tax avoidance',
      'offshore', 'speculation', 'monetary policy', 'redistribution', 'poverty'],
    compatibleThemes: ['equity', 'governance', 'corporate-power', 'economics',
      'civil-liberties', 'intergenerational-justice', 'oversight']
  },
  {
    id: 'transhumanism',
    name: 'Transhumanism & Human Augmentation',
    shortName: 'Transhumanism',
    domain: 'Philosophy & Future Studies',
    complexity: 3,
    keywords: ['transhumanism', 'augmentation', 'enhancement', 'posthuman',
      'cyborg', 'longevity', 'biohacking', 'singularity', 'implant',
      'human potential', 'cognitive', 'physical enhancement', 'ethical'],
    compatibleThemes: ['identity', 'ethics', 'equity', 'autonomy', 'governance',
      'corporate-power', 'intergenerational-justice']
  }
];

// =============================================================================
// 2. THEMES (Analytical Lenses)
// =============================================================================
const SUB_THEMES = [

  // ── EASY themes (complexity: 1) ──────────────────────────────────────────

  {
    id: 'personal-growth',
    name: 'Personal Growth & Self-Improvement',
    shortName: 'Personal Growth',
    complexity: 1,
    lens: 'How does this subject shape individual growth, self-development and aspiration?',
    keywords: ['growth', 'improvement', 'learn', 'develop', 'achieve', 'goal',
      'progress', 'motivation', 'skill', 'potential', 'self-discipline', 'ambition']
  },
  {
    id: 'community',
    name: 'Community & Belonging',
    shortName: 'Community',
    complexity: 1,
    lens: 'How does this subject affect the sense of belonging and social connection?',
    keywords: ['community', 'belong', 'connect', 'social', 'together', 'support',
      'local', 'group', 'inclusion', 'shared', 'bond', 'neighbourhood', 'cohesion']
  },
  {
    id: 'creativity',
    name: 'Creativity & Innovation',
    shortName: 'Creativity',
    complexity: 1,
    lens: 'Does this subject nurture or constrain human creativity and originality?',
    keywords: ['creative', 'innovation', 'idea', 'imagination', 'design', 'art',
      'invent', 'original', 'novel', 'experiment', 'expression', 'inspiration']
  },
  {
    id: 'family-relationships',
    name: 'Family & Social Relationships',
    shortName: 'Relationships',
    complexity: 1,
    lens: 'How does this subject influence family structures and interpersonal bonds?',
    keywords: ['family', 'relationship', 'friend', 'connection', 'communication',
      'bond', 'parent', 'support', 'interact', 'social', 'partner', 'household']
  },

  // ── MEDIUM themes (complexity: 2) ─────────────────────────────────────────

  {
    id: 'public-health',
    name: 'Public Health & Social Responsibility',
    shortName: 'Public Health',
    complexity: 2,
    lens: 'What public health dimensions and responsibilities arise from this subject?',
    keywords: ['public health', 'prevention', 'awareness', 'community health',
      'policy', 'disease', 'well-being', 'sanitation', 'campaign', 'responsibility',
      'vaccination', 'screening', 'healthcare system', 'epidemic']
  },
  {
    id: 'education-access',
    name: 'Education Policy & Access',
    shortName: 'Education Access',
    complexity: 2,
    lens: 'How does this subject affect access to quality education and knowledge?',
    keywords: ['education', 'policy', 'access', 'school', 'curriculum', 'reform',
      'inequality', 'funding', 'teacher', 'learning', 'literacy', 'student', 'class']
  },
  {
    id: 'media-influence',
    name: 'Media Influence & Information Consumption',
    shortName: 'Media Influence',
    complexity: 2,
    lens: 'How does this subject shape or distort the information people consume?',
    keywords: ['media', 'influence', 'consumption', 'audience', 'narrative',
      'representation', 'broadcast', 'journalism', 'news', 'source', 'frame',
      'opinion', 'public', 'disinformation', 'press']
  },
  {
    id: 'migration-diversity',
    name: 'Migration & Social Diversity',
    shortName: 'Migration & Diversity',
    complexity: 2,
    lens: 'How does this subject shape the composition and cohesion of diverse societies?',
    keywords: ['migration', 'diversity', 'inclusion', 'multicultural', 'integration',
      'background', 'minority', 'ethnic', 'cultural', 'community', 'refugee',
      'immigrant', 'host', 'belonging', 'discrimination']
  },

  // ── HARD themes (complexity: 3) — ORIGINAL 18 ───────────────────────────

  {
    id: 'autonomy',
    name: 'Individual Autonomy & Free Will',
    shortName: 'Autonomy',
    complexity: 3,
    lens: 'To what degree does this subject constrain or enable personal agency?',
    keywords: ['autonomy', 'agency', 'free will', 'self-determination', 'choice',
      'control', 'freedom', 'independence', 'voluntary', 'consent', 'rational',
      'paternalism', 'coercion', 'liberty', 'personal']
  },
  {
    id: 'ethics',
    name: 'Ethics & Accountability',
    shortName: 'Ethics',
    complexity: 3,
    lens: 'What ethical obligations arise from this subject, and who is accountable?',
    keywords: ['ethics', 'accountability', 'moral', 'obligation', 'responsibility',
      'harm', 'principle', 'duty', 'virtue', 'utilitarian', 'justice', 'wrong',
      'right', 'deontological', 'consequentialist', 'normative']
  },
  {
    id: 'equity',
    name: 'Social Equity & Systemic Inequality',
    shortName: 'Equity',
    complexity: 3,
    lens: 'How does this subject distribute benefits and harms across social groups?',
    keywords: ['equity', 'inequality', 'systemic', 'disparity', 'privilege',
      'marginalised', 'class', 'race', 'disadvantaged', 'redistribution',
      'opportunity', 'fairness', 'structural', 'bias', 'underrepresented']
  },
  {
    id: 'governance',
    name: 'Democratic Governance & Institutional Trust',
    shortName: 'Governance',
    complexity: 3,
    lens: 'How does this subject challenge or reinforce democratic institutions?',
    keywords: ['governance', 'democracy', 'institution', 'regulation', 'policy',
      'law', 'parliament', 'accountability', 'political', 'authority',
      'legislation', 'sovereignty', 'public sector', 'rule of law', 'power']
  },
  {
    id: 'economics',
    name: 'Economic Displacement & Labour',
    shortName: 'Economics',
    complexity: 3,
    lens: 'What are the economic incentives, costs, and distributional effects?',
    keywords: ['economic', 'labour', 'market', 'wage', 'income', 'capital',
      'productivity', 'growth', 'recession', 'fiscal', 'inequality', 'supply',
      'demand', 'employment', 'trade', 'monetary', 'GDP', 'investment']
  },
  {
    id: 'identity',
    name: 'Human Identity & Existential Meaning',
    shortName: 'Identity',
    complexity: 3,
    lens: 'Does this subject threaten or enrich what it means to be human?',
    keywords: ['identity', 'existential', 'meaning', 'self', 'human', 'consciousness',
      'personhood', 'dignity', 'authentic', 'cultural', 'belonging', 'narrative',
      'sense of self', 'ontological', 'subjective']
  },
  {
    id: 'environment',
    name: 'Environmental Resilience & Ecology',
    shortName: 'Environment',
    complexity: 3,
    lens: 'What are the ecological consequences, short- and long-term?',
    keywords: ['environment', 'ecological', 'biodiversity', 'ecosystem', 'climate',
      'species', 'habitat', 'pollution', 'carbon', 'deforestation', 'ocean',
      'resilience', 'natural resource', 'sustainability', 'biosphere']
  },
  {
    id: 'intergenerational-justice',
    name: 'Intergenerational Justice & Future Heritage',
    shortName: 'Future Justice',
    complexity: 3,
    lens: 'What obligations do present decisions impose on future generations?',
    keywords: ['intergenerational', 'future generation', 'legacy', 'heritage',
      'long-term', 'posterity', 'sustainability', 'irreversible', 'obligation',
      'inheritance', 'children', 'century', 'future', 'enduring', 'stewardship']
  },
  {
    id: 'oversight',
    name: 'Regulatory Oversight & Algorithmic Transparency',
    shortName: 'Oversight',
    complexity: 3,
    lens: 'Who regulates this subject, and are current frameworks adequate?',
    keywords: ['oversight', 'regulation', 'transparency', 'accountability',
      'framework', 'audit', 'compliance', 'regulator', 'enforce', 'watchdog',
      'inspect', 'standard', 'guideline', 'mechanism', 'self-regulation']
  },
  {
    id: 'cultural-preservation',
    name: 'Cultural Preservation & Linguistic Diversity',
    shortName: 'Cultural Heritage',
    complexity: 3,
    lens: 'How does this subject affect minority cultures, languages, and local identities?',
    keywords: ['cultural preservation', 'heritage', 'linguistic', 'diversity',
      'minority', 'indigenous', 'language', 'tradition', 'intangible heritage',
      'extinction', 'assimilation', 'homogenisation', 'dialect', 'folklore']
  },
  {
    id: 'corporate-power',
    name: 'Corporate Power & Commercial Monopoly',
    shortName: 'Corporate Power',
    complexity: 3,
    lens: 'To what extent do private commercial interests shape this subject?',
    keywords: ['corporate power', 'monopoly', 'corporation', 'profit', 'shareholder',
      'market dominance', 'lobbying', 'commercial', 'privatisation', 'CEO',
      'accountability', 'big tech', 'antitrust', 'rent-seeking', 'market power']
  },
  {
    id: 'psychological-health',
    name: 'Psychological Well-Being & Mental Health',
    shortName: 'Mental Well-Being',
    complexity: 3,
    lens: 'What are the measurable effects on cognitive and emotional well-being?',
    keywords: ['psychological', 'mental health', 'well-being', 'anxiety', 'stress',
      'cognitive', 'emotional', 'depression', 'trauma', 'burnout', 'mindfulness',
      'therapeutic', 'resilience', 'distress', 'psychiatric', 'wellbeing']
  },
  {
    id: 'civil-liberties',
    name: 'Civil Liberties & State Authority',
    shortName: 'Civil Liberties',
    complexity: 3,
    lens: 'How does this subject affect freedom of expression, movement, or privacy?',
    keywords: ['civil liberties', 'free speech', 'freedom', 'rights', 'privacy',
      'censorship', 'state power', 'authoritarian', 'protest', 'surveillance',
      'constitutional', 'democratic', 'expression', 'assembly', 'liberty']
  },
  {
    id: 'truth-integrity',
    name: 'Epistemic Integrity & Post-Truth Discourse',
    shortName: 'Truth & Integrity',
    complexity: 3,
    lens: 'How does this subject affect the ability to access reliable information?',
    keywords: ['truth', 'integrity', 'epistemic', 'misinformation', 'disinformation',
      'fact', 'evidence', 'post-truth', 'credibility', 'source', 'verify',
      'accuracy', 'fake', 'propaganda', 'objective', 'narrative']
  },
  {
    id: 'addiction',
    name: 'Addiction & Behavioural Dependency',
    shortName: 'Behavioural Dependency',
    complexity: 3,
    lens: 'Does this subject exploit or create compulsive patterns of behaviour?',
    keywords: ['addiction', 'dependency', 'compulsive', 'behavioural', 'dopamine',
      'habit', 'withdrawal', 'craving', 'reward', 'compulsion', 'engagement',
      'hook', 'variable reward', 'relapse', 'desensitisation']
  },
  {
    id: 'trust',
    name: 'Public Trust & Institutional Legitimacy',
    shortName: 'Public Trust',
    complexity: 3,
    lens: 'How does this subject affect citizens\' confidence in institutions?',
    keywords: ['trust', 'legitimacy', 'credibility', 'institution', 'confidence',
      'public', 'scepticism', 'accountability', 'transparency', 'reliable',
      'faith', 'corruption', 'scandal', 'perception', 'social contract']
  },
  {
    id: 'morality',
    name: 'Morality & Moral Agency',
    shortName: 'Morality',
    complexity: 3,
    lens: 'What moral responsibilities does this subject generate, and can agents bear them?',
    keywords: ['morality', 'moral', 'agency', 'conscience', 'virtue', 'obligation',
      'ethical framework', 'right', 'wrong', 'duty', 'principle', 'norm',
      'value', 'sin', 'justification', 'moral reasoning']
  },
  {
    id: 'society',
    name: 'Society & Social Cohesion',
    shortName: 'Social Cohesion',
    complexity: 3,
    lens: 'How does this subject strengthen or fragment collective social bonds?',
    keywords: ['society', 'social cohesion', 'collective', 'fragmentation',
      'solidarity', 'polarisation', 'division', 'community', 'norms', 'shared',
      'social fabric', 'integration', 'belonging', 'trust', 'civic']
  }
];

// =============================================================================
// 3. TENSIONS
// =============================================================================
const TENSIONS = [
  {
    id: 'innovation-vs-regulation',
    name: 'Innovation vs Regulation',
    pole1: 'the pace of innovation',
    pole2: 'the need for regulatory constraint',
    compatibleThemes: ['oversight', 'governance', 'ethics', 'corporate-power', 'civil-liberties']
  },
  {
    id: 'individual-vs-collective',
    name: 'Individual Freedom vs Collective Welfare',
    pole1: 'individual freedom',
    pole2: 'collective social welfare',
    compatibleThemes: ['autonomy', 'civil-liberties', 'governance', 'ethics',
      'psychological-health', 'society', 'community']
  },
  {
    id: 'efficiency-vs-equity',
    name: 'Efficiency vs Equity',
    pole1: 'economic efficiency',
    pole2: 'equitable distribution of outcomes',
    compatibleThemes: ['equity', 'economics', 'governance', 'corporate-power', 'intergenerational-justice']
  },
  {
    id: 'convenience-vs-independence',
    name: 'Convenience vs Human Independence',
    pole1: 'the convenience it provides',
    pole2: 'the erosion of human independence it causes',
    compatibleThemes: ['autonomy', 'addiction', 'identity', 'psychological-health', 'personal-growth']
  },
  {
    id: 'progress-vs-heritage',
    name: 'Progress vs Preservation',
    pole1: 'the imperatives of progress',
    pole2: 'the preservation of cultural and natural heritage',
    compatibleThemes: ['cultural-preservation', 'environment', 'identity',
      'intergenerational-justice', 'society', 'community']
  },
  {
    id: 'transparency-vs-privacy',
    name: 'Transparency vs Privacy',
    pole1: 'greater public transparency',
    pole2: 'the right to individual privacy',
    compatibleThemes: ['civil-liberties', 'truth-integrity', 'oversight', 'governance', 'trust']
  },
  {
    id: 'growth-vs-sustainability',
    name: 'Economic Growth vs Ecological Sustainability',
    pole1: 'economic growth',
    pole2: 'long-term ecological sustainability',
    compatibleThemes: ['environment', 'intergenerational-justice', 'economics',
      'corporate-power', 'governance']
  },
  {
    id: 'national-vs-global',
    name: 'National Sovereignty vs Global Cooperation',
    pole1: 'national sovereignty and self-determination',
    pole2: 'the necessity of global governance frameworks',
    compatibleThemes: ['governance', 'equity', 'civil-liberties', 'intergenerational-justice',
      'environment', 'oversight']
  },
  {
    id: 'access-vs-quality',
    name: 'Democratisation vs Dilution of Standards',
    pole1: 'democratising access',
    pole2: 'maintaining rigorous standards',
    compatibleThemes: ['equity', 'identity', 'truth-integrity', 'economics',
      'cultural-preservation', 'education-access']
  },
  {
    id: 'human-vs-machine',
    name: 'Human Judgement vs Algorithmic Optimisation',
    pole1: 'human deliberation and contextual judgement',
    pole2: 'algorithmic speed and statistical optimisation',
    compatibleThemes: ['oversight', 'ethics', 'autonomy', 'trust', 'governance', 'morality']
  },
  {
    id: 'short-term-vs-long-term',
    name: 'Immediate Benefit vs Long-Term Consequences',
    pole1: 'short-term measurable benefits',
    pole2: 'the potential for long-term irreversible harm',
    compatibleThemes: ['intergenerational-justice', 'environment', 'ethics',
      'governance', 'corporate-power']
  },
  {
    id: 'security-vs-freedom',
    name: 'Security vs Freedom',
    pole1: 'collective security and risk mitigation',
    pole2: 'the protection of individual freedoms',
    compatibleThemes: ['civil-liberties', 'governance', 'oversight', 'trust', 'autonomy']
  },
  {
    id: 'tradition-vs-change',
    name: 'Tradition vs Change',
    pole1: 'preserving established traditions and values',
    pole2: 'embracing progressive social change',
    compatibleThemes: ['cultural-preservation', 'identity', 'society', 'family-relationships',
      'community', 'governance']
  },
  {
    id: 'local-vs-global',
    name: 'Local Identity vs Global Interconnection',
    pole1: 'the value of local identity and community',
    pole2: 'the benefits of global interconnection',
    compatibleThemes: ['cultural-preservation', 'community', 'identity', 'society',
      'economics', 'migration-diversity']
  }
];

// =============================================================================
// 4. SCOPES
// =============================================================================
const SCOPES = [
  { id: 'individual', label: 'at the individual level',  framing: 'for individual citizens' },
  { id: 'national',  label: 'at the national level',     framing: 'for nation-states' },
  { id: 'global',    label: 'at the global level',       framing: 'for the international community' },
  { id: 'sectoral',  label: 'within a specific sector',  framing: 'across professional and institutional domains' }
];

// =============================================================================
// 5. STAKEHOLDERS
// =============================================================================
const STAKEHOLDERS = [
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
const PROMPT_TYPES = [
  {
    id: 'to-what-extent',
    label: 'To What Extent',
    generate: function(subject, theme, tension, scope) {
      return 'To what extent does ' + tension.pole1 + ' associated with ' + subject.name +
        ' justify the risks it poses to ' + theme.shortName.toLowerCase() + ' ' + scope.framing + '?';
    }
  },
  {
    id: 'evaluate',
    label: 'Evaluate the Claim',
    generate: function(subject, theme, tension, scope) {
      return 'Evaluate the claim that ' + subject.name + ' ultimately undermines rather than advances ' +
        theme.shortName.toLowerCase() + ' ' + scope.label + '.';
    }
  },
  {
    id: 'argue-for-or-against',
    label: 'Argue For or Against',
    generate: function(subject, theme) {
      return 'Argue for or against the proposition that regulating ' + subject.name +
        ' is essential to preserving ' + theme.shortName.toLowerCase() + ' in contemporary society.';
    }
  },
  {
    id: 'discuss-both-sides',
    label: 'Discuss Both Sides',
    generate: function(subject, theme, tension) {
      return 'Discuss the view that ' + tension.pole1 + ' brought by ' + subject.name +
        ' must be balanced against ' + tension.pole2 + ', with particular regard to ' +
        theme.shortName.toLowerCase() + '.';
    }
  },
  {
    id: 'ethical-evaluation',
    label: 'Ethical Evaluation',
    generate: function(subject, theme, tension, scope, stakeholders) {
      var sh = _stk(stakeholders);
      return 'Critically assess the ethical responsibilities of ' + sh +
        ' in managing the relationship between ' + subject.name + ' and ' +
        theme.shortName.toLowerCase() + ' ' + scope.framing + '.';
    }
  },
  {
    id: 'comparative-analysis',
    label: 'Comparative Analysis',
    generate: function(subject, theme, tension) {
      return 'Compare the relative weight of ' + tension.pole1 + ' and ' + tension.pole2 +
        ' when evaluating the societal impact of ' + subject.name + ' on ' +
        theme.shortName.toLowerCase() + '.';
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
 * Checks whether an essay sufficiently addresses the obligatory topic.
 * All matching is purely client-side: case-insensitive word-boundary substring search.
 *
 * Thresholds:
 *   Subject  → at least 2 distinct keyword matches
 *   Theme 1  → at least 1 distinct keyword match
 *   Theme 2  → at least 1 distinct keyword match
 *
 * @param {string} essayText
 * @param {Object} topic  — full topic object from generateTopicFromTree / generateRandomTreeTopic
 * @returns {{ passes: boolean, subjectOk: boolean, theme1Ok: boolean, theme2Ok: boolean,
 *             subjectFound: string[], theme1Found: string[], theme2Found: string[],
 *             subjectNeeded: number, theme1Needed: number, theme2Needed: number,
 *             feedback: string }}
 */
function checkTopicAdherence(essayText, topic) {
  if (!essayText || !topic) {
    return {
      passes: false,
      subjectOk: false,
      theme1Ok: false,
      theme2Ok: false,
      subjectFound: [],
      theme1Found: [],
      theme2Found: [],
      subjectNeeded: 2,
      theme1Needed: 1,
      theme2Needed: 1,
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
      // For short words (<= 3 letters e.g. "AI", "car", "law"), require exact word boundary
      // For longer words / phrases, require leading word boundary so e.g. "algorithm" matches "algorithms"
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

  // Collect keywords including names and shortNames
  var subjectKeywords = (topic.mainSubject && topic.mainSubject.keywords) ? topic.mainSubject.keywords.slice() : [];
  if (topic.mainSubject && topic.mainSubject.name) subjectKeywords.push(topic.mainSubject.name);
  if (topic.mainSubject && topic.mainSubject.shortName && !subjectKeywords.includes(topic.mainSubject.shortName)) {
    subjectKeywords.push(topic.mainSubject.shortName);
  }

  var theme1Keywords = (topic.subTheme1 && topic.subTheme1.keywords) ? topic.subTheme1.keywords.slice() : [];
  if (topic.subTheme1 && topic.subTheme1.name) theme1Keywords.push(topic.subTheme1.name);
  if (topic.subTheme1 && topic.subTheme1.shortName && !theme1Keywords.includes(topic.subTheme1.shortName)) {
    theme1Keywords.push(topic.subTheme1.shortName);
  }

  var theme2Keywords = (topic.subTheme2 && topic.subTheme2.keywords) ? topic.subTheme2.keywords.slice() : [];
  if (topic.subTheme2 && topic.subTheme2.name) theme2Keywords.push(topic.subTheme2.name);
  if (topic.subTheme2 && topic.subTheme2.shortName && !theme2Keywords.includes(topic.subTheme2.shortName)) {
    theme2Keywords.push(topic.subTheme2.shortName);
  }

  var subjectFound = findKeywords(subjectKeywords);
  var theme1Found  = findKeywords(theme1Keywords);
  var theme2Found  = findKeywords(theme2Keywords);

  var SUBJECT_MIN = 2;
  var THEME_MIN   = 1;

  var subjectOk = subjectFound.length >= SUBJECT_MIN;
  var theme1Ok  = theme1Found.length  >= THEME_MIN;
  var theme2Ok  = theme2Found.length  >= THEME_MIN;
  var passes    = subjectOk && theme1Ok && theme2Ok;

  var parts = [];
  var sName = topic.mainSubject ? topic.mainSubject.shortName || topic.mainSubject.name : 'the subject';
  var t1Name = topic.subTheme1 ? topic.subTheme1.shortName || topic.subTheme1.name : 'Sub-theme 1';
  var t2Name = topic.subTheme2 ? topic.subTheme2.shortName || topic.subTheme2.name : 'Sub-theme 2';

  if (!subjectOk) {
    parts.push('address the root subject (' + sName + ' — at least ' + SUBJECT_MIN + ' core terms/concepts needed, currently ' + subjectFound.length + ')');
  }
  if (!theme1Ok) {
    parts.push('engage with ' + t1Name + ' (at least ' + THEME_MIN + ' thematic concept needed, currently ' + theme1Found.length + ')');
  }
  if (!theme2Ok) {
    parts.push('engage with ' + t2Name + ' (at least ' + THEME_MIN + ' thematic concept needed, currently ' + theme2Found.length + ')');
  }

  var feedback = passes
    ? 'Essay sufficiently addresses all required topic areas (' + sName + ' + ' + t1Name + ' & ' + t2Name + ').'
    : 'Your essay must ' + parts.join(', ') + ' to satisfy the Obligatory Focus requirement.';

  return {
    passes: passes,
    subjectOk: subjectOk,
    theme1Ok: theme1Ok,
    theme2Ok: theme2Ok,
    subjectFound: subjectFound,
    theme1Found: theme1Found,
    theme2Found: theme2Found,
    subjectNeeded: SUBJECT_MIN,
    theme1Needed: THEME_MIN,
    theme2Needed: THEME_MIN,
    subjectName: sName,
    theme1Name: t1Name,
    theme2Name: t2Name,
    feedback: feedback
  };
}

// =============================================================================
// 9. VALIDATION
// =============================================================================
function isCompatible(subject, theme) {
  if (!subject || !theme) return false;
  return subject.compatibleThemes.includes(theme.id);
}
function tensionCompatible(tension, theme) {
  if (!tension || !theme) return false;
  return tension.compatibleThemes.includes(theme.id);
}
function validateTopic(topic) {
  var errors = [];
  if (!topic.mainSubject)  errors.push('Missing mainSubject');
  if (!topic.subTheme1)    errors.push('Missing subTheme1');
  if (!topic.subTheme2)    errors.push('Missing subTheme2');
  if (!topic.tension)      errors.push('Missing tension');
  if (!topic.promptType)   errors.push('Missing promptType');
  if (!topic.scope)        errors.push('Missing scope');
  if (!topic.directive || topic.directive.trim().length < 20) errors.push('Directive too short');
  if (!topic.title || topic.title.trim().length < 5)          errors.push('Title too short');
  if (topic.mainSubject && topic.subTheme1 && !isCompatible(topic.mainSubject, topic.subTheme1)) {
    errors.push('Theme "' + topic.subTheme1.id + '" incompatible with subject "' + topic.mainSubject.id + '"');
  }
  if (topic.tension && topic.subTheme1 && !tensionCompatible(topic.tension, topic.subTheme1)) {
    errors.push('Tension "' + topic.tension.id + '" incompatible with theme "' + topic.subTheme1.id + '"');
  }
  return { valid: errors.length === 0, errors: errors };
}

// =============================================================================
// 10. COOLDOWN / REPETITION PREVENTION
// =============================================================================

const COOLDOWN_SIZE = 8;
const _recentCombos = [];

function _markUsed(subjectId, themeId) {
  _recentCombos.push(subjectId + '::' + themeId);
  if (_recentCombos.length > COOLDOWN_SIZE) _recentCombos.shift();
}

function _isOnCooldown(subjectId, themeId) {
  return _recentCombos.includes(subjectId + '::' + themeId);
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

function _buildTitle(subject, primaryTheme, secondaryTheme, tension) {
  var patterns = [
    function() { return subject.name + ': ' + primaryTheme.shortName + ' and ' + secondaryTheme.shortName; },
    function() { return subject.name + ', ' + primaryTheme.shortName + ' & the Tension of ' + tension.name; },
    function() { return primaryTheme.shortName + ' in the Age of ' + subject.name + ': The ' + tension.name + ' Debate'; },
    function() { return subject.name + ' and ' + primaryTheme.shortName + ': Implications for ' + secondaryTheme.shortName; },
    function() { return 'The ' + tension.name + ' Dilemma: ' + subject.name + ' through the Lens of ' + primaryTheme.shortName; }
  ];
  return _pick(patterns)();
}

// =============================================================================
// 12. CORE TOPIC GENERATOR (backward compatible)
// =============================================================================
function generateTopicFromTree(subject, primaryTheme, secondaryTheme, targetLevel, overrides) {
  targetLevel = targetLevel || 'C1';
  overrides   = overrides || {};

  var sub = (typeof subject === 'string')
    ? (MAIN_SUBJECTS.find(function(s) { return s.id === subject; }) || MAIN_SUBJECTS[0])
    : subject;
  var th1 = (typeof primaryTheme === 'string')
    ? (SUB_THEMES.find(function(t) { return t.id === primaryTheme; }) || SUB_THEMES[0])
    : primaryTheme;
  var th2 = (typeof secondaryTheme === 'string')
    ? (SUB_THEMES.find(function(t) { return t.id === secondaryTheme; }) || SUB_THEMES[1])
    : secondaryTheme;

  var tension = (overrides.tension && typeof overrides.tension === 'object')
    ? overrides.tension
    : (TENSIONS.find(function(t) { return t.compatibleThemes.includes(th1.id); }) || TENSIONS[0]);

  var scope         = overrides.scope       || SCOPES[1];
  var promptTypeObj = overrides.promptType  || PROMPT_TYPES[0];
  var stakeholders  = overrides.stakeholders || [STAKEHOLDERS[0], STAKEHOLDERS[1]];
  var profile       = DIFFICULTY_PROFILES[targetLevel] || DIFFICULTY_PROFILES.C1;

  var directive = overrides.customDirective
    || promptTypeObj.generate(sub, th1, tension, scope, stakeholders);

  var title = overrides.customTitle || _buildTitle(sub, th1, th2, tension);
  var id    = overrides.id || ('tree-' + sub.id + '-' + th1.id + '-' + th2.id);

  return {
    id: id,
    title: title,
    directive: directive,
    mainSubject: sub,
    subTheme1: th1,
    subTheme2: th2,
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
      themeId: th1.id,
      secondaryThemeId: th2.id,
      tensionId: tension.id,
      promptTypeId: promptTypeObj.id,
      scopeId: scope.id,
      stakeholderIds: stakeholders.map(function(s) { return s.id; }),
      targetLevel: targetLevel
    }
  };
}

// =============================================================================
// 13. FULLY RANDOMIZED TREE TOPIC
// =============================================================================
function generateRandomTreeTopic(targetLevel, excludeSubjectId, rng, difficultyTier) {
  targetLevel      = targetLevel || 'C1';
  excludeSubjectId = excludeSubjectId || null;
  rng              = rng || Math.random;

  var tier = null;
  if (difficultyTier === 1 || difficultyTier === '1' || difficultyTier === 'easy') tier = 1;
  else if (difficultyTier === 2 || difficultyTier === '2' || difficultyTier === 'medium') tier = 2;
  else if (difficultyTier === 3 || difficultyTier === '3' || difficultyTier === 'hard') tier = 3;

  var profile = DIFFICULTY_PROFILES[targetLevel] || DIFFICULTY_PROFILES.C1;
  var preferredComplexities = tier ? [tier] : (profile.preferredComplexities || [1, 2, 3]);

  // Step 1: pick subject (prefer selected tier or complexity appropriate for level, exclude last)
  var eligibleSubjects = MAIN_SUBJECTS.filter(function(s) {
    var notExcluded = s.id !== excludeSubjectId;
    return tier ? (notExcluded && s.complexity === tier) : notExcluded;
  });
  if (eligibleSubjects.length === 0) {
    eligibleSubjects = MAIN_SUBJECTS.filter(function(s) { return s.id !== excludeSubjectId; });
  }
  var subject = _weightedPick(
    eligibleSubjects,
    function(s) { return preferredComplexities.includes(s.complexity) ? 2 : 1; },
    rng
  );

  // Step 2: pick primary theme (cooldown-aware, compatible)
  var compatibleThemeIds = subject.compatibleThemes;
  var eligibleThemes = SUB_THEMES.filter(function(t) {
    var match = compatibleThemeIds.includes(t.id) && !_isOnCooldown(subject.id, t.id);
    return tier ? (match && t.complexity === tier) : match;
  });
  if (eligibleThemes.length === 0) {
    eligibleThemes = SUB_THEMES.filter(function(t) {
      return compatibleThemeIds.includes(t.id) && !_isOnCooldown(subject.id, t.id);
    });
  }
  if (eligibleThemes.length === 0) {
    eligibleThemes = SUB_THEMES.filter(function(t) { return compatibleThemeIds.includes(t.id); });
  }

  var C2_PREFERRED = { 'ethics': true, 'oversight': true, 'identity': true,
    'truth-integrity': true, 'morality': true, 'autonomy': true };
  var primaryTheme = _weightedPick(
    eligibleThemes,
    function(t) {
      var levelBoost = (targetLevel === 'C2' && C2_PREFERRED[t.id]) ? 2 : 1;
      var complexBoost = preferredComplexities.includes(t.complexity) ? 2 : 1;
      return levelBoost * complexBoost;
    },
    rng
  );
  _markUsed(subject.id, primaryTheme.id);

  // Step 3: secondary theme
  var secondaryCandidates = SUB_THEMES.filter(function(t) {
    var match = t.id !== primaryTheme.id && compatibleThemeIds.includes(t.id);
    return tier ? (match && t.complexity === tier) : match;
  });
  if (secondaryCandidates.length === 0) {
    secondaryCandidates = SUB_THEMES.filter(function(t) {
      return t.id !== primaryTheme.id && compatibleThemeIds.includes(t.id);
    });
  }
  var secondaryTheme = secondaryCandidates.length > 0
    ? _pick(secondaryCandidates, rng)
    : _pick(SUB_THEMES.filter(function(t) { return t.id !== primaryTheme.id; }), rng);

  // Step 4: tension compatible with primary theme
  var compatibleTensions = TENSIONS.filter(function(t) {
    return t.compatibleThemes.includes(primaryTheme.id);
  });
  var tension = compatibleTensions.length > 0 ? _pick(compatibleTensions, rng) : _pick(TENSIONS, rng);

  // Step 5: scope
  var scope = _pick(SCOPES, rng);

  // Step 6: stakeholders (2-3 distinct)
  var shuffled = STAKEHOLDERS.slice().sort(function() { return rng() - 0.5; });
  var stakeholders = shuffled.slice(0, 1 + Math.floor(rng() * 2) + 1);

  // Step 7: prompt type (weighted by difficulty profile)
  var preferredSet = {};
  profile.preferredPromptTypes.forEach(function(id) { preferredSet[id] = true; });
  var promptType = _weightedPick(
    PROMPT_TYPES,
    function(pt) { return preferredSet[pt.id] ? 2 : 1; },
    rng
  );

  var topic = generateTopicFromTree(subject, primaryTheme, secondaryTheme, targetLevel, {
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
 * Always returns a consistent, accessible Easy-tier topic (Social Media & Daily Life
 * + Personal Growth & Self-Improvement + Creativity & Innovation).
 */
function getDefaultStartingTopic(targetLevel = 'C1') {
  var subject = MAIN_SUBJECTS.find(function(s) { return s.id === 'social-media-daily'; }) || MAIN_SUBJECTS[0];
  var sub1 = SUB_THEMES.find(function(t) { return t.id === 'personal-growth'; }) || SUB_THEMES[0];
  var sub2 = SUB_THEMES.find(function(t) { return t.id === 'creativity'; }) || SUB_THEMES[1];
  var promptType = PROMPT_TYPES.find(function(p) { return p.id === 'evaluate'; }) || PROMPT_TYPES[1];
  var scope = SCOPES.find(function(sc) { return sc.id === 'individual'; }) || SCOPES[0];
  var tension = TENSIONS.find(function(tn) { return tn.id === 'convenience-vs-independence'; }) || TENSIONS[3];
  return generateTopicFromTree(subject, sub1, sub2, targetLevel, {
    promptType: promptType,
    scope: scope,
    tension: tension
  });
}

// =============================================================================
// 14. PROFESSIONAL TECH TOPIC ENGINE (Exclusive Workplace & Tech Curriculum)
// =============================================================================
const TECH_MAIN_SUBJECTS = [
  // ── EASY (complexity: 1) ─────────────────────────────────────────────────
  {
    id: 'tech-remote-collaboration',
    name: 'Remote Engineering & Async Collaboration',
    shortName: 'Async Engineering',
    domain: 'Workplace Operations & Remote Culture',
    complexity: 1,
    keywords: ['async', 'remote', 'slack', 'zoom', 'documentation', 'collaboration',
      'standup', 'time zone', 'distributed team', 'communication', 'workflow',
      'meeting', 'handover', 'telework', 'workplace'],
    compatibleThemes: ['tech-velocity', 'tech-culture', 'tech-alignment', 'tech-debt']
  },
  {
    id: 'tech-code-reviews',
    name: 'Code Review Standards & Pull Request Culture',
    shortName: 'Code Reviews',
    domain: 'Software Quality & Team Dynamics',
    complexity: 1,
    keywords: ['pull request', 'code review', 'pr', 'peer review', 'merge',
      'reviewer', 'feedback', 'style guide', 'linter', 'standards',
      'nitpick', 'approval', 'git', 'refactor', 'codebase'],
    compatibleThemes: ['tech-debt', 'tech-culture', 'tech-velocity', 'tech-reliability']
  },
  {
    id: 'tech-incident-postmortems',
    name: 'Blameless Incident Post-Mortems & On-Call Health',
    shortName: 'Incident Post-Mortems',
    domain: 'SRE & Operations Culture',
    complexity: 1,
    keywords: ['postmortem', 'incident', 'on-call', 'outage', 'downtime',
      'pager', 'root cause', 'retrospective', 'timeline', 'blameless',
      'action items', 'alerting', 'runbook', 'slo', 'burnout'],
    compatibleThemes: ['tech-reliability', 'tech-culture', 'tech-observability', 'tech-debt']
  },
  {
    id: 'tech-developer-onboarding',
    name: 'Engineering Onboarding & Knowledge Transfer',
    shortName: 'Developer Onboarding',
    domain: 'Engineering Enablement & Culture',
    complexity: 1,
    keywords: ['onboarding', 'documentation', 'mentorship', 'knowledge sharing',
      'dev environment', 'setup', 'new hire', 'ramping up', 'wiki',
      'pairing', 'guidelines', 'developer ergonomics', 'ramp-up'],
    compatibleThemes: ['tech-culture', 'tech-velocity', 'tech-debt', 'tech-alignment']
  },
  {
    id: 'tech-agile-velocity',
    name: 'Agile Sprints, Estimation & Delivery Velocity',
    shortName: 'Agile Velocity',
    domain: 'Product Delivery & Project Management',
    complexity: 1,
    keywords: ['sprint', 'agile', 'scrum', 'velocity', 'estimation',
      'story points', 'backlog', 'ticket', 'jira', 'deadline',
      'milestone', 'iteration', 'deliverable', 'kanban', 'scope creep'],
    compatibleThemes: ['tech-velocity', 'tech-alignment', 'tech-debt', 'tech-culture']
  },
  {
    id: 'tech-cloud-migration-basics',
    name: 'SaaS Adoption & Cloud Storage Migration',
    shortName: 'Cloud Migration',
    domain: 'Enterprise IT & Infrastructure',
    complexity: 1,
    keywords: ['cloud migration', 'saas', 'cloud storage', 'aws', 'azure',
      'gcp', 'vendor', 'migration', 'hosting', 'infrastructure',
      'lift and shift', 'backup', 'redundancy', 'storage', 'provider'],
    compatibleThemes: ['tech-finops', 'tech-vendor-lockin', 'tech-reliability', 'tech-security']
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
      'network call', 'domain-driven design', 'subdomain', 'cohesion'],
    compatibleThemes: ['tech-reliability', 'tech-debt', 'tech-scalability', 'tech-velocity']
  },
  {
    id: 'tech-ci-cd-automation',
    name: 'Continuous Integration & Automated Deployment Pipelines',
    shortName: 'CI/CD & Deployment',
    domain: 'DevOps & Release Engineering',
    complexity: 2,
    keywords: ['ci/cd', 'continuous integration', 'pipeline', 'deployment',
      'automated testing', 'artifact', 'canary', 'blue-green', 'staging',
      'production', 'release', 'regression', 'rollback', 'gitops'],
    compatibleThemes: ['tech-velocity', 'tech-reliability', 'tech-security', 'tech-observability']
  },
  {
    id: 'tech-technical-debt',
    name: 'Technical Debt & Legacy Code Modernization',
    shortName: 'Technical Debt',
    domain: 'Software Maintenance & Quality',
    complexity: 2,
    keywords: ['technical debt', 'legacy code', 'refactoring', 'code smell',
      'maintainability', 'churn', 'architecture', 'rewrite', 'tech debt',
      'modularity', 'deprecate', 'clean code', 'dependency'],
    compatibleThemes: ['tech-debt', 'tech-velocity', 'tech-reliability', 'tech-alignment']
  },
  {
    id: 'tech-cloud-finops',
    name: 'Cloud FinOps & Infrastructure Cost Optimization',
    shortName: 'Cloud FinOps',
    domain: 'Cloud Economics & Operations',
    complexity: 2,
    keywords: ['finops', 'cloud cost', 'over-provisioning', 'compute',
      'spending', 'infrastructure cost', 'aws bill', 'reserved instances',
      'auto-scaling', 'unit economics', 'budget', 'resource allocation'],
    compatibleThemes: ['tech-finops', 'tech-scalability', 'tech-alignment', 'tech-vendor-lockin']
  },
  {
    id: 'tech-cybersecurity-zero-trust',
    name: 'Zero-Trust Architecture & Identity Governance',
    shortName: 'Zero-Trust Security',
    domain: 'Information Security & Compliance',
    complexity: 2,
    keywords: ['zero-trust', 'identity', 'authentication', 'authorization',
      'least privilege', 'mfa', 'perimeter', 'access control', 'rbac',
      'iam', 'credentials', 'attack vector', 'security posture'],
    compatibleThemes: ['tech-security', 'tech-privacy', 'tech-culture', 'tech-reliability']
  },
  {
    id: 'tech-api-design-contracts',
    name: 'API Versioning, GraphQL & Contract Stability',
    shortName: 'API Design & Contracts',
    domain: 'API Engineering & Integration',
    complexity: 2,
    keywords: ['api', 'rest', 'graphql', 'versioning', 'contract',
      'breaking change', 'endpoint', 'payload', 'schema',
      'backward compatibility', 'deprecation', 'openapi', 'sdk'],
    compatibleThemes: ['tech-reliability', 'tech-velocity', 'tech-vendor-lockin', 'tech-debt']
  },
  {
    id: 'tech-product-eng-alignment',
    name: 'Engineering vs Product Management Trade-Offs',
    shortName: 'Engineering vs Product',
    domain: 'Cross-Functional Strategy',
    complexity: 2,
    keywords: ['product manager', 'engineering lead', 'feature roadmap',
      'trade-off', 'business requirement', 'scope creep', 'user research',
      'mvp', 'stakeholder', 'prioritization', 'kpi', 'roi'],
    compatibleThemes: ['tech-alignment', 'tech-velocity', 'tech-debt', 'tech-culture']
  },
  {
    id: 'tech-data-pipelines-governance',
    name: 'Data Engineering, Lakes & ETL Governance',
    shortName: 'Data Pipelines & Lakes',
    domain: 'Data Engineering & Analytics',
    complexity: 2,
    keywords: ['etl', 'data pipeline', 'data lake', 'warehouse', 'schema',
      'lineage', 'kafka', 'streaming', 'batch', 'data quality',
      'telemetry', 'analytics', 'snowflake', 'databricks'],
    compatibleThemes: ['tech-privacy', 'tech-scalability', 'tech-reliability', 'tech-finops']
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
      'model drift', 'token cost', 'ai safety', 'context window'],
    compatibleThemes: ['tech-ai-safety', 'tech-security', 'tech-finops', 'tech-privacy']
  },
  {
    id: 'tech-distributed-consensus',
    name: 'Distributed Consensus, Sharding & CAP Theorem Trade-Offs',
    shortName: 'Distributed Consensus',
    domain: 'High-Scale Distributed Systems',
    complexity: 3,
    keywords: ['distributed systems', 'consensus', 'raft', 'paxos', 'cap theorem',
      'sharding', 'eventual consistency', 'replication', 'partition tolerance',
      'throughput', 'high availability', 'leader election', 'concurrency'],
    compatibleThemes: ['tech-scalability', 'tech-reliability', 'tech-observability', 'tech-debt']
  },
  {
    id: 'tech-supply-chain-security',
    name: 'Open-Source Supply Chain Security & SBOM Governance',
    shortName: 'Supply Chain Security',
    domain: 'Infosec & Dependency Management',
    complexity: 3,
    keywords: ['supply chain', 'open-source', 'vulnerability', 'sbom',
      'cve', 'dependency', 'malicious package', 'zero-day', 'cve patch',
      'audit', 'licensing', 'npm', 'lockfile'],
    compatibleThemes: ['tech-security', 'tech-vendor-lockin', 'tech-reliability', 'tech-alignment']
  },
  {
    id: 'tech-observability-slo',
    name: 'Distributed Tracing, Observability & Error Budgets (SLOs)',
    shortName: 'Observability & SLOs',
    domain: 'Site Reliability Engineering (SRE)',
    complexity: 3,
    keywords: ['observability', 'telemetry', 'distributed tracing', 'slo',
      'sli', 'sla', 'error budget', 'metrics', 'logs', 'spans',
      'alert fatigue', 'latency percentiles', 'p99'],
    compatibleThemes: ['tech-observability', 'tech-reliability', 'tech-velocity', 'tech-culture']
  },
  {
    id: 'tech-cloud-lockin-multicloud',
    name: 'Proprietary Cloud Lock-In vs Multi-Cloud Portability',
    shortName: 'Cloud Lock-In & Portability',
    domain: 'Infrastructure Strategy & Enterprise Architecture',
    complexity: 3,
    keywords: ['vendor lock-in', 'multi-cloud', 'portability', 'kubernetes',
      'terraform', 'cloud-native', 'egress cost', 'proprietary api',
      'hybrid cloud', 'exit strategy', 'infrastructure as code'],
    compatibleThemes: ['tech-vendor-lockin', 'tech-finops', 'tech-scalability', 'tech-reliability']
  },
  {
    id: 'tech-ai-autonomous-agents',
    name: 'Autonomous AI Agents in Production & Human-in-the-Loop',
    shortName: 'Autonomous AI Agents',
    domain: 'Agentic AI & Systems Engineering',
    complexity: 3,
    keywords: ['autonomous agents', 'agentic', 'human-in-the-loop', 'tool calling',
      'safety guardrails', 'execution sandbox', 'unintended consequences',
      'audit log', 'delegation', 'deterministic', 'stochastic'],
    compatibleThemes: ['tech-ai-safety', 'tech-security', 'tech-reliability', 'tech-alignment']
  }
];
const TECH_SUB_THEMES = [
  // ── EASY (complexity: 1) ─────────────────────────────────────────────────
  {
    id: 'tech-velocity',
    name: 'Developer Velocity & Time-to-Market',
    shortName: 'Developer Velocity',
    complexity: 1,
    lens: 'How does this practice accelerate cycle time, reduce developer friction, and shorten lead time?',
    keywords: ['velocity', 'time to market', 'cycle time', 'lead time', 'iteration',
      'deployment frequency', 'friction', 'productivity', 'shipping speed', 'turnaround']
  },
  {
    id: 'tech-culture',
    name: 'Engineering Culture & Psychological Safety',
    shortName: 'Engineering Culture',
    complexity: 1,
    lens: 'How does this approach shape psychological safety, blameless reflection, and developer morale?',
    keywords: ['engineering culture', 'psychological safety', 'mentorship', 'burnout',
      'retention', 'knowledge silo', 'morale', 'ownership', 'collaboration', 'empathy']
  },
  {
    id: 'tech-alignment',
    name: 'Cross-Functional Alignment & Business Value',
    shortName: 'Business Value & Alignment',
    complexity: 1,
    lens: 'How does this initiative map to overarching business outcomes, product KPIs, and stakeholder trust?',
    keywords: ['business value', 'alignment', 'stakeholder', 'kpi', 'roi', 'executive buy-in',
      'product roadmap', 'deliverables', 'customer impact', 'strategic priority', 'revenue']
  },

  // ── MEDIUM (complexity: 2) ───────────────────────────────────────────────
  {
    id: 'tech-reliability',
    name: 'System Reliability, SLOs & Fault Tolerance',
    shortName: 'System Reliability',
    complexity: 2,
    lens: 'How does this architecture safeguard uptime, contain failure cascades, and honor error budgets?',
    keywords: ['reliability', 'uptime', 'fault tolerance', 'high availability', 'slo', 'sla',
      'resilience', 'failover', 'redundancy', 'graceful degradation', 'circuit breaker']
  },
  {
    id: 'tech-debt',
    name: 'Technical Debt & Long-Term Maintainability',
    shortName: 'Technical Debt',
    complexity: 2,
    lens: 'What are the compounding maintenance liabilities, refactoring requirements, and cognitive burdens?',
    keywords: ['technical debt', 'maintainability', 'refactoring', 'code health', 'cognitive load',
      'legacy', 'extensibility', 'clean code', 'anti-pattern', 'cruft', 'modularity']
  },
  {
    id: 'tech-finops',
    name: 'Cloud Economics & Resource Optimization (FinOps)',
    shortName: 'Cloud FinOps & Cost',
    complexity: 2,
    lens: 'What are the unit economics, infrastructure costs, and resource efficiency profiles?',
    keywords: ['finops', 'cloud cost', 'roi', 'unit economics', 'over-provisioning',
      'compute budget', 'cost efficiency', 'spend', 'resource optimization', 'bill']
  },
  {
    id: 'tech-privacy',
    name: 'Data Privacy, Telemetry & PII Protection',
    shortName: 'Data Privacy & PII',
    complexity: 2,
    lens: 'How are sensitive customer data, telemetry payloads, and PII safeguarded against leakage?',
    keywords: ['privacy', 'pii', 'gdpr', 'telemetry', 'data retention', 'anonymization',
      'consent', 'data breach', 'audit trail', 'confidentiality', 'sanitization']
  },
  {
    id: 'tech-vendor-lockin',
    name: 'Vendor Lock-in, Open Standards & Interoperability',
    shortName: 'Vendor Lock-In',
    complexity: 2,
    lens: 'What are the migration friction, contractual leverage, and switching costs associated with proprietary vendors?',
    keywords: ['vendor lock-in', 'open standards', 'interoperability', 'proprietary',
      'switching cost', 'open-source', 'portable', 'api contract', 'multi-vendor']
  },
  {
    id: 'tech-observability',
    name: 'Observability, Telemetry & MTTR',
    shortName: 'Observability & MTTR',
    complexity: 2,
    lens: 'How comprehensively can engineers reconstruct system state, diagnose anomalies, and reduce MTTR?',
    keywords: ['observability', 'telemetry', 'mttr', 'distributed tracing',
      'root cause analysis', 'alerting', 'dashboard', 'spans', 'metrics', 'monitoring']
  },

  // ── HARD (complexity: 3) ─────────────────────────────────────────────────
  {
    id: 'tech-security',
    name: 'Security Posture, Threat Modeling & Compliance',
    shortName: 'Security & Compliance',
    complexity: 3,
    lens: 'What attack surfaces, privilege escalation risks, and compliance standards must be addressed?',
    keywords: ['security', 'threat model', 'vulnerability', 'exploit', 'compliance',
      'least privilege', 'soc2', 'cve', 'attack surface', 'encryption', 'infosec', 'audit']
  },
  {
    id: 'tech-scalability',
    name: 'Horizontal Scalability & Concurrency',
    shortName: 'Scalability & Concurrency',
    complexity: 3,
    lens: 'How effectively does the design handle non-linear traffic surges, data volume growth, and lock contention?',
    keywords: ['scalability', 'concurrency', 'throughput', 'load balancing',
      'horizontal scaling', 'bottleneck', 'caching', 'sharding', 'contention', 'p99 latency']
  },
  {
    id: 'tech-ai-safety',
    name: 'AI Model Safety, Hallucination & Determinism',
    shortName: 'AI Safety & Guardrails',
    complexity: 3,
    lens: 'How are non-deterministic outputs, prompt injections, hallucinations, and safety guardrails controlled?',
    keywords: ['ai safety', 'hallucination', 'guardrails', 'determinism', 'evals',
      'ground truth', 'adversarial', 'model drift', 'reliability', 'explainability']
  }
];
const TECH_TENSIONS = [
  {
    id: 'velocity-vs-reliability',
    name: 'Velocity vs Reliability',
    pole1: 'accelerating feature release velocity',
    pole2: 'maintaining strict system reliability and low error budgets',
    compatibleThemes: ['tech-reliability', 'tech-velocity', 'tech-debt', 'tech-observability']
  },
  {
    id: 'build-vs-buy',
    name: 'Build In-House vs Buy Vendor SaaS',
    pole1: 'building bespoke in-house software tailored to unique requirements',
    pole2: 'procuring commercial vendor SaaS to minimize time-to-market',
    compatibleThemes: ['tech-vendor-lockin', 'tech-finops', 'tech-security', 'tech-alignment', 'tech-debt']
  },
  {
    id: 'technical-purity-vs-pragmatism',
    name: 'Technical Purity vs Pragmatic Delivery',
    pole1: 'rigorous architectural elegance and complete technical debt eradication',
    pole2: 'pragmatic compromises to meet competitive delivery deadlines',
    compatibleThemes: ['tech-debt', 'tech-velocity', 'tech-alignment', 'tech-culture']
  },
  {
    id: 'innovation-vs-stability',
    name: 'Innovation vs Battle-Tested Stability',
    pole1: 'adopting modern, cutting-edge frameworks and AI capabilities',
    pole2: 'standardizing on mature, battle-tested infrastructure stacks',
    compatibleThemes: ['tech-reliability', 'tech-security', 'tech-scalability', 'tech-ai-safety']
  },
  {
    id: 'security-vs-ergonomics',
    name: 'Security Guardrails vs Developer Ergonomics',
    pole1: 'enforcing rigorous zero-trust controls and mandatory compliance gates',
    pole2: 'preserving seamless developer ergonomics and frictionless workflows',
    compatibleThemes: ['tech-security', 'tech-velocity', 'tech-privacy', 'tech-culture']
  },
  {
    id: 'automation-vs-human-in-the-loop',
    name: 'Autonomous Automation vs Human In-The-Loop',
    pole1: 'fully autonomous agentic pipelines and automated self-healing mechanisms',
    pole2: 'mandatory human review, sign-offs, and contextual operational oversight',
    compatibleThemes: ['tech-ai-safety', 'tech-reliability', 'tech-observability', 'tech-security']
  }
];
const TECH_SCOPES = [
  { id: 'team',       label: 'across core engineering squads',         framing: 'for software development teams' },
  { id: 'enterprise', label: 'at the enterprise infrastructure tier',   framing: 'for engineering leadership and enterprise architects' },
  { id: 'cloud',      label: 'across distributed multi-cloud services', framing: 'for cloud infrastructure and platform operations' },
  { id: 'client',     label: 'at the customer-facing SLA level',       framing: 'for enterprise clients and product end-users' }
];
const TECH_STAKEHOLDERS = [
  { id: 'engineers',   name: 'Software Engineers & Technical Leads' },
  { id: 'sre',         name: 'Site Reliability & DevOps Engineers' },
  { id: 'product',     name: 'Product Management & UX Designers' },
  { id: 'security',    name: 'Information Security & Compliance Officers' },
  { id: 'executives',  name: 'Engineering Leadership (CTO & VP of Engineering)' },
  { id: 'customers',   name: 'Enterprise Customers & End Users' }
];
const TECH_PROMPT_TYPES = [
  {
    id: 'adr-proposal',
    label: 'Architectural Decision Record (ADR) & Engineering Proposal',
    generate: function(subject, theme, tension, scope, stakeholders) {
      var sh = _stk(stakeholders);
      return 'Draft a formal Architectural Decision Record (ADR) and engineering proposal evaluating whether ' +
        subject.name + ' warrants adoption given its impact on ' + theme.shortName.toLowerCase() +
        ' ' + scope.label + '. Address the concerns of ' + sh + ', critically balancing ' +
        tension.pole1 + ' against ' + tension.pole2 + '.';
    }
  },
  {
    id: 'executive-memo',
    label: 'Executive Leadership Memo',
    generate: function(subject, theme, tension, scope) {
      return 'Synthesise a strategic executive memo directed to the CTO and engineering leadership analyzing the implications of ' +
        subject.name + ' on ' + theme.shortName.toLowerCase() + ' ' + scope.framing +
        '. Formulate concrete recommendations resolving the tension between ' + tension.pole1 +
        ' and ' + tension.pole2 + '.';
    }
  },
  {
    id: 'trade-off-critique',
    label: 'Technical Trade-Off & Risk Analysis',
    generate: function(subject, theme, tension, scope) {
      return 'Deliver a rigorous technical critique evaluating how ' + subject.name +
        ' influences ' + theme.shortName.toLowerCase() + ' ' + scope.label +
        '. Discuss the extent to which ' + tension.pole1 + ' must be tempered by ' +
        tension.pole2 + '.';
    }
  },
  {
    id: 'system-modernization',
    label: 'System Modernization & Operational Strategy',
    generate: function(subject, theme, tension, scope, stakeholders) {
      var sh = _stk(stakeholders);
      return 'Critically assess the operational viability of implementing ' + subject.name +
        ' to reinforce ' + theme.shortName.toLowerCase() + ' ' + scope.framing +
        '. Deliberate whether ' + tension.pole1 + ' justifies the strategic risks to ' +
        sh + ' when weighed against ' + tension.pole2 + '.';
    }
  }
];

function _buildTechTitle(subject, primaryTheme, secondaryTheme, tension) {
  var patterns = [
    function() { return subject.name + ': Balancing ' + primaryTheme.shortName + ' with ' + secondaryTheme.shortName; },
    function() { return subject.name + ' in Modern Enterprise Engineering: The ' + tension.name + ' Trade-Off'; },
    function() { return 'Architectural Modernization: ' + subject.name + ' through the Lens of ' + primaryTheme.shortName; },
    function() { return 'Engineering Strategy: ' + subject.name + ', ' + primaryTheme.shortName + ' & ' + secondaryTheme.shortName; },
    function() { return 'The ' + tension.name + ' Conundrum: ' + subject.name + ' and Its Impact on ' + primaryTheme.shortName; }
  ];
  return _pick(patterns)();
}

const TECH_COOLDOWN_SIZE = 8;
const _recentTechCombos = [];

function _markTechUsed(subjectId, themeId) {
  _recentTechCombos.push(subjectId + '::' + themeId);
  if (_recentTechCombos.length > TECH_COOLDOWN_SIZE) _recentTechCombos.shift();
}

function _isTechOnCooldown(subjectId, themeId) {
  return _recentTechCombos.includes(subjectId + '::' + themeId);
}
function generateRandomTechTreeTopic(targetLevel, excludeSubjectId, rng, difficultyTier) {
  targetLevel      = targetLevel || 'C1';
  excludeSubjectId = excludeSubjectId || null;
  rng              = rng || Math.random;

  var tier = null;
  if (difficultyTier === 1 || difficultyTier === '1' || difficultyTier === 'easy') tier = 1;
  else if (difficultyTier === 2 || difficultyTier === '2' || difficultyTier === 'medium') tier = 2;
  else if (difficultyTier === 3 || difficultyTier === '3' || difficultyTier === 'hard') tier = 3;

  var profile = DIFFICULTY_PROFILES[targetLevel] || DIFFICULTY_PROFILES.C1;
  var preferredComplexities = tier ? [tier] : (profile.preferredComplexities || [1, 2, 3]);

  // Step 1: pick tech subject (respecting difficulty tier and excluding previous)
  var eligibleSubjects = TECH_MAIN_SUBJECTS.filter(function(s) {
    var notExcluded = s.id !== excludeSubjectId;
    return tier ? (notExcluded && s.complexity === tier) : notExcluded;
  });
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

  // Step 2: pick primary tech theme
  var compatibleThemeIds = subject.compatibleThemes || TECH_SUB_THEMES.map(function(t) { return t.id; });
  var eligibleThemes = TECH_SUB_THEMES.filter(function(t) {
    var match = compatibleThemeIds.includes(t.id) && !_isTechOnCooldown(subject.id, t.id);
    return tier ? (match && t.complexity === tier) : match;
  });
  if (eligibleThemes.length === 0) {
    eligibleThemes = TECH_SUB_THEMES.filter(function(t) {
      return compatibleThemeIds.includes(t.id) && !_isTechOnCooldown(subject.id, t.id);
    });
  }
  if (eligibleThemes.length === 0) {
    eligibleThemes = TECH_SUB_THEMES.filter(function(t) { return compatibleThemeIds.includes(t.id); });
  }
  if (eligibleThemes.length === 0) {
    eligibleThemes = TECH_SUB_THEMES;
  }

  var primaryTheme = _pick(eligibleThemes, rng);
  _markTechUsed(subject.id, primaryTheme.id);

  // Step 3: secondary tech theme
  var secondaryCandidates = TECH_SUB_THEMES.filter(function(t) {
    var match = t.id !== primaryTheme.id && compatibleThemeIds.includes(t.id);
    return tier ? (match && t.complexity === tier) : match;
  });
  if (secondaryCandidates.length === 0) {
    secondaryCandidates = TECH_SUB_THEMES.filter(function(t) { return t.id !== primaryTheme.id; });
  }
  var secondaryTheme = secondaryCandidates.length > 0
    ? _pick(secondaryCandidates, rng)
    : TECH_SUB_THEMES[0];

  // Step 4: tension
  var compatibleTensions = TECH_TENSIONS.filter(function(t) {
    return t.compatibleThemes.includes(primaryTheme.id);
  });
  var tension = compatibleTensions.length > 0 ? _pick(compatibleTensions, rng) : _pick(TECH_TENSIONS, rng);

  // Step 5: scope
  var scope = _pick(TECH_SCOPES, rng);

  // Step 6: stakeholders (2 distinct)
  var shuffled = TECH_STAKEHOLDERS.slice().sort(function() { return rng() - 0.5; });
  var stakeholders = shuffled.slice(0, 1 + Math.floor(rng() * 2) + 1);

  // Step 7: prompt type
  var promptType = _pick(TECH_PROMPT_TYPES, rng);

  var directive = promptType.generate(subject, primaryTheme, tension, scope, stakeholders);
  var title = _buildTechTitle(subject, primaryTheme, secondaryTheme, tension);
  var id = 'tech-tree-' + subject.id + '-' + primaryTheme.id + '-' + secondaryTheme.id;

  var topic = {
    id: id,
    title: title,
    directive: directive,
    mainSubject: subject,
    subTheme1: primaryTheme,
    subTheme2: secondaryTheme,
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
      themeId: primaryTheme.id,
      secondaryThemeId: secondaryTheme.id,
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
const TOPICS = [
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'artificial-intelligence'; }),
    SUB_THEMES.find(function(t) { return t.id === 'autonomy'; }),
    SUB_THEMES.find(function(t) { return t.id === 'ethics'; }),
    'C1',
    {
      id: 'ai-ethics-autonomy',
      customTitle: 'Artificial Intelligence, Moral Agency & Societal Autonomy',
      customDirective: 'Write an academic essay examining the influence of Artificial Intelligence on morality and societal autonomy. Discuss whether algorithmic delegation threatens human agency.',
      tension: TENSIONS.find(function(t) { return t.id === 'convenience-vs-independence'; }),
      scope: SCOPES.find(function(s) { return s.id === 'individual'; }),
      stakeholders: [STAKEHOLDERS[0], STAKEHOLDERS[2]]
    }
  ),
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'algorithms'; }),
    SUB_THEMES.find(function(t) { return t.id === 'addiction'; }),
    SUB_THEMES.find(function(t) { return t.id === 'governance'; }),
    'C1',
    {
      id: 'algorithms-social-media-addiction',
      customTitle: 'Algorithmic Systems: Behavioural Dependency and Institutional Governance',
      customDirective: 'Evaluate the effects of algorithmic recommendation architectures on behavioural addiction, and assess the adequacy of current regulatory frameworks.',
      tension: TENSIONS.find(function(t) { return t.id === 'innovation-vs-regulation'; }),
      scope: SCOPES.find(function(s) { return s.id === 'national'; }),
      stakeholders: [STAKEHOLDERS[2], STAKEHOLDERS[1]]
    }
  ),
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'epistemic-authority'; }),
    SUB_THEMES.find(function(t) { return t.id === 'truth-integrity'; }),
    SUB_THEMES.find(function(t) { return t.id === 'governance'; }),
    'C2',
    {
      id: 'epistemic-authority-truth',
      customTitle: 'Epistemic Authority, Algorithmic Truth & Post-Empirical Discourse',
      customDirective: 'Deliver a rigorous discursive critique evaluating how the fragmentation of epistemic authority destabilises democratic consensus and discursive integrity.',
      tension: TENSIONS.find(function(t) { return t.id === 'transparency-vs-privacy'; }) || TENSIONS[0],
      scope: SCOPES.find(function(s) { return s.id === 'global'; }) || SCOPES[0],
      stakeholders: [STAKEHOLDERS[1], STAKEHOLDERS[3]]
    }
  ),
  generateTopicFromTree(
    MAIN_SUBJECTS.find(function(s) { return s.id === 'transhumanism'; }),
    SUB_THEMES.find(function(t) { return t.id === 'identity'; }),
    SUB_THEMES.find(function(t) { return t.id === 'ethics'; }),
    'C2',
    {
      id: 'biotech-transhumanism-ethics',
      customTitle: 'Biotechnological Enhancement, Transhumanism & Existential Ethics',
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
const CEFR_DESCRIPTORS = {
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


  // ==========================================
  // 3. C1/C2 EVALUATOR ENGINE
  // ==========================================
/**
 * FluentEdge C1/C2 Text Assessment Engine
 * Evaluates written submissions according to CEFR C1 Advanced
 * and C2 Proficiency assessment scales:
 * 1. Content (0-5)
 * 2. Communicative Achievement (0-5)
 * 3. Organisation (0-5)
 * 4. Language (0-5)
 */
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
const SYNTACTIC_PATTERNS = {
  negativeInversion: {
    name: "Negative / Limiting Inversion",
    level: "C1",
    description: "Seldom / Rarely / Under no circumstances / Not only... inversion",
    example: "Seldom has society faced... / Under no circumstances should...",
    regex: /\b(seldom|rarely|scarcely|hardly|under no circumstances|on no account|in no way|at no time|little did|not only)\s+(did|does|do|had|have|has|is|was|were|can|could|should|will|would)\s+[a-z]+/i,
    weight: 1.2
  },
  cleftSentence: {
    name: "Cleft / Focus Structure",
    level: "C1",
    description: "What [clause] is/was/remains... or It is/was [focus] that/who...",
    example: "What remains paramount is... / It is this shift that...",
    regex: /\b(what\s+[a-z\s]{1,50}\s+(is|was|remains|proves)|it\s+(is|was)\s+[a-z\s]{1,60}\s+(that|who|which))\b/i,
    weight: 1.0
  },
  passiveReporting: {
    name: "Passive Reporting Clause",
    level: "C1",
    description: "It is widely contended / maintained / believed / postulated that...",
    example: "It is widely contended that...",
    regex: /\bit\s+is\s+(widely|frequently|commonly|generally|often)?\s*(contended|maintained|argued|asserted|held|claimed|believed|acknowledged|postulated|purported|surmised)\s+that\b/i,
    weight: 1.0
  },
  invertedConditional: {
    name: "Inverted / Conditional without 'If'",
    level: "C1",
    description: "Were [subject] to... / Had [subject] [participle]... / Should [subject]...",
    example: "Were governments to act... / Had authorities intervened...",
    regex: /\b(were\s+[a-z\s]{2,20}\s+to\s+[a-z]+|had\s+[a-z\s]{2,20}\s+[a-z]+(ed|en|t)|should\s+[a-z\s]{2,20}\s+[a-z]+)\b/i,
    weight: 1.1
  },
  complexConcession: {
    name: "Advanced Concession / Contrast Marker",
    level: "C1",
    description: "Notwithstanding, Albeit, Inasmuch as, Be that as it may",
    example: "Notwithstanding the risks,... / Albeit costly,... / Inasmuch as...",
    regex: /\b(notwithstanding(\s+[a-z]+)?|albeit\s+|inasmuch\s+as|be\s+that\s+as\s+it\s+may|for\s+all\s+that|much\s+as\s+[a-z]+)\b/i,
    weight: 0.9
  },
  participleClause: {
    name: "Fronted Participle / Gerund Clause",
    level: "C1",
    description: "Having considered... / Confronted with... / Bearing in mind...",
    example: "Having examined the evidence,... / Confronted with...",
    regex: /(^|[.!?]\s+)(having\s+[a-z]+(ed|en|t)|confronted\s+with|bearing\s+in\s+mind|given\s+the|judging\s+by)\s+[a-z\s,]+/i,
    weight: 0.8
  },
  locativeInversion: {
    name: "Fronted Adverbial / Locative Inversion",
    level: "C1",
    description: "Central to this debate lies... / Among these factors stands...",
    example: "Central to this debate lies... / Among these variables stands...",
    regex: /(^|[.!?]\s+)(central\s+to|critical\s+to|crucial\s+to|inherent\s+in|among\s+(these|such|the)\s+[a-z]+|beneath\s+[a-z\s]+)\s+[a-z\s]{0,30}\b(is|are|lies?|stands?|remains?|exists?)\b/i,
    weight: 1.0
  },
  anticipatoryExtraposition: {
    name: "Anticipatory 'It' Extraposition",
    level: "C1",
    description: "It remains difficult / proves counterproductive / is essential to...",
    example: "It remains exceedingly difficult to reconcile...",
    regex: /\bit\s+(remains|proves|becomes|appears|seems)\s+(increasingly\s+|exceedingly\s+|manifestly\s+|paradoxically\s+)?(difficult|challenging|evident|clear|apparent|essential|counterproductive|implausible|imperative|crucial)\s+(for\s+[a-z\s]{2,25}\s+)?to\s+[a-z]+/i,
    weight: 0.9
  },
  nominalizedSubject: {
    name: "Nominalised Rhetorical Subject",
    level: "C1",
    description: "The relentless proliferation / systemic erosion of [noun]...",
    example: "The relentless commodification of knowledge...",
    regex: /(^|[.!?]\s+)the\s+(unchecked|relentless|rapid|systemic|gradual|widespread|unprecedented|inexorable|growing)\s+[a-z]+(tion|sion|ment|ance|ence|ity|ism)\s+of\s+[a-z]+/i,
    weight: 0.9
  },
  academicHedging: {
    name: "Epistemic Hedging & Modality",
    level: "C1",
    description: "arguably, plausibly, tends to, might well, may serve to...",
    example: "Regulation may well mitigate... / ...arguably warrants scrutiny",
    regex: /\b(arguably|plausibly|conceivably|ostensibly|tends?\s+to|appear(s)?\s+to\s+be|might\s+well|may\s+(well\s+)?(prove|serve|exacerbate|undermine|yield|mitigate|warrant))\b/i,
    weight: 0.8
  },
  mandativeSubjunctive: {
    name: "Mandative / Formulaic Subjunctive",
    level: "C2",
    description: "It is imperative / vital / crucial that [subject] be / remain...",
    example: "It is imperative that authorities remain / be...",
    regex: /\b(imperative|vital|crucial|essential|paramount|mandatory|critical|prerequisite|demands?|insists?|stipulates?)\s+that\s+[a-z\s]{2,25}\s+(be|remain|adopt|curtail|undergo|scrutinize|implement)\b/i,
    weight: 1.1
  },
  absoluteClause: {
    name: "Nominative Absolute Clause",
    level: "C2",
    description: "The deliberation having concluded... / All things considered...",
    example: "The deliberation having concluded,... / All factors considered,...",
    regex: /(^|[.!?]\s+)(the\s+[a-z\s]{2,30}\s+(having\s+(been\s+)?[a-z]+|concluded|exhausted|settled)|all\s+(things|factors|arguments|options)\s+considered|circumstances\s+permitting)/i,
    weight: 1.2
  },
  mixedConditional: {
    name: "Mixed Unreal Conditional",
    level: "C2",
    description: "Had [past action]... [present result would be]...",
    example: "Had regulators acted earlier, society would not now be...",
    regex: /\b(had\s+[a-z\s]{2,20}\s+[a-z]+(ed|en|t)|if\s+[a-z\s]{2,20}\s+had\s+[a-z]+(ed|en|t))\b.*?\b(would|could|might)\s+(not\s+)?(be|remain|appear|exist|now|currently)\b/i,
    weight: 1.1
  },
  prepositionalRelative: {
    name: "Prepositional / Formal Relative Clause",
    level: "C2",
    description: "the ramifications of which, by virtue of which, the extent to which",
    example: "...a dilemma the ramifications of which... / the extent to which...",
    regex: /\b(by\s+virtue\s+of\s+which|in\s+light\s+of\s+which|the\s+[a-z]+\s+of\s+which|the\s+extent\s+to\s+which|against\s+which|upon\s+which|under\s+which|whereby)\b/i,
    weight: 0.9
  },
  correlativeComparative: {
    name: "Correlative / Proportional Comparative",
    level: "C2",
    description: "The more..., the greater... / The higher..., the more...",
    example: "The more interconnected systems become, the greater...",
    regex: /(^|[.!?]\s+)the\s+(more|greater|higher|less|fewer|deeper|further|[a-z]+er)\s+[a-z\s,]{3,35},\s+the\s+(more|greater|higher|less|fewer|deeper|further|[a-z]+er)\b/i,
    weight: 1.0
  },
  invertedConcession: {
    name: "Inverted Concession with Though / As",
    level: "C2",
    description: "Arduous though it may be... / Compelling as it seems...",
    example: "Arduous though it may be,... / Compelling as it seems,...",
    regex: /\b([a-z]+)\s+(though|as)\s+(it|they|this|he|she|one)\s+(may|might|is|are|was|were|seems?|appears?)(\s+be)?\s*,/i,
    weight: 1.0
  },
  soSuchInversion: {
    name: "Fronted 'So / Such' Inversion",
    level: "C2",
    description: "So pervasive has [X] become that... / Such is the scale that...",
    example: "So pervasive has automation become that... / Such is the risk that...",
    regex: /(^|[.!?]\s+)(so\s+[a-z]+\s+(has|have|had|is|was|were|are|did|does)\s+[a-z\s]{2,35}\s+that|such\s+(is|was|are|were|has\s+been)\s+[a-z\s]{2,45}\s+that)\b/i,
    weight: 1.1
  },
  negativePurposeLest: {
    name: "Negative Purpose ('Lest' + Subjunctive)",
    level: "C2",
    description: "...lest public trust erode / ...lest oversight weaken...",
    example: "...lest civic trust erode further / ...lest disparities widen",
    regex: /\blest\s+[a-z\s]{2,25}\s+(should\s+)?[a-z]+\b/i,
    weight: 1.1
  },
  onlyAfterInversion: {
    name: "Fronted 'Only By / After' Inversion",
    level: "C2",
    description: "Only by reforming... can society... / Only after... did...",
    example: "Only by reforming oversight can authorities preserve...",
    regex: /(^|[.!?]\s+)only\s+(by|after|when|through|if|once)\s+[^.!?]{4,60}\b(can|could|will|would|did|does|do|has|have|had|is|are|may)\s+[a-z]+/i,
    weight: 1.1
  },
  emphaticDoubleNegation: {
    name: "Emphatic Litotes / Balanced Negation",
    level: "C2",
    description: "far from being..., not without precedent, neither trivial nor...",
    example: "far from being neutral... / neither trivial nor easily resolved",
    regex: /\b(far\s+from\s+(being\s+)?[a-z]+|not\s+(altogether\s+|entirely\s+)?without\s+[a-z]+|neither\s+[a-z]+\s+nor\s+(easily\s+|merely\s+)?[a-z]+)\b/i,
    weight: 1.0
  }
};

/**
 * Check if a target word or any of its stems/variants exists in the text
 */
function checkTargetWordUsage(wordObj, text) {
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
function analyzeQuickMetrics(text, targetVocabulary = [], targetLevel = 'C1') {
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
function evaluateEssay(text, currentTopic, targetLevel = 'C1', activeVocabulary = null) {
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
function generateAiEssayPrompt(topic, targetVocabulary = [], targetLevel = 'C1') {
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



  // ==========================================
  // 4. SPEECH & PRONUNCIATION ENGINE
  // ==========================================
/**
 * FluentEdge Speaking & Pronunciation Evaluation Engine
 * Uses Web Speech Recognition for live spoken analysis,
 * Web Speech Synthesis for native British English model pronunciation,
 * Web Audio API for real-time waveform visualization,
 * and a dedicated Kokoro ONNX Web Worker (off-main-thread neural TTS)
 * with a static pre-rendered audio asset fast-path for 0ms vocab playback.
 */

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by',
  'is', 'it', 'as', 'be', 'are', 'was', 'were', 'that', 'this', 'from', 'but', 'not', 'its'
]);
const isStopWord = (w) => STOP_WORDS.has(w) || (w && w.length <= 2);
class SpeechEngine {
  constructor() {
    this.recognition = null;
    this.synth = window.speechSynthesis || null;
    this.audioContext = null;
    this.analyser = null;
    this.mediaStream = null;
    this.visualizerAnimationId = null;

    this.isListening = false;
    this.isSpeakingModel = false;
    this.startTime = null;
    this.elapsedSeconds = 0;
    this.durationInterval = null;

    this.targetTokens = []; // Array of word objects { text, clean, status: 'pending'|'matched'|'deviation'|'omitted' }
    this.spokenTranscripts = [];
    this.currentWordIndex = 0;
    this.confirmedWordIndex = 0;
    this.beaconIndex = 0;
    this.confirmedBeaconIndex = 0; // Only advances on isFinal=true chunks; used for WPM
    this._smoothedWpm = 0;         // EMA-smoothed WPM (α=0.3)

    // Kokoro Neural TTS & Multi-Voice Engine State
    this.currentVoiceId = 'af_heart'; // Default: US English Female (Heart: Feminine & Mellow)
    this.currentAccent = 'us';       // 'uk' | 'us'
    this.currentGender = 'female';   // 'female' | 'male'
    this.engineMode = 'neural';      // 'neural' | 'native'
    try {
      this.engineMode = localStorage.getItem('fluentedge_engine_mode') || 'neural';
    } catch(e) {}
    this.kokoro = null;
    this.kokoroLoading = false;
    this.isKokoroReady = false;
    this.currentAudio = null;
    this.effectsAudioContext = null;
    this.audioCache = new Map();
    this.warmedVoices = new Set();
    this.isPrecaching = false;
    this.vocabPrecacheList = [];

    // ── Phase 1: Web Worker Offload ────────────────────────────────
    // kokoro-worker.js runs all ONNX inference off the main thread.
    // Messages follow the { type, id, ... } protocol defined in the worker.
    this.worker = null;
    this.workerReady = false;
    this.workerLoading = false;
    this._workerPending = new Map(); // requestId → { resolve, reject, onStart }
    this._workerReqId = 0;

    // ── Phase 1: Static Pre-rendered Audio Asset Fast-Path ──────────
    // Try fetching audio/vocab/{voiceId}/{word}.webm before synthesis.
    // Resolve the base URL relative to the current page origin.
    this.staticAudioBase = (() => {
      try {
        // Works for both http://localhost and file://
        const base = window.location.href.replace(/\/[^/]*$/, '');
        return `${base}/audio/vocab`;
      } catch (e) {
        return './audio/vocab';
      }
    })();

    // ── Phase 1: IndexedDB Audio Cache ─────────────────────────────
    // Persists Worker-synthesized blobs so non-Isabella voices are
    // instant on the second click (cleared only by user clearing site data).
    this._idb = null;
    this._idbReady = false;
    this.initIndexedDB();

    // ── Phase 1: Tactile Click Sound ───────────────────────────────
    // Tiny synthesized 'tap' played at t=0 so the button feels instant.
    this._clickBuffer = null; // Lazy-created on first use

    // ── Phase 2: In-Browser Whisper Speech Recognition Worker ───────
    // whisper-worker.js runs Whisper ONNX inference entirely off-thread
    // using @huggingface/transformers. Delivers ground-truth transcription,
    // exact word timestamps, and uncorrupted phonation duration.
    this.whisperWorker = null;
    this.whisperReady = false;
    this.whisperLoading = false;
    this._whisperPending = new Map();
    this._whisperReqId = 0;
    this.whisperStatus = 'idle'; // 'idle' | 'initializing' | 'ready' | 'transcribing' | 'error'
    this.whisperDevice = 'wasm';
    this.onWhisperStatus = null;

    // Audio capture pipeline for Whisper
    this.mediaRecorder = null;
    this.recordedAudioChunks = [];
    this.lastRecordedBlob = null;
    this.lastWhisperResult = null;
    this.initWhisperWorker();

    // Callbacks
    this.onWordUpdate = null;
    this.onStateChange = null;
    this.onMetricsUpdate = null;
    this.onError = null;
    this.onEngineStatusChange = null;
    this.onVoiceChange = null;
    this.onComplete = null;
    this._autoStopTimer = null;
    this.singleWordRecognition = null;
    this.freeDictationRecognition = null;
    this.isDictating = false;
    this._dictationTimer = null;

    this.initRecognition();
  }

  isSpeechSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("SpeechRecognition API not available in this browser.");
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;
    this.recognition.lang = this.currentAccent === 'uk' ? 'en-GB' : 'en-US';

    // Fix 1: Restart attempt counter — reset on successful onstart
    this._restartAttempts = 0;

    this.recognition.onstart = () => {
      this.isListening = true;
      this._restartAttempts = 0; // Successful restart — reset failure counter
      this.startTime = Date.now();
      this.startDurationTracker();
      if (this.onStateChange) this.onStateChange({ status: 'recording' });
    };

    this.recognition.onresult = (event) => {
      let finalChunk = '';
      let interimChunk = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalChunk += transcript + ' ';
        } else {
          interimChunk += transcript;
        }
      }

      if (finalChunk.trim()) {
        this.processSpokenSpeech(finalChunk.trim(), true);
      }
      if (interimChunk.trim()) {
        this.processSpokenSpeech(interimChunk.trim(), false);
      }
    };

    this.recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === 'no-speech') {
        // Natural pause in speech while reading — cloud ASR silence timeout; do NOT terminate
        return;
      }
      if (event.error === 'not-allowed') {
        if (this.onError) this.onError("Microphone permission denied. Please allow microphone access in your browser settings.");
        this.stopListening();
      } else if (event.error === 'network') {
        if (this.onError) this.onError("Speech recognition network error. Note: Brave and Firefox block cloud speech recognition; please use Google Chrome or Microsoft Edge.");
        this.stopListening();
      } else if (event.error === 'audio-capture') {
        if (this.onError) this.onError("Microphone capture failed. Ensure your microphone is connected and not locked by another application.");
        this.stopListening();
      }
      // For transient errors (aborted, service-not-allowed, etc.) let onend handle the restart
    };

    this.recognition.onend = () => {
      // Fix 1: Robust guarded restart — prevent InvalidStateError race condition.
      // The browser needs ~80ms to fully de-initialize before a new start() call is safe.
      if (this.isListening) {
        this._restartAttempts = (this._restartAttempts || 0) + 1;

        if (this._restartAttempts <= 5) {
          // Guarded restart: wait 80ms so the recognition object fully closes first
          const restartDelay = Math.min(80 + (this._restartAttempts - 1) * 60, 400);
          setTimeout(() => {
            if (!this.isListening) return; // Session was manually stopped in the meantime
            try {
              this.recognition.start();
            } catch (e) {
              if (e.name === 'InvalidStateError') {
                // Still not fully closed — back-off and try once more
                setTimeout(() => {
                  if (!this.isListening) return;
                  try { this.recognition.start(); } catch (_) {
                    // Give up this attempt; onend will fire again and increment the counter
                  }
                }, 200);
              }
            }
          }, restartDelay);
          return; // Do NOT teardown — the session is still live
        } else {
          // 5 consecutive failures: reinitialise the recognition object entirely
          console.warn('[SpeechEngine] 5 restart failures — reinitializing recognition.');
          this._restartAttempts = 0;
          try {
            this.initRecognition();
            setTimeout(() => {
              if (!this.isListening) return;
              try { this.recognition.start(); } catch (_) {}
            }, 150);
          } catch (_) {}
          return;
        }
      }

      // User-initiated stop — clean teardown
      this.isListening = false;
      this.stopDurationTracker();
      this.stopAudioVisualizer();
      if (this.onStateChange) this.onStateChange({ status: 'idle' });
    };
  }

  // ================================================================
  // PHASE 1: WEB WORKER OFFLOAD
  // ================================================================

  /**
   * Initialise the Kokoro ONNX Web Worker.
   * Called once when neural mode is activated for the first time.
   * The Worker loads the model in its own thread — zero main-thread CPU.
   */
  initWorker() {
    if (this.worker || this.workerLoading) return;
    this.workerLoading = true;

    try {
      this.worker = new Worker('./js/workers/kokoro-worker.js');
    } catch (e) {
      // Worker constructor can fail on some file:// environments;
      // gracefully degrade to legacy main-thread Kokoro path.
      console.warn('[SpeechEngine] Could not create Worker:', e);
      this.workerLoading = false;
      return;
    }

    this.worker.onmessage = (event) => {
      const msg = event.data;
      if (!msg) return;

      switch (msg.type) {
        case 'ready':
          this.workerReady = true;
          this.workerLoading = false;
          this.isKokoroReady = true;
          this.updateEngineStatus(
            this.engineMode === 'neural' ? 'ready' : 'fallback',
            this.engineMode === 'neural' ? 'Kokoro Neural (Worker)' : 'Fast Native (0ms)'
          );
          break;

        case 'init_failed':
          this.workerLoading = false;
          this.workerReady = false;
          console.warn('[SpeechEngine] Worker init failed:', msg.message);
          // Fall back to legacy main-thread Kokoro
          this.initKokoroLegacy();
          break;

        case 'audio': {
          // Resolve the pending synthesis promise with the returned blob
          const pending = this._workerPending.get(msg.id);
          if (pending) {
            this._workerPending.delete(msg.id);
            pending.resolve(msg.blob);
          }
          break;
        }

        case 'error': {
          const pending = this._workerPending.get(msg.id);
          if (pending) {
            this._workerPending.delete(msg.id);
            pending.reject(new Error(msg.message));
          }
          break;
        }

        case 'status':
          // Propagate Worker status messages to the UI engine indicator
          if (msg.state !== 'synthesizing' || !this.workerReady) {
            this.updateEngineStatus(msg.state, msg.message);
          }
          break;

        default:
          break;
      }
    };

    this.worker.onerror = (err) => {
      console.error('[SpeechEngine] Worker error:', err);
      this.workerLoading = false;
      this.workerReady = false;
    };

    // Tell the Worker to start loading the model
    this.worker.postMessage({ type: 'init' });
  }

  /**
   * Synthesise text via the off-thread Worker.
   * Returns a Promise<Blob> that resolves when the Worker is done.
   */
  _workerSynthesize(text, voiceId, speed) {
    return new Promise((resolve, reject) => {
      if (!this.worker || !this.workerReady) {
        reject(new Error('Worker not ready'));
        return;
      }
      const id = ++this._workerReqId;
      this._workerPending.set(id, { resolve, reject });
      this.worker.postMessage({ type: 'synthesize', id, text, voiceId, speed });
    });
  }

  // ================================================================
  // PHASE 2: IN-BROWSER WHISPER SPEECH RECOGNITION WORKER
  // ================================================================

  /**
   * Initialise the Whisper Speech Recognition Web Worker.
   * Runs Whisper ONNX inference entirely off the main thread.
   */
  initWhisperWorker() {
    if (this.whisperWorker || this.whisperLoading) return;
    this.whisperLoading = true;
    this.whisperStatus = 'initializing';
    if (this.onWhisperStatus) this.onWhisperStatus({ status: 'initializing', message: 'Loading Whisper ASR model...' });

    try {
      this.whisperWorker = new Worker('./js/workers/whisper-worker.js', { type: 'module' });
    } catch (e) {
      console.warn('[SpeechEngine] Could not create Whisper Worker:', e);
      this.whisperLoading = false;
      this.whisperStatus = 'error';
      return;
    }

    this.whisperWorker.onmessage = (event) => {
      const msg = event.data;
      if (!msg) return;

      switch (msg.type) {
        case 'ready':
          this.whisperReady = true;
          this.whisperLoading = false;
          this.whisperStatus = 'ready';
          this.whisperDevice = msg.device || 'wasm';
          console.log(`[SpeechEngine] Whisper worker ready on ${this.whisperDevice}.`);
          if (this.onWhisperStatus) this.onWhisperStatus({ status: 'ready', device: this.whisperDevice });
          break;

        case 'init_failed':
          this.whisperLoading = false;
          this.whisperReady = false;
          this.whisperStatus = 'error';
          console.warn('[SpeechEngine] Whisper worker init failed:', msg.message);
          if (this.onWhisperStatus) this.onWhisperStatus({ status: 'error', message: msg.message });
          break;

        case 'progress':
          if (this.onWhisperStatus) this.onWhisperStatus({ status: 'downloading', data: msg.data });
          break;

        case 'result': {
          const pending = this._whisperPending.get(msg.id);
          if (pending) {
            this._whisperPending.delete(msg.id);
            pending.resolve({ text: msg.text, chunks: msg.chunks });
          }
          break;
        }

        case 'error': {
          const pending = this._whisperPending.get(msg.id);
          if (pending) {
            this._whisperPending.delete(msg.id);
            pending.reject(new Error(msg.message));
          }
          break;
        }

        case 'status':
          this.whisperStatus = msg.state;
          if (this.onWhisperStatus) this.onWhisperStatus({ status: msg.state, message: msg.message });
          break;

        default:
          break;
      }
    };

    this.whisperWorker.onerror = (err) => {
      console.error('[SpeechEngine] Whisper worker error:', err);
      this.whisperLoading = false;
      this.whisperReady = false;
      this.whisperStatus = 'error';
      if (this.onWhisperStatus) this.onWhisperStatus({ status: 'error', message: err.message });
    };

    this.whisperWorker.postMessage({ type: 'init' });
  }

  /**
   * Transcribe Float32Array 16kHz audio data via Whisper Web Worker.
   */
  _workerTranscribe(audioData) {
    return new Promise((resolve, reject) => {
      if (!this.whisperWorker || !this.whisperReady) {
        reject(new Error('Whisper worker not ready'));
        return;
      }
      const id = ++this._whisperReqId;
      this._whisperPending.set(id, { resolve, reject });
      this.whisperWorker.postMessage({ type: 'transcribe', id, audioData }, [audioData.buffer]);
    });
  }

  /**
   * Helper to ensure a clean microphone MediaStream without destroying user permission handles.
   */
  async ensureMediaStream() {
    if (this.mediaStream && this.mediaStream.active && this.mediaStream.getAudioTracks().length > 0) {
      this.mediaStream.getAudioTracks().forEach(track => { track.enabled = true; });
      return this.mediaStream;
    }
    this.mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        channelCount: 1,
        latency: 0
      },
      video: false
    });
    return this.mediaStream;
  }

  /**
   * Start in-memory audio recording for Whisper ground-truth speech evaluation.
   */
  async startAudioRecording() {
    this.recordedAudioChunks = [];
    this.lastRecordedBlob = null;
    this.lastWhisperResult = null;

    try {
      const stream = await this.ensureMediaStream();
      if (typeof MediaRecorder !== 'undefined') {
        const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : (MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '');

        const options = mimeType ? { mimeType } : undefined;
        this.mediaRecorder = new MediaRecorder(stream, options);

        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            this.recordedAudioChunks.push(event.data);
          }
        };

        this.mediaRecorder.start(200);
      }
    } catch (err) {
      console.warn('[SpeechEngine] Audio recording setup note:', err);
    }
  }

  /**
   * Stop audio recording and resolve with recorded audio Blob.
   */
  stopAudioRecording() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve(this.lastRecordedBlob);
        return;
      }

      this.mediaRecorder.onstop = () => {
        try {
          const mimeType = this.mediaRecorder.mimeType || 'audio/webm';
          this.lastRecordedBlob = new Blob(this.recordedAudioChunks, { type: mimeType });
          resolve(this.lastRecordedBlob);
        } catch (e) {
          resolve(null);
        }
      };

      try {
        this.mediaRecorder.stop();
      } catch (e) {
        resolve(null);
      }
    });
  }

  /**
   * Resample an audio blob into a 16,000 Hz mono Float32Array for Whisper model input.
   */
  async resampleAudioBlobTo16k(blob) {
    if (!blob || blob.size === 0) return null;
    try {
      const arrayBuffer = await blob.arrayBuffer();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const tempAudioCtx = new AudioCtx();
      const decodedBuffer = await tempAudioCtx.decodeAudioData(arrayBuffer);
      await tempAudioCtx.close();

      const targetSampleRate = 16000;
      const numChannels = 1;
      const targetLength = Math.max(1, Math.ceil(decodedBuffer.duration * targetSampleRate));
      const offlineCtx = new OfflineAudioContext(numChannels, targetLength, targetSampleRate);

      const bufferSource = offlineCtx.createBufferSource();
      bufferSource.buffer = decodedBuffer;
      bufferSource.connect(offlineCtx.destination);
      bufferSource.start(0);

      const renderedBuffer = await offlineCtx.startRendering();
      return renderedBuffer.getChannelData(0);
    } catch (err) {
      console.warn('[SpeechEngine] resampleAudioBlobTo16k error:', err);
      return null;
    }
  }

  /**
   * Run Whisper evaluation if worker is ready and recorded audio exists.
   * Resolves with the final assessment report (enhanced by Whisper ground-truth if available).
   */
  async generateFinalAssessment() {
    const baseReport = this.getFinalSpeakingAssessment();

    if (!this.lastRecordedBlob || !this.whisperReady) {
      return baseReport;
    }

    try {
      const audioData = await this.resampleAudioBlobTo16k(this.lastRecordedBlob);
      if (!audioData || audioData.length < 1600) {
        return baseReport;
      }

      // Transcribe via Whisper Web Worker with a safe timeout of 10 seconds
      const transcribePromise = this._workerTranscribe(audioData);
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Whisper transcription timed out')), 10000)
      );

      const whisperResult = await Promise.race([transcribePromise, timeoutPromise]);
      this.lastWhisperResult = whisperResult;

      return this.computeWhisperEnhancedAssessment(whisperResult, baseReport);
    } catch (err) {
      console.warn('[SpeechEngine] Whisper evaluation note, using base assessment:', err);
      return baseReport;
    }
  }

  /**
   * Compute ground-truth CEFR assessment and exact phonation WPM from Whisper chunks.
   */
  computeWhisperEnhancedAssessment(whisperResult, baseReport) {
    if (!whisperResult || !whisperResult.chunks || whisperResult.chunks.length === 0) {
      return baseReport;
    }

    const chunks = whisperResult.chunks;
    const spokenTokens = [];

    // Extract all spoken words with timestamps
    for (const chunk of chunks) {
      const words = chunk.text.trim().split(/\s+/);
      const [chunkStart, chunkEnd] = Array.isArray(chunk.timestamp) ? chunk.timestamp : [0, 0];
      const duration = Math.max(0.01, (chunkEnd || 0) - (chunkStart || 0));
      const wordDuration = duration / Math.max(1, words.length);

      words.forEach((w, idx) => {
        const clean = this.cleanWord(w);
        if (clean) {
          spokenTokens.push({
            raw: w,
            clean: clean,
            start: (chunkStart || 0) + (idx * wordDuration),
            end: (chunkStart || 0) + ((idx + 1) * wordDuration)
          });
        }
      });
    }

    if (spokenTokens.length === 0) {
      return baseReport;
    }

    // 1. Phonation duration (articulate speaking time excluding initial/terminal dead silences)
    const firstWordStart = spokenTokens[0].start || 0;
    const lastWordEnd = spokenTokens[spokenTokens.length - 1].end || (this.elapsedSeconds || 1);
    const activeSpeechDuration = Math.max(0.5, lastWordEnd - firstWordStart);
    const activeMinutes = activeSpeechDuration / 60;

    // 2. High-precision Target Token Alignment
    let spokenIdx = 0;
    let matchedCount = 0;
    let deviationCount = 0;
    let omittedCount = 0;

    const evaluatedTokens = this.targetTokens.map(t => ({ ...t }));

    for (let i = 0; i < evaluatedTokens.length; i++) {
      const target = evaluatedTokens[i];
      let bestSim = 0;
      let bestIdx = -1;

      // Look ahead up to 6 spoken words for best match
      const windowEnd = Math.min(spokenTokens.length, spokenIdx + 6);
      for (let j = spokenIdx; j < windowEnd; j++) {
        const candidate = spokenTokens[j];
        const sim = calculateWordSimilarity(target.clean, candidate.clean);
        if (sim > bestSim) {
          bestSim = sim;
          bestIdx = j;
        }
        if (sim === 1.0) break;
      }

      if (bestSim >= 0.80) {
        target.status = 'matched';
        matchedCount++;
        spokenIdx = bestIdx + 1;
      } else if (bestSim >= 0.65 && target.clean.length >= 4 && !isStopWord(target.clean)) {
        target.status = 'deviation';
        deviationCount++;
        spokenIdx = bestIdx + 1;
      } else {
        // Missed or uncaptured word: LEAVE OPEN ('pending'), do not penalize as omitted or mispronounced!
        target.status = 'pending';
      }
    }

    const totalWords = evaluatedTokens.length;
    const capturedWords = matchedCount + deviationCount;
    const discourseWords = Math.max(spokenTokens.length, capturedWords);
    const wpm = Math.round(discourseWords / activeMinutes);

    // Pronunciation accuracy evaluates the phonological precision of captured/vocalized words
    // Missed/uncaptured words remain open and are not penalized
    const pronunciationAccuracy = capturedWords > 0
      ? Math.min(100, Math.round(((matchedCount + (deviationCount * 0.70)) / capturedWords) * 100))
      : 100;

    const readRatio = totalWords > 0
      ? Math.min(100, Math.round((Math.max(capturedWords, spokenTokens.length) / totalWords) * 100))
      : 0;

    // CEFR Speaking Scales (0-5)
    let pronunciationScore = 5.0;
    const pronunciationFeedback = [];
    if (pronunciationAccuracy >= 88) {
      pronunciationScore = 5.0;
      pronunciationFeedback.push("Exceptional phonological precision and phonemic clarity across vocalized vocabulary.");
    } else if (pronunciationAccuracy >= 76) {
      pronunciationScore = 4.2;
      pronunciationFeedback.push("Clear intelligibility with natural intonation. Minor phoneme deviations did not impede comprehension.");
    } else if (pronunciationAccuracy >= 62) {
      pronunciationScore = 3.2;
      pronunciationFeedback.push("Noticeable accent interference or slurred word endings on complex C1 terms. Practice deliberate articulation.");
    } else {
      pronunciationScore = 2.0;
      pronunciationFeedback.push("Noticeable phonological deviations requiring deliberate articulation practice.");
    }

    let fluencyScore = 5.0;
    const fluencyFeedback = [];
    if (wpm >= 130 && wpm <= 165) {
      fluencyScore = 5.0;
      fluencyFeedback.push(`Optimal native-speed pacing at ${wpm} WPM with confident, uninterrupted delivery.`);
    } else if ((wpm >= 110 && wpm < 130) || (wpm > 165 && wpm <= 185)) {
      fluencyScore = 4.0;
      fluencyFeedback.push(`Acceptable speaking rate (${wpm} WPM). Aim for consistent 135-150 WPM cadence with natural thought-group pauses.`);
    } else if (wpm < 110) {
      fluencyScore = 3.0;
      fluencyFeedback.push(`Hesitant pace (${wpm} WPM). Work on smooth transitional phrasing to minimize unnatural pauses.`);
    } else {
      fluencyScore = 3.5;
      fluencyFeedback.push(`Rushed pace (${wpm} WPM). Slow down slightly to emphasize rhetorical stress on key academic vocabulary.`);
    }

    let discourseScore = 5.0;
    const discourseFeedback = [];
    if (readRatio >= 95) {
      discourseScore = 5.0;
      discourseFeedback.push("Comprehensive text articulation: completed full passage without missing structural phrases.");
    } else if (readRatio >= 80) {
      discourseScore = 4.0;
      discourseFeedback.push(`Good textual coverage (${readRatio}%). A few clauses were skipped or incomplete.`);
    } else {
      discourseScore = 2.5;
      discourseFeedback.push(`Incomplete discourse delivery (${readRatio}% coverage). Ensure full sentences are vocalised to completion.`);
    }

    const overallSpeakingTotal = (pronunciationScore + fluencyScore + discourseScore) / 3;
    const overallPercentage = Math.round((overallSpeakingTotal / 5) * 100);

    let speakingBand = "B2 (Vantage)";
    let meetsC1Speaking = false;

    if (overallPercentage >= 85 && pronunciationAccuracy >= 82) {
      speakingBand = "Band 5 (C2 - Exceptional Fluency & Native Cadence)";
      meetsC1Speaking = true;
    } else if (overallPercentage >= 70 && pronunciationAccuracy >= 75) {
      speakingBand = "Band 4 (Estimated C1 - Advanced Level)";
      meetsC1Speaking = true;
    } else if (overallPercentage >= 50) {
      speakingBand = "Band 2-3 (B2 - Competent but Needs Fluidity Practice)";
      meetsC1Speaking = false;
    } else {
      speakingBand = "Band 1 (B1 - Substantial Phonetic Revision Needed)";
      meetsC1Speaking = false;
    }

    const deviatedTokens = evaluatedTokens.filter(t => t.status === 'deviation');
    const matchedTokens = evaluatedTokens.filter(t => t.status === 'matched');

    const deviatedWords = Array.from(new Set(deviatedTokens.map(t => t.text.trim()))).slice(0, 16);
    const omittedWords = []; // Missed words are left open (pending) and not penalized as omitted
    const matchedPolysyllabic = Array.from(new Set(matchedTokens.filter(t => t.clean.length >= 7).map(t => t.text.trim()))).slice(0, 10);

    return {
      pronunciationAccuracy,
      wpm,
      elapsedSeconds: Math.round(activeSpeechDuration),
      rawElapsedSeconds: this.elapsedSeconds,
      matchedCount,
      deviationCount,
      omittedCount,
      totalWords,
      readRatio: Math.min(100, Math.round(readRatio)),
      speakingBand,
      overallPercentage,
      meetsC1Speaking,
      isWhisperGroundTruth: true,
      whisperTranscribedText: whisperResult.text,
      activeSpeechDuration: activeSpeechDuration.toFixed(1),
      scores: {
        pronunciation: { score: Number(pronunciationScore.toFixed(1)), max: 5, feedback: pronunciationFeedback },
        fluency: { score: Number(fluencyScore.toFixed(1)), max: 5, feedback: fluencyFeedback },
        discourse: { score: Number(discourseScore.toFixed(1)), max: 5, feedback: discourseFeedback }
      },
      tokens: evaluatedTokens,
      deviatedWords,
      omittedWords,
      matchedPolysyllabic
    };
  }

  // ================================================================
  // PHASE 1: INDEXEDDB AUDIO CACHE
  // ================================================================

  /**
   * Open (or create) the IndexedDB database for persisting synthesized audio blobs.
   * Non-Isabella voices are expensive to synthesize; IDB ensures instant repeat clicks.
   */
  initIndexedDB() {
    if (!window.indexedDB) return;
    try {
      const req = indexedDB.open('fluentedge-audio', 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('vocab-audio')) {
          db.createObjectStore('vocab-audio');
        }
      };
      req.onsuccess = (e) => {
        this._idb = e.target.result;
        this._idbReady = true;
      };
      req.onerror = () => {
        // IDB unavailable (e.g. private mode Firefox); silently skip caching
        this._idbReady = false;
      };
    } catch (e) {
      this._idbReady = false;
    }
  }

  /** Read a Blob from IndexedDB by key. Returns Promise<Blob|null>. */
  _idbGet(key) {
    return new Promise((resolve) => {
      if (!this._idbReady || !this._idb) { resolve(null); return; }
      try {
        const tx = this._idb.transaction('vocab-audio', 'readonly');
        const req = tx.objectStore('vocab-audio').get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  }

  /** Write a Blob to IndexedDB. Fire-and-forget. */
  _idbSet(key, blob) {
    if (!this._idbReady || !this._idb) return;
    try {
      const tx = this._idb.transaction('vocab-audio', 'readwrite');
      tx.objectStore('vocab-audio').put(blob, key);
    } catch (e) { /* silent */ }
  }

  // ================================================================
  // PHASE 1: STATIC ASSET FAST-PATH
  // ================================================================

  /**
   * Attempt to fetch a pre-rendered static .webm from audio/vocab/{voiceId}/{word}.webm
   * Returns a Blob on success, null on 404 or network error.
   */
  async _fetchStaticAudio(word, voiceId) {
    const safe = word.toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (!safe) return null;
    const url = `${this.staticAudioBase}/${voiceId}/${safe}.webm`;
    try {
      const resp = await fetch(url, { method: 'GET', cache: 'force-cache' });
      if (resp.ok) {
        return await resp.blob();
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  // ================================================================
  // PHASE 1: TACTILE CLICK SOUND
  // ================================================================

  /**
   * Play a soft, instantaneous 'tap' click sound so the button feels
   * responsive before the neural audio arrives.
   * Uses Web Audio API so latency is sub-5ms regardless of OS audio stack.
   */
  playTactileClick() {
    try {
      // Lazily create (or reuse) a shared AudioContext for UI sounds
      if (!this.effectsAudioContext || this.effectsAudioContext.state === 'closed') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.effectsAudioContext = new AudioCtx();
      }
      const ctx = this.effectsAudioContext;
      if (ctx.state === 'suspended') ctx.resume();

      // Synthesise a short, gentle click envelope in-band (no file fetch)
      // Decays from 0.18 to 0 over 45ms — sounds like a soft mechanical key press
      const bufLen = Math.floor(ctx.sampleRate * 0.045);
      if (!this._clickBuffer || this._clickBuffer.length !== bufLen) {
        this._clickBuffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = this._clickBuffer.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          const t = i / bufLen;
          // White noise × exponential decay
          data[i] = (Math.random() * 2 - 1) * 0.18 * Math.exp(-t * 28);
        }
      }

      const src = ctx.createBufferSource();
      src.buffer = this._clickBuffer;

      // Apply gentle high-pass to keep it crisp, not boomy
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 800;

      const gain = ctx.createGain();
      gain.gain.value = 0.55;

      src.connect(hp);
      hp.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch (e) {
      // Non-critical — silently skip if Web Audio unavailable
    }
  }

  // ================================================================
  // PHASE 1: HYBRID VOCAB PLAYBACK  (speakVocabWord)
  // ================================================================

  /**
   * Play pronunciation audio for a vocabulary word using the 3-tier hybrid pipeline:
   *
   *   Tier 1 (0ms)      – Tactile click feedback via Web Audio API
   *   Tier 2 (instant)  – Pre-rendered static .webm asset (HTTP cache)
   *   Tier 3 (fallback) – Kokoro Worker synthesis → IndexedDB cache → play
   *
   * @param {string}   word           - The vocabulary headword to pronounce
   * @param {number}   [speed=0.85]   - Synthesis speed for Worker fallback
   * @param {Function} [onStart]      - Called when audio actually starts playing
   * @param {Function} [onEnd]        - Called when audio finishes
   */
  async speakVocabWord(word, speed = 0.85, onStart = null, onEnd = null) {
    if (!word) return;
    const cleanWord = word.trim();
    const voiceId = this.currentVoiceId;
    const isMale = this.currentGender === 'male';
    const effectiveSpeed = isMale ? speed * 0.94 : speed * 0.96;
    const idbKey = `${voiceId}_${cleanWord.toLowerCase()}`;

    // ── Tier 1: Instant tactile feedback ───────────────────────────
    this.playTactileClick();

    // ── Tier 2: Static pre-rendered asset (bf_isabella only) ────────
    // For non-Isabella voices, jump straight to Tier 3 (Worker)
    let blob = null;

    if (voiceId === 'bf_isabella') {
      blob = await this._fetchStaticAudio(cleanWord, voiceId);
    }

    // ── Check IndexedDB cache for any voice ─────────────────────────
    if (!blob) {
      blob = await this._idbGet(idbKey);
    }

    // ── Tier 3: Worker synthesis → IDB cache ───────────────────────
    if (!blob) {
      if (this.workerReady) {
        try {
          blob = await this._workerSynthesize(cleanWord, voiceId, effectiveSpeed);
          if (blob) this._idbSet(idbKey, blob); // persist for next time
        } catch (workerErr) {
          console.warn('[SpeechEngine] Worker synthesis failed, falling back to legacy:', workerErr);
        }
      } else if (this.isKokoroReady && this.kokoro) {
        // Legacy main-thread Kokoro fallback (when Worker unavailable)
        try {
          const result = await this.kokoro.generate(cleanWord.toLowerCase(), {
            voice: voiceId,
            speed: effectiveSpeed
          });
          blob = result.toBlob();
          if (blob) this._idbSet(idbKey, blob);
        } catch (e) { /* fall through to SpeechSynthesis */ }
      }
    }

    // ── Play the resolved blob ─────────────────────────────────────
    if (blob) {
      this._playBlob(blob, isMale, onStart, onEnd);
    } else {
      // Ultimate fallback: browser native SpeechSynthesis
      this.speakTextBrowserFallback(cleanWord, speed, onEnd, onStart);
    }
  }

  /**
   * Internal helper: play a Blob as audio with acoustic filter applied.
   */
  _playBlob(blob, isMale, onStart, onEnd) {
    this.stopSpeakingModel();
    this.isSpeakingModel = true;

    const audioUrl = URL.createObjectURL(blob);
    const audio = new Audio(audioUrl);
    this.currentAudio = audio;
    this.applyAcousticFilter(audio, isMale);

    audio.oncanplaythrough = () => {
      if (onStart) onStart();
      if (this.onStateChange) this.onStateChange({ status: 'model_speaking' });
    };

    audio.onended = () => {
      this.isSpeakingModel = false;
      URL.revokeObjectURL(audioUrl);
      this.currentAudio = null;
      if (onEnd) onEnd();
      if (this.onStateChange) this.onStateChange({ status: 'idle' });
    };

    audio.onerror = () => {
      URL.revokeObjectURL(audioUrl);
      this.currentAudio = null;
      this.isSpeakingModel = false;
      if (onEnd) onEnd();
    };

    audio.play().catch(() => {
      URL.revokeObjectURL(audioUrl);
      this.currentAudio = null;
      this.isSpeakingModel = false;
      if (onEnd) onEnd();
    });
  }

  /**
   * Set target essay text to be read aloud
   */
  setTargetText(text) {
    // Break into tokens while preserving original casing and punctuation for display
    const rawWords = text.trim().split(/\s+/);
    this.targetTokens = rawWords.map((word, idx) => ({
      index: idx,
      text: word,
      clean: word.toLowerCase().replace(/[^a-z0-9]/g, ''),
      status: 'pending' // 'pending' | 'matched' | 'deviation' | 'omitted'
    })).filter(w => w.clean.length > 0);

    this.currentWordIndex = 0;
    this.confirmedWordIndex = 0;
    this.beaconIndex = 0;
    this.confirmedBeaconIndex = 0;
    this._smoothedWpm = 0;
    this.spokenTranscripts = [];
    this.elapsedSeconds = 0;
    if (this._autoStopTimer) {
      clearTimeout(this._autoStopTimer);
      this._autoStopTimer = null;
    }

    // Phase 2: JSGF Grammar Biasing (SpeechGrammarList)
    // Biases cloud ASR acoustic decoder beam search with the essay's exact vocabulary,
    // dramatically accelerating confidence convergence on polysyllabic C1/C2 terms.
    const SpeechGrammarList = window.SpeechGrammarList || window.webkitSpeechGrammarList;
    if (SpeechGrammarList) {
      try {
        if (!this.recognition) this.initRecognition();
        const uniqueWords = Array.from(new Set(this.targetTokens.map(t => t.clean))).filter(w => w.length > 1);
        if (uniqueWords.length > 0 && this.recognition) {
          const grammar = `#JSGF V1.0 UTF-8; grammar essayWords; public <word> = ${uniqueWords.join(' | ')} ;`;
          const speechRecognitionList = new SpeechGrammarList();
          speechRecognitionList.addFromString(grammar, 1.0);
          this.recognition.grammars = speechRecognitionList;
        }
      } catch (e) {
        // SpeechGrammarList is optional across some browser configurations; gracefully continue
      }
    }
  }

  /**
   * Align spoken stream with target tokens
   */
  /**
   * Align spoken stream with target tokens with fast-speech lookahead and interim stability
   * @param {string} spokenText - raw transcript text
   * @param {boolean} isFinal - whether this chunk has been finalized by ASR
   */
  processSpokenSpeech(spokenText, isFinal = false) {
    const spokenWords = spokenText.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().split(/\s+/);
    if (!spokenWords.length) return;

    // Fast-speech contraction / variant normalization
    const expandWord = (w) => {
      const map = {
        'cant': 'cannot',
        'wont': 'will not',
        'dont': 'do not',
        'didnt': 'did not',
        'isnt': 'is not',
        'arent': 'are not',
        'wasnt': 'was not',
        'werent': 'were not',
        'gonna': 'going to',
        'wanna': 'want to',
        'ive': 'i have',
        'youve': 'you have',
        'weve': 'we have',
        'theyve': 'they have',
        'im': 'i am',
        'youre': 'you are',
        'theyre': 'they are',
        'heres': 'here is',
        'theres': 'there is',
        'whats': 'what is',
        'couldnt': 'could not',
        'shouldnt': 'should not',
        'wouldnt': 'would not'
      };
      return map[w] || w;
    };

    // For interim evaluation: reset tokens from confirmedWordIndex back to pending
    // so provisional updates don't falsely lock tokens or trigger phantom omissions
    if (!isFinal) {
      for (let i = this.confirmedWordIndex; i < this.targetTokens.length; i++) {
        if (this.targetTokens[i].status !== 'pending') {
          this.targetTokens[i].status = 'pending';
        }
      }
    }

    let targetIdx = this.confirmedWordIndex;

    for (let sIdx = 0; sIdx < spokenWords.length; sIdx++) {
      if (targetIdx >= this.targetTokens.length) break;

      const rawSpoken = spokenWords[sIdx];
      const spokenWord = expandWord(rawSpoken);
      const targetWord = this.targetTokens[targetIdx];
      const similarity = calculateWordSimilarity(spokenWord, targetWord.clean);

      const isDirectMatch = similarity >= 0.80;
      const isPrefixMatch = (spokenWord.length >= 3 && targetWord.clean.startsWith(spokenWord)) ||
                            (targetWord.clean.length >= 4 && spokenWord.startsWith(targetWord.clean.slice(0, 3)));

      // Direct match or fast-speech word-onset prefix snap
      if (isDirectMatch || isPrefixMatch) {
        targetWord.status = 'matched';
        targetIdx++;
      } else {
        // Beacon Milestone Lookahead:
        // When the user speaks an upcoming word, look ahead to match it.
        // CRITICAL: Any skipped or uncaptured words in between REMAIN 'pending' (OPEN).
        // They are NEVER marked as 'omitted' or graded mid-speaking.
        let foundAhead = false;
        const baseHorizon = isFinal ? 6 : 3;
        const allowedHorizon = isStopWord(spokenWord) ? 1 : baseHorizon;
        const maxLookahead = Math.min(allowedHorizon, this.targetTokens.length - targetIdx - 1);

        for (let lookahead = 1; lookahead <= maxLookahead; lookahead++) {
          const aheadWord = this.targetTokens[targetIdx + lookahead];
          const aheadSim = calculateWordSimilarity(spokenWord, aheadWord.clean);
          const isAheadPrefix = (spokenWord.length >= 3 && aheadWord.clean.startsWith(spokenWord));

          // Distinctive match threshold
          const threshold = lookahead === 1 ? 0.78 : 0.82;

          if (aheadSim >= threshold || isAheadPrefix) {
            // Milestone match found!
            aheadWord.status = 'matched';
            targetIdx = targetIdx + lookahead + 1;
            foundAhead = true;
            break;
          }
        }

        // If not found ahead, check if this is an accidental repetition/stumble of the immediately previous token
        if (!foundAhead && targetIdx > 0) {
          const prevToken = this.targetTokens[targetIdx - 1];
          if (calculateWordSimilarity(spokenWord, prevToken.clean) >= 0.80) {
            // User repeated previous word (natural fast-speech stumble) - ignore without advancing or penalizing
            continue;
          }
        }
      }
    }

    this.currentWordIndex = Math.min(targetIdx, this.targetTokens.length);
    if (isFinal) {
      this.confirmedWordIndex = this.currentWordIndex;
    }

    // Fix 5: beaconIndex advances on both interim and final (for teleprompter highlight)
    // confirmedBeaconIndex only advances on final chunks (used for WPM)
    this.beaconIndex = Math.max(this.beaconIndex || 0, this.currentWordIndex);
    if (isFinal) {
      this.confirmedBeaconIndex = Math.max(this.confirmedBeaconIndex || 0, this.currentWordIndex);
    }

    // Calculate real-time metrics
    const matchedCount = this.targetTokens.filter(t => t.status === 'matched').length;
    const deviationCount = this.targetTokens.filter(t => t.status === 'deviation').length;
    const capturedCount = matchedCount + deviationCount;
    // Real-time accuracy evaluates vocalized words only, without penalizing uncaptured/open words
    const accuracy = capturedCount > 0
      ? Math.min(100, Math.round(((matchedCount + (deviationCount * 0.7)) / capturedCount) * 100))
      : 100;

    // Fix 2 + Fix 3: WPM uses confirmedBeaconIndex only, plus EMA smoothing and warm-up guard
    const minutes = Math.max(0.1, this.elapsedSeconds / 60);
    const discourseWords = Math.max(this.confirmedBeaconIndex || 0, matchedCount + deviationCount);
    const rawWpm = Math.round(discourseWords / minutes);
    // EMA smoothing (α=0.3): new value pulls 30% toward raw reading, 70% from history
    this._smoothedWpm = this._smoothedWpm
      ? Math.round(0.7 * this._smoothedWpm + 0.3 * rawWpm)
      : rawWpm;
    // Warm-up guard: suppress WPM display for first 8s to avoid divide-by-tiny-number spikes
    const wpm = this.elapsedSeconds >= 8 ? this._smoothedWpm : 0;

    if (this.onWordUpdate) {
      this.onWordUpdate({
        tokens: this.targetTokens,
        currentIndex: this.currentWordIndex,
        matchedCount,
        deviationCount,
        accuracy,
        wpm,
        elapsedSeconds: this.elapsedSeconds
      });
    }

    // Automatic Completion Guard:
    // When the speaker reaches the final word of the text, automatically conclude
    // the recording session after a short buffer (~500ms) to ensure full trailing
    // audio capture into MediaRecorder for Whisper ground truth.
    const isCompleted = this.targetTokens.length > 0 && this.currentWordIndex >= this.targetTokens.length;
    if (this.isListening && isCompleted) {
      if (!this._autoStopTimer) {
        const delay = (isFinal && this.confirmedWordIndex >= this.targetTokens.length) ? 400 : 550;
        this._autoStopTimer = setTimeout(() => {
          this._autoStopTimer = null;
          if (this.isListening && this.currentWordIndex >= this.targetTokens.length) {
            if (this.onComplete) {
              this.onComplete();
            }
          }
        }, delay);
      }
    } else {
      // If an interim fluctuation momentarily leaped to the end and then rolled back, cancel timer
      if (this._autoStopTimer && this.currentWordIndex < this.targetTokens.length) {
        clearTimeout(this._autoStopTimer);
        this._autoStopTimer = null;
      }
    }
  }

  async startListening(canvasElement) {
    if (this._autoStopTimer) {
      clearTimeout(this._autoStopTimer);
      this._autoStopTimer = null;
    }

    if (!this.isSpeechSupported()) {
      if (this.onError) this.onError("Your browser does not support Speech Recognition. Try Chrome, Edge, or Safari.");
      return;
    }

    if (this.isListening) return;

    try {
      // Warm up/retain media stream so Chrome maintains the tab's microphone permission context
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        this.ensureMediaStream().catch(() => {});
      }
      if (!this.recognition) {
        this.initRecognition();
      }
      this.recognition.start();

      // Start recording audio stream for Whisper ground-truth assessment
      this.startAudioRecording().catch(err => {
        console.warn("[SpeechEngine] Whisper audio recording initialization note:", err);
      });

      // Start visualizer non-blockingly with micro-delay so speech recognition grabs audio driver first
      if (canvasElement) {
        setTimeout(() => {
          if (this.isListening) {
            this.startAudioVisualizer(canvasElement).catch(err => {
              console.warn("Visualizer optional mic stream error:", err);
            });
          }
        }, 60);
      }
    } catch (err) {
      if (err.name !== 'InvalidStateError') {
        console.error("Failed to start speech recognition:", err);
        if (this.onError) this.onError("Could not start microphone: " + err.message);
      }
    }
  }

  async stopListening() {
    if (this._autoStopTimer) {
      clearTimeout(this._autoStopTimer);
      this._autoStopTimer = null;
    }
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
    }
    this.isListening = false;
    this.stopDurationTracker();
    await this.stopAudioRecording();
    this.stopAudioVisualizer();
    if (this.onStateChange) this.onStateChange({ status: 'idle' });
  }

  startDurationTracker() {
    this.stopDurationTracker();
    this.durationInterval = setInterval(() => {
      this.elapsedSeconds++;
      if (this.onMetricsUpdate) {
        // Fix 2 + Fix 3: clock-tick WPM also uses confirmedBeaconIndex + EMA + warm-up guard
        const minutes = Math.max(0.1, this.elapsedSeconds / 60);
        const matchedCount = this.targetTokens.filter(t => t.status === 'matched').length;
        const deviationCount = this.targetTokens.filter(t => t.status === 'deviation').length;
        const discourseWords = Math.max(this.confirmedBeaconIndex || 0, matchedCount + deviationCount);
        const rawWpm = Math.round(discourseWords / minutes);
        // Refresh EMA on every clock tick even between ASR results
        this._smoothedWpm = this._smoothedWpm
          ? Math.round(0.7 * this._smoothedWpm + 0.3 * rawWpm)
          : rawWpm;
        const wpm = this.elapsedSeconds >= 8 ? this._smoothedWpm : 0;
        this.onMetricsUpdate({ elapsedSeconds: this.elapsedSeconds, wpm });
      }
    }, 1000);
  }

  stopDurationTracker() {
    if (this.durationInterval) {
      clearInterval(this.durationInterval);
      this.durationInterval = null;
    }
  }

  /**
   * Final C1/C2 Speaking Assessment based on recorded performance
   */
  getFinalSpeakingAssessment() {
    const totalWords = this.targetTokens.length;
    const matchedCount = this.targetTokens.filter(t => t.status === 'matched').length;
    const deviationCount = this.targetTokens.filter(t => t.status === 'deviation').length;
    const capturedWords = matchedCount + deviationCount;
    const omittedCount = 0; // Missed words are left open (pending) and not penalized as omitted

    // Fix 2: Final report also uses confirmedBeaconIndex (not inflated interim beacon)
    const readRatio = totalWords > 0 ? (Math.max(capturedWords, (this.confirmedBeaconIndex || 0)) / totalWords) : 0;

    const minutes = Math.max(0.1, this.elapsedSeconds / 60);
    const discourseWords = Math.max(this.confirmedBeaconIndex || 0, capturedWords);
    // Use the final smoothed WPM if available, otherwise compute fresh from confirmed data
    const wpm = this._smoothedWpm > 0 ? this._smoothedWpm : Math.round(discourseWords / minutes);

    // Accuracy % evaluated solely on vocalized/captured words (not grading missed words)
    const pronunciationAccuracy = capturedWords > 0 
      ? Math.min(100, Math.round(((matchedCount + (deviationCount * 0.70)) / capturedWords) * 100))
      : 100;

    // CEFR Speaking Scales (0-5)
    // 1. Pronunciation (Individual sounds, stress, intelligibility)
    let pronunciationScore = 5.0;
    const pronunciationFeedback = [];
    if (pronunciationAccuracy >= 90) {
      pronunciationScore = 5.0;
      pronunciationFeedback.push("Exceptional phonological precision and phonemic clarity across vocalized vocabulary.");
    } else if (pronunciationAccuracy >= 78) {
      pronunciationScore = 4.2;
      pronunciationFeedback.push("Clear intelligibility with natural intonation. Minor phoneme deviations did not impede comprehension.");
    } else if (pronunciationAccuracy >= 65) {
      pronunciationScore = 3.2;
      pronunciationFeedback.push("Noticeable accent interference or slurred word endings on complex C1 terms. Requires stress pattern practice.");
    } else {
      pronunciationScore = 2.0;
      pronunciationFeedback.push("Noticeable phonological deviations on complex terms requiring deliberate articulation practice.");
    }

    // 2. Fluency & Discourse Speed (C1/C2 Target: 130 - 160 WPM)
    let fluencyScore = 5.0;
    const fluencyFeedback = [];
    if (wpm >= 130 && wpm <= 165) {
      fluencyScore = 5.0;
      fluencyFeedback.push(`Optimal native-speed pacing at ${wpm} WPM with confident, uninterrupted delivery.`);
    } else if ((wpm >= 110 && wpm < 130) || (wpm > 165 && wpm <= 185)) {
      fluencyScore = 4.0;
      fluencyFeedback.push(`Acceptable speaking rate (${wpm} WPM). Aim for consistent 135-150 WPM cadence with natural thought-group pauses.`);
    } else if (wpm < 110) {
      fluencyScore = 3.0;
      fluencyFeedback.push(`Hesitant pace (${wpm} WPM). Work on smooth transitional phrasing to minimize unnatural pauses.`);
    } else {
      fluencyScore = 3.5;
      fluencyFeedback.push(`Rushed pace (${wpm} WPM). Slow down slightly to emphasize rhetorical stress on key academic vocabulary.`);
    }

    // 3. Completion & Discourse Management
    let discourseScore = 5.0;
    const discourseFeedback = [];
    if (readRatio >= 0.90) {
      discourseScore = 5.0;
      discourseFeedback.push("Completed reading full text with coherent rhythm, thought-group boundaries, and steady lung-power control.");
    } else if (readRatio >= 0.70) {
      discourseScore = 3.8;
      discourseFeedback.push(`Read ${Math.round(readRatio * 100)}% of the essay. Strive to complete entire stretch of discourse without fatigue.`);
    } else {
      discourseScore = 2.5;
      discourseFeedback.push(`Incomplete presentation (${Math.round(readRatio * 100)}% completed).`);
    }

    const overallSpeakingTotal = (pronunciationScore + fluencyScore + discourseScore) / 3;
    const overallPercentage = Math.round((overallSpeakingTotal / 5) * 100);

    let speakingBand = "B2 (Vantage)";
    let meetsC1Speaking = false;

    if (overallPercentage >= 85 && pronunciationAccuracy >= 82) {
      speakingBand = "Band 5 (C2 - Exceptional Fluency & Native Cadence)";
      meetsC1Speaking = true;
    } else if (overallPercentage >= 70 && pronunciationAccuracy >= 75) {
      speakingBand = "Band 4 (Estimated C1 - Advanced Level)";
      meetsC1Speaking = true;
    } else if (overallPercentage >= 50) {
      speakingBand = "Band 2-3 (B2 - Competent but Needs Fluidity Practice)";
      meetsC1Speaking = false;
    } else {
      speakingBand = "Band 1 (B1 - Substantial Phonetic Revision Needed)";
      meetsC1Speaking = false;
    }

    const deviatedTokens = this.targetTokens.filter(t => t.status === 'deviation');
    const matchedTokens = this.targetTokens.filter(t => t.status === 'matched');

    const deviatedWords = Array.from(new Set(deviatedTokens.map(t => t.text.trim()))).slice(0, 16);
    const omittedWords = []; // Missed words are left open (pending) and not penalized as omitted
    const matchedPolysyllabic = Array.from(new Set(matchedTokens.filter(t => t.clean.length >= 7).map(t => t.text.trim()))).slice(0, 10);

    return {
      pronunciationAccuracy,
      wpm,
      elapsedSeconds: this.elapsedSeconds,
      matchedCount,
      deviationCount,
      omittedCount,
      totalWords,
      readRatio: Math.round(readRatio * 100),
      speakingBand,
      overallPercentage,
      meetsC1Speaking,
      scores: {
        pronunciation: { score: Number(pronunciationScore.toFixed(1)), max: 5, feedback: pronunciationFeedback },
        fluency: { score: Number(fluencyScore.toFixed(1)), max: 5, feedback: fluencyFeedback },
        discourse: { score: Number(discourseScore.toFixed(1)), max: 5, feedback: discourseFeedback }
      },
      deviatedWords,
      omittedWords,
      matchedPolysyllabic
    };
  }

  /**
   * Set voice selection and adapt recognition language and accent/gender profile
   * Supported: 'bf_emma' (UK Female), 'bm_george' (UK Male), 'af_sarah' (US Female), 'am_adam' (US Male)
   */
  setVoice(voiceId) {
    if (!voiceId) return;
    // Map legacy voice IDs to the tuned mellow & deep models
    if (voiceId === 'bf_emma') voiceId = 'bf_isabella';
    if (voiceId === 'af_sarah' || voiceId === 'af_bella') voiceId = 'af_heart';
    if (voiceId === 'bm_george') voiceId = 'bm_fable';
    if (voiceId === 'am_adam') voiceId = 'am_michael';

    this.currentVoiceId = voiceId;

    if (voiceId.startsWith('bf_')) {
      this.currentAccent = 'uk';
      this.currentGender = 'female';
      if (this.recognition) this.recognition.lang = 'en-GB';
    } else if (voiceId.startsWith('bm_')) {
      this.currentAccent = 'uk';
      this.currentGender = 'male';
      if (this.recognition) this.recognition.lang = 'en-GB';
    } else if (voiceId.startsWith('af_')) {
      this.currentAccent = 'us';
      this.currentGender = 'female';
      if (this.recognition) this.recognition.lang = 'en-US';
    } else if (voiceId.startsWith('am_')) {
      this.currentAccent = 'us';
      this.currentGender = 'male';
      if (this.recognition) this.recognition.lang = 'en-US';
    }

    if (this.onVoiceChange) {
      this.onVoiceChange({
        voiceId: this.currentVoiceId,
        accent: this.currentAccent,
        gender: this.currentGender
      });
    }

    // Prefetch voice binary asynchronously in background network thread (0% CPU)
    this.prefetchVoice(this.currentVoiceId);
  }

  updateEngineStatus(state, message) {
    if (this.onEngineStatusChange) {
      this.onEngineStatusChange({ state, message });
    }
  }

  /**
   * Toggle between Kokoro Neural and Fast Native Speech
   */
  toggleEngineMode() {
    this.engineMode = this.engineMode === 'neural' ? 'native' : 'neural';
    try {
      localStorage.setItem('fluentedge_engine_mode', this.engineMode);
    } catch(e) {}

    const isNeural = this.engineMode === 'neural';
    this.updateEngineStatus(
      isNeural ? (this.isKokoroReady ? 'ready' : 'fallback') : 'fallback',
      isNeural ? (this.isKokoroReady ? 'Kokoro Neural' : 'Loading Neural...') : 'Fast Native (0ms)'
    );
    return this.engineMode;
  }

  /**
   * Pre-fetch voice embedding binary in the background via HTTP cache.
   * Uses browser native fetch to download the 522 KB embedding file into browser HTTP cache
   * with 0% main-thread CPU usage, ensuring zero UI lag.
   */
  prefetchVoice(voiceId) {
    if (!voiceId || this.warmedVoices.has(voiceId)) return;
    this.warmedVoices.add(voiceId);
    const url = `https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/${voiceId}.bin`;
    fetch(url, { mode: 'cors', cache: 'force-cache' }).catch(() => {});
  }

  /**
   * Vocabulary precache stub - background WASM inference disabled to prevent UI lag.
   * Words are synthesized on-demand with 0ms in-memory cache upon first listen.
   */
  async precacheVocabulary(words, voiceId = null) {
    return Promise.resolve();
  }

  /**
   * Initialize Kokoro TTS: prefers off-thread Web Worker (Phase 1);
   * falls back to legacy main-thread model when Worker is unavailable.
   */
  async initKokoro() {
    // ── Primary path: Kokoro ONNX Web Worker (off main thread) ──────
    if (typeof Worker !== 'undefined') {
      this.initWorker();
      // Background HTTP prefetch of voice binaries into browser HTTP cache
      const allVoices = ['bf_isabella', 'bm_fable', 'af_heart', 'am_michael'];
      for (const v of allVoices) {
        this.prefetchVoice(v);
      }
      return; // Worker will call updateEngineStatus when ready
    }

    // ── Legacy fallback: main-thread model (file:// or no Worker support) ──
    await this.initKokoroLegacy();
  }

  /**
   * Legacy main-thread Kokoro initialisation (used as Worker fallback).
   * Preserved for file:// environments and Worker-unavailable scenarios.
   */
  async initKokoroLegacy() {
    if (this.kokoroLoading || this.kokoro) return;
    this.kokoroLoading = true;
    this.updateEngineStatus('initializing', 'Kokoro: Loading...');

    try {
      let KokoroTTS = window.KokoroTTS;
      if (!KokoroTTS) {
        try {
          const mod = await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm');
          KokoroTTS = mod.KokoroTTS;
          window.KokoroTTS = KokoroTTS;
        } catch (e1) {
          try {
            const mod = await import('https://esm.sh/kokoro-js@1.2.1');
            KokoroTTS = mod.KokoroTTS;
            window.KokoroTTS = KokoroTTS;
          } catch (e2) {
            console.warn('Could not import KokoroTTS module from CDNs:', e2);
          }
        }
      }

      if (KokoroTTS) {
        this.updateEngineStatus('initializing', 'Fetching weights...');
        this.kokoro = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
          dtype: 'q8',
          device: 'wasm'
        });
        this.isKokoroReady = true;

        const isNeural = this.engineMode === 'neural';
        this.updateEngineStatus(
          isNeural ? 'ready' : 'fallback',
          isNeural ? 'Kokoro Neural' : 'Fast Native (0ms)'
        );
        console.log('Kokoro TTS (legacy main-thread) initialized: UK (Isabella, Fable) & USA (Heart, Michael).');

        const allVoices = ['bf_isabella', 'bm_fable', 'af_heart', 'am_michael'];
        for (const v of allVoices) {
          this.prefetchVoice(v);
        }
      } else {
        throw new Error('KokoroTTS module could not be retrieved.');
      }
    } catch (err) {
      console.warn('Kokoro neural model unavailable. Falling back to browser speech synthesis:', err);
      this.isKokoroReady = false;
      this.kokoro = null;
      this.updateEngineStatus('fallback', 'Native Speech');
    } finally {
      this.kokoroLoading = false;
    }
  }

  /**
   * Apply cadence adjustment:
   * - Female: Mellow, relaxed cadence (0.97x)
   * - Male: Calm, grounded cadence (0.94x)
   */
  applyAcousticFilter(audioElement, isMale) {
    if (!audioElement) return;
    try {
      audioElement.playbackRate = isMale ? 0.94 : 0.97;
    } catch (e) {}
  }

  /**
   * Play Model Audio using Kokoro Neural TTS (with SpeechSynthesis fallback and instant audioCache)
   */
  async speakText(text, rate = 0.95, onEndCallback = null, onStartCallback = null) {
    this.stopSpeakingModel();

    if (!text || !text.trim()) return;
    const cleanText = text.toLowerCase().trim();
    const isMale = this.currentGender === 'male';
    const effectiveRate = isMale ? rate * 0.94 : rate * 0.96;
    const cacheKey = `${this.currentVoiceId}_${effectiveRate.toFixed(2)}_${cleanText}`;

    // Fast-path: Check in-memory audio cache for 0ms instant playback
    const cachedBlob = this.audioCache.get(cacheKey);
    if (cachedBlob) {
      this.isSpeakingModel = true;
      if (onStartCallback) onStartCallback();
      if (this.onStateChange) this.onStateChange({ status: 'model_speaking' });

      const audioUrl = URL.createObjectURL(cachedBlob);
      const audio = new Audio(audioUrl);
      this.currentAudio = audio;
      this.applyAcousticFilter(audio, isMale);

      audio.onended = () => {
        this.isSpeakingModel = false;
        URL.revokeObjectURL(audioUrl);
        this.currentAudio = null;
        if (onEndCallback) onEndCallback();
        if (this.onStateChange) this.onStateChange({ status: 'idle' });
      };

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        this.currentAudio = null;
        this.speakTextBrowserFallback(text, rate, onEndCallback, onStartCallback);
      };

      await audio.play().catch(e => {
        console.warn("Audio play error, using fallback:", e);
        this.speakTextBrowserFallback(text, rate, onEndCallback, onStartCallback);
      });
      return;
    }

    // If candidate opted for Fast Native, skip Kokoro synthesis
    if (this.engineMode === 'native') {
      this.speakTextBrowserFallback(text, rate, onEndCallback, onStartCallback);
      return;
    }

    // 1. Attempt Kokoro Neural TTS if ready
    if (this.isKokoroReady && this.kokoro) {
      try {
        this.isSpeakingModel = true;
        if (onStartCallback) onStartCallback();
        if (this.onStateChange) this.onStateChange({ status: 'model_speaking' });
        this.updateEngineStatus('synthesizing', 'Synthesizing...');

        const result = await this.kokoro.generate(cleanText, {
          voice: this.currentVoiceId,
          speed: rate
        });
        const audioBlob = result.toBlob();

        // Maintain LRU cache
        if (this.audioCache.size > 80) {
          const firstKey = this.audioCache.keys().next().value;
          this.audioCache.delete(firstKey);
        }
        this.audioCache.set(cacheKey, audioBlob);

        // If stopped during generation, do not play
        if (!this.isSpeakingModel) {
          this.updateEngineStatus('ready', 'Kokoro Neural');
          return;
        }

        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        this.currentAudio = audio;
        this.applyAcousticFilter(audio, isMale);

        audio.onended = () => {
          this.isSpeakingModel = false;
          URL.revokeObjectURL(audioUrl);
          this.currentAudio = null;
          this.updateEngineStatus('ready', 'Kokoro Neural');
          if (onEndCallback) onEndCallback();
          if (this.onStateChange) this.onStateChange({ status: 'idle' });
        };

        audio.onerror = (e) => {
          console.warn("Kokoro audio playback failed, falling back to speech synthesis:", e);
          URL.revokeObjectURL(audioUrl);
          this.currentAudio = null;
          this.updateEngineStatus('ready', 'Kokoro Neural');
          this.speakTextBrowserFallback(text, rate, onEndCallback, onStartCallback);
        };

        await audio.play();
        return;
      } catch (err) {
        console.warn("Kokoro generation error, falling back to browser synthesis:", err);
        this.updateEngineStatus('ready', 'Kokoro Neural');
      }
    }

    // 2. Fallback to SpeechSynthesis
    this.speakTextBrowserFallback(text, rate, onEndCallback, onStartCallback);
  }

  /**
   * Native Browser SpeechSynthesis Fallback matching Accent and Gender
   */
  speakTextBrowserFallback(text, rate = 0.95, onEndCallback = null, onStartCallback = null) {
    if (!this.synth) {
      if (this.onError) this.onError("Speech synthesis is not supported in this browser.");
      return;
    }

    this.stopSpeakingModel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voices = this.synth.getVoices();
    const isUK = this.currentAccent === 'uk';
    const isMale = this.currentGender === 'male';

    let selectedVoice = null;

    if (isUK) {
      const ukVoices = voices.filter(v => v.lang === 'en-GB' || v.lang === 'en_GB' || v.lang.startsWith('en-GB'));
      if (isMale) {
        selectedVoice = ukVoices.find(v => /fable|george|daniel|oliver|ryan|arthur|guy|natural.*male/i.test(v.name)) || ukVoices[1] || ukVoices[0];
      } else {
        selectedVoice = ukVoices.find(v => /isabella|victoria|alice|hazel|susan|libby|sonia|natural.*female/i.test(v.name)) || ukVoices[0];
      }
      if (!selectedVoice) selectedVoice = ukVoices[0];
    } else {
      const usVoices = voices.filter(v => v.lang === 'en-US' || v.lang === 'en_US' || v.lang.startsWith('en-US'));
      if (isMale) {
        selectedVoice = usVoices.find(v => /michael|fenrir|guy|christopher|mark|eric|alex|natural.*male/i.test(v.name)) || usVoices[1] || usVoices[0];
      } else {
        selectedVoice = usVoices.find(v => /heart|bella|jenny|aria|samantha|zira|ava|sara|natural.*female/i.test(v.name)) || usVoices[0];
      }
      if (!selectedVoice) selectedVoice = usVoices[0];
    }

    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang && v.lang.startsWith('en'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    if (isMale) {
      utterance.pitch = 0.88; // Calm & deep
      utterance.rate = rate * 0.94; // Calm, grounded cadence
    } else {
      utterance.pitch = 1.10; // Feminine, warm
      utterance.rate = rate * 0.96; // Mellow, relaxed cadence
    }

    utterance.onstart = () => {
      this.isSpeakingModel = true;
      if (onStartCallback) onStartCallback();
      if (this.onStateChange) this.onStateChange({ status: 'model_speaking' });
    };

    utterance.onend = () => {
      this.isSpeakingModel = false;
      if (onEndCallback) onEndCallback();
      if (this.onStateChange) this.onStateChange({ status: 'idle' });
    };

    utterance.onerror = (e) => {
      console.error("SpeechSynthesis error:", e);
      this.isSpeakingModel = false;
      if (this.onStateChange) this.onStateChange({ status: 'idle' });
    };

    this.synth.speak(utterance);
  }

  stopSpeakingModel() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
    if (this.synth && (this.synth.speaking || this.synth.pending)) {
      try {
        this.synth.cancel();
      } catch (e) {}
    }
    this.isSpeakingModel = false;
  }

  /**
   * Real-time Audio Visualizer with HTML5 Canvas & Web Audio API
   */
  async startAudioVisualizer(canvas) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.audioContext || this.audioContext.state === 'closed') {
        this.audioContext = new AudioCtx();
      } else if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      // Reuse active media stream or obtain via ensureMediaStream
      const stream = await this.ensureMediaStream();
      if (!this.analyser) {
        const source = this.audioContext.createMediaStreamSource(stream);
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 256;
        source.connect(this.analyser);
      }

      const ctx = canvas.getContext('2d');
      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      if (this.visualizerAnimationId) {
        cancelAnimationFrame(this.visualizerAnimationId);
      }

      const draw = () => {
        if (!this.isListening && !this.isDictating) return;

        this.visualizerAnimationId = requestAnimationFrame(draw);
        this.analyser.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / bufferLength) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          barHeight = (dataArray[i] / 255) * (canvas.height * 0.85);

          // Elegant Gold-to-Cyan gradient
          const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
          gradient.addColorStop(0, 'rgba(223, 177, 91, 0.2)');
          gradient.addColorStop(0.6, 'rgba(223, 177, 91, 0.8)');
          gradient.addColorStop(1, 'rgba(78, 205, 196, 1)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.roundRect(x, canvas.height - barHeight, barWidth - 1, barHeight, [3, 3, 0, 0]);
          ctx.fill();

          x += barWidth + 1;
        }
      };

      draw();
    } catch (err) {
      console.warn("Could not start visualizer audio context:", err);
    }
  }

  stopAudioVisualizer() {
    if (this.visualizerAnimationId) {
      cancelAnimationFrame(this.visualizerAnimationId);
      this.visualizerAnimationId = null;
    }
    // Mute tracks while idle so the indicator goes off without destroying the permission handle
    if (this.mediaStream && this.mediaStream.active) {
      this.mediaStream.getAudioTracks().forEach(track => {
        track.enabled = false;
      });
    }
    if (this.audioContext && this.audioContext.state === 'running') {
      try {
        this.audioContext.suspend();
      } catch (e) {
        // ignore
      }
    }
  }

  // ================================================================
  // INDIVIDUAL WORD PRACTICE (REPEAT-AFTER-ME DRILL)
  // ================================================================

  /**
   * Single-word repeat-after-me speech evaluation
   * Uses non-continuous SpeechRecognition with multi-alternative beam decoding
   * and phoneme deviation analysis.
   *
   * @param {string} targetWord - The target vocabulary word to practice
   * @param {Object} [options]
   * @param {Function} [options.onListening] - Called when mic starts listening
   * @param {Function} [options.onInterim] - Called with interim spoken transcript
   * @param {Function} [options.onResult] - Called with evaluation result object
   * @param {Function} [options.onError] - Called with error description string
   * @param {Function} [options.onEnd] - Called when recognition completes
   * @returns {Object|null} Controller with stop() and abort()
   */
  evaluateSingleWordPronunciation(targetWord, options = {}) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (options.onError) {
        options.onError("Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
      }
      return null;
    }

    const cleanTarget = (targetWord || '').toLowerCase().trim().replace(/[^a-z]/g, '');
    if (!cleanTarget) {
      if (options.onError) options.onError("Invalid word for pronunciation practice.");
      return null;
    }

    // Stop continuous reading session if running
    if (this.isListening) {
      this.stopListening();
    }

    // Abort existing single word drill if running
    this.stopSingleWordPronunciation();

    // Warm up/retain media stream so Chrome maintains the tab's microphone permission context
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      this.ensureMediaStream().catch(() => {});
    }

    const recognition = new SpeechRecognition();
    this.singleWordRecognition = recognition;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 5;
    recognition.lang = this.currentAccent === 'uk' ? 'en-GB' : 'en-US';

    let hasReceivedResult = false;
    let safetyTimeout = null;

    const cleanup = () => {
      if (safetyTimeout) {
        clearTimeout(safetyTimeout);
        safetyTimeout = null;
      }
      if (this.singleWordRecognition === recognition) {
        this.singleWordRecognition = null;
      }
      // Keep stream handle alive, but mute tracks while idle so browser indicator turns off
      if (this.mediaStream && this.mediaStream.active) {
        this.mediaStream.getAudioTracks().forEach(track => { track.enabled = false; });
      }
    };

    recognition.onstart = () => {
      if (this.mediaStream && this.mediaStream.active) {
        this.mediaStream.getAudioTracks().forEach(track => { track.enabled = true; });
      }
      if (options.onListening) options.onListening();
      // Safety auto-stop after 7.5 seconds if user stays silent
      safetyTimeout = setTimeout(() => {
        try {
          recognition.stop();
        } catch (_) {}
      }, 7500);
    };

    recognition.onresult = (event) => {
      let bestSimilarity = 0;
      let bestSpokenWord = '';
      const allHypotheses = [];

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        for (let alt = 0; alt < res.length; alt++) {
          const hypText = (res[alt].transcript || '').trim();
          if (!hypText) continue;
          allHypotheses.push(hypText);

          const cleanHyp = hypText.toLowerCase().replace(/[^a-z\s]/g, '').trim();
          // 1. Direct whole-string similarity
          const simDirect = calculateWordSimilarity(cleanTarget, cleanHyp);
          if (simDirect > bestSimilarity) {
            bestSimilarity = simDirect;
            bestSpokenWord = cleanHyp;
          }

          // 2. If multi-word utterance (e.g. "the algorithm"), match individual words
          const tokens = cleanHyp.split(/\s+/).filter(Boolean);
          for (const token of tokens) {
            const tokenSim = calculateWordSimilarity(cleanTarget, token);
            if (tokenSim > bestSimilarity) {
              bestSimilarity = tokenSim;
              bestSpokenWord = token;
            }
          }
        }
      }

      if (event.results[0] && event.results[0].isFinal) {
        hasReceivedResult = true;
        const similarityPct = Math.round(bestSimilarity * 100);
        const isMastered = similarityPct >= 82;

        let status = 'deviated';
        let feedback = '';

        const phonetics = getWordSyllableAndStress(cleanTarget);
        const stressedSyl = phonetics.syllables[phonetics.stressedIdx] || cleanTarget;

        if (similarityPct >= 95) {
          status = 'mastered';
          feedback = `Outstanding RP articulation! Flawless vowel resonance and crisp consonant release.`;
        } else if (isMastered) {
          status = 'mastered';
          feedback = `Target standard achieved (${similarityPct}% match)! Syllable stress on "${stressedSyl.toUpperCase()}" aligns with native model cadence.`;
        } else if (similarityPct >= 60) {
          status = 'close';
          if (cleanTarget.endsWith('s') || cleanTarget.endsWith('ts') || cleanTarget.endsWith('kts') || cleanTarget.endsWith('ed')) {
            feedback = `Close attempt (${similarityPct}%). Ensure full release of the final consonant cluster without swallowing the coda.`;
          } else {
            feedback = `Close attempt (${similarityPct}%). Emphasize tonic syllable "${stressedSyl.toUpperCase()}" and keep unstressed vowels neutral.`;
          }
        } else {
          status = 'deviated';
          feedback = `Phonetic divergence detected (recognized: "${bestSpokenWord || 'unclear'}"). Listen to the model voice, calibrate syllable cadence, and repeat.`;
        }

        if (options.onResult) {
          options.onResult({
            targetWord: cleanTarget,
            spokenWord: bestSpokenWord || (allHypotheses[0] || ''),
            similarity: bestSimilarity,
            similarityPct,
            isMastered,
            status,
            feedback,
            allHypotheses,
            phonetics
          });
        }
      } else if (options.onInterim) {
        options.onInterim(allHypotheses[0] || '');
      }
    };

    recognition.onerror = (event) => {
      cleanup();
      console.warn("[SpeechEngine] Single word recognition error:", event.error);
      if (event.error === 'no-speech') {
        if (!hasReceivedResult && options.onError) {
          options.onError("No speech was detected. Tap the microphone and repeat the word clearly.");
        }
      } else if (event.error === 'not-allowed') {
        if (options.onError) {
          options.onError("Microphone permission was denied. Please allow microphone access to practice.");
        }
      } else if (event.error === 'aborted') {
        // Aborted cleanly by user or timer
      } else {
        if (options.onError) {
          options.onError(`Audio recognition notice (${event.error}). Please try again.`);
        }
      }
    };

    recognition.onend = () => {
      cleanup();
      if (options.onEnd) options.onEnd();
    };

    try {
      recognition.start();
    } catch (err) {
      cleanup();
      if (options.onError) options.onError("Could not initialize microphone. Please try again.");
    }

    return {
      stop: () => {
        try { recognition.stop(); } catch (_) {}
        cleanup();
      },
      abort: () => {
        try { recognition.abort(); } catch (_) {}
        cleanup();
      }
    };
  }

  /**
   * Stop any active single-word pronunciation recording immediately
   */
  stopSingleWordPronunciation() {
    if (this.singleWordRecognition) {
      try {
        this.singleWordRecognition.abort();
      } catch (_) {}
      this.singleWordRecognition = null;
    }
  }

  /**
   * Free-form continuous speech dictation for Communication Lab (Stage 4).
   * Reuses browser SpeechRecognition, accent settings, and AudioVisualizer
   * without coupling to Stage 3's scripted teleprompter tokens.
   */
  async startFreeDictation(options = {}) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (options.onError) {
        options.onError('Speech recognition is not supported in this browser. Please type your response or use Google Chrome / Microsoft Edge.');
      }
      return false;
    }

    if (this.isListening) {
      await this.stopListening();
    }
    this.stopSingleWordPronunciation();
    this.stopFreeDictation();

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      this.ensureMediaStream().catch(() => {});
    }

    const recognition = new SpeechRecognition();
    this.freeDictationRecognition = recognition;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.lang = this.currentAccent === 'uk' ? 'en-GB' : 'en-US';

    this.isDictating = true;
    const startMs = Date.now();
    let finalTranscript = '';

    this._dictationTimer = setInterval(() => {
      if (!this.isDictating) return;
      const elapsedSec = Math.max(1, Math.round((Date.now() - startMs) / 1000));
      const words = finalTranscript.trim() ? finalTranscript.trim().split(/\s+/).length : 0;
      const wpm = elapsedSec >= 5 ? Math.round((words / elapsedSec) * 60) : 0;
      if (options.onMetrics) options.onMetrics({ elapsedSeconds: elapsedSec, wordCount: words, wpm });
    }, 1000);

    recognition.onstart = () => {
      if (this.mediaStream && this.mediaStream.active) {
        this.mediaStream.getAudioTracks().forEach(track => { track.enabled = true; });
      }
      if (options.onStart) options.onStart();
      if (options.canvas) {
        setTimeout(() => {
          if (this.isDictating) {
            this.startAudioVisualizer(options.canvas).catch(() => {});
          }
        }, 60);
      }
    };

    recognition.onresult = (event) => {
      let interimChunk = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = (event.results[i][0]?.transcript || '').trim();
        if (!chunk) continue;
        if (event.results[i].isFinal) {
          finalTranscript = finalTranscript ? `${finalTranscript} ${chunk}` : chunk;
        } else {
          interimChunk = interimChunk ? `${interimChunk} ${chunk}` : chunk;
        }
      }
      if (options.onTranscript) {
        options.onTranscript({
          finalText: finalTranscript.trim(),
          interimText: interimChunk.trim()
        });
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'no-speech') return;
      if (event.error === 'not-allowed') {
        if (options.onError) options.onError('Microphone permission denied. You can continue typing your response.');
        this.stopFreeDictation();
      } else if (event.error === 'network') {
        if (options.onError) options.onError('Speech recognition network error. Chrome or Edge is recommended; text input remains available.');
        this.stopFreeDictation();
      } else if (event.error === 'audio-capture') {
        if (options.onError) options.onError('No active microphone detected. Please type your response or verify mic settings.');
        this.stopFreeDictation();
      }
    };

    recognition.onend = () => {
      if (this.isDictating && this.freeDictationRecognition === recognition) {
        setTimeout(() => {
          if (!this.isDictating || this.freeDictationRecognition !== recognition) return;
          try { recognition.start(); } catch (_) {}
        }, 100);
        return;
      }
      if (options.onStop) {
        const elapsedSec = Math.max(1, Math.round((Date.now() - startMs) / 1000));
        const words = finalTranscript.trim() ? finalTranscript.trim().split(/\s+/).length : 0;
        const wpm = elapsedSec >= 4 ? Math.round((words / elapsedSec) * 60) : 0;
        options.onStop({ finalText: finalTranscript.trim(), elapsedSeconds: elapsedSec, wpm });
      }
    };

    try {
      recognition.start();
      return true;
    } catch (err) {
      this.stopFreeDictation();
      if (options.onError) options.onError('Could not start microphone dictation. Please use the text input.');
      return false;
    }
  }

  /**
   * Stop any active Communication Lab free-form dictation cleanly
   */
  stopFreeDictation() {
    const wasDictating = this.isDictating;
    this.isDictating = false;
    if (this._dictationTimer) {
      clearInterval(this._dictationTimer);
      this._dictationTimer = null;
    }
    if (this.freeDictationRecognition) {
      const rec = this.freeDictationRecognition;
      this.freeDictationRecognition = null;
      try { rec.stop(); } catch (_) {}
    }
    if (wasDictating) {
      this.stopAudioVisualizer();
    }
  }

  /**
   * Helper to retrieve syllable & stress information for a given word
   */
  getWordSyllableAndStress(word) {
    return getWordSyllableAndStress(word);
  }
}

// ================================================================
// PHONETIC & ARTICULATORY HELPERS
// ================================================================

/**
 * Curated C1/C2 vocabulary phonetic dictionary with exact syllabification
 * and tonic primary stress index.
 */
const KNOWN_WORD_PHONETICS = {
  'algorithmic': { syllables: ['al', 'go', 'rith', 'mic'], stressedIdx: 2 },
  'paradigm': { syllables: ['par', 'a', 'digm'], stressedIdx: 0 },
  'paradigms': { syllables: ['par', 'a', 'digms'], stressedIdx: 0 },
  'ubiquitous': { syllables: ['u', 'biq', 'ui', 'tous'], stressedIdx: 1 },
  'juxtaposition': { syllables: ['jux', 'ta', 'po', 'si', 'tion'], stressedIdx: 3 },
  'proliferation': { syllables: ['pro', 'lif', 'er', 'a', 'tion'], stressedIdx: 3 },
  'concomitant': { syllables: ['con', 'com', 'i', 'tant'], stressedIdx: 1 },
  'dichotomy': { syllables: ['di', 'chot', 'o', 'my'], stressedIdx: 1 },
  'ameliorate': { syllables: ['a', 'mel', 'io', 'rate'], stressedIdx: 1 },
  'ameliorating': { syllables: ['a', 'mel', 'io', 'rat', 'ing'], stressedIdx: 1 },
  'mitigate': { syllables: ['mit', 'i', 'gate'], stressedIdx: 0 },
  'mitigating': { syllables: ['mit', 'i', 'gat', 'ing'], stressedIdx: 0 },
  'pervasive': { syllables: ['per', 'va', 'sive'], stressedIdx: 1 },
  'hegemony': { syllables: ['he', 'gem', 'o', 'ny'], stressedIdx: 1 },
  'quintessential': { syllables: ['quin', 'tes', 'sen', 'tial'], stressedIdx: 2 },
  'ephemeral': { syllables: ['e', 'phem', 'er', 'al'], stressedIdx: 1 },
  'surreptitious': { syllables: ['sur', 'rep', 'ti', 'tious'], stressedIdx: 2 },
  'inexorable': { syllables: ['in', 'ex', 'or', 'a', 'ble'], stressedIdx: 1 },
  'pernicious': { syllables: ['per', 'ni', 'cious'], stressedIdx: 1 },
  'equivocal': { syllables: ['e', 'quiv', 'o', 'cal'], stressedIdx: 1 },
  'anomalous': { syllables: ['a', 'nom', 'a', 'lous'], stressedIdx: 1 },
  'esoteric': { syllables: ['es', 'o', 'ter', 'ic'], stressedIdx: 2 },
  'recalcitrant': { syllables: ['re', 'cal', 'ci', 'trant'], stressedIdx: 1 },
  'cacophony': { syllables: ['ca', 'coph', 'o', 'ny'], stressedIdx: 1 },
  'enervate': { syllables: ['en', 'er', 'vate'], stressedIdx: 0 },
  'obfuscate': { syllables: ['ob', 'fus', 'cate'], stressedIdx: 0 },
  'substantiate': { syllables: ['sub', 'stan', 'ti', 'ate'], stressedIdx: 1 },
  'disparate': { syllables: ['dis', 'pa', 'rate'], stressedIdx: 0 },
  'disseminate': { syllables: ['dis', 'sem', 'i', 'nate'], stressedIdx: 1 },
  'salient': { syllables: ['sa', 'li', 'ent'], stressedIdx: 0 },
  'deleterious': { syllables: ['del', 'e', 'te', 'ri', 'ous'], stressedIdx: 2 },
  'pragmatic': { syllables: ['prag', 'mat', 'ic'], stressedIdx: 1 },
  'stringent': { syllables: ['strin', 'gent'], stressedIdx: 0 },
  'tenuous': { syllables: ['ten', 'u', 'ous'], stressedIdx: 0 },
  'unprecedented': { syllables: ['un', 'prec', 'e', 'den', 'ted'], stressedIdx: 1 },
  'infrastructure': { syllables: ['in', 'fra', 'struc', 'ture'], stressedIdx: 0 },
  'subversive': { syllables: ['sub', 'ver', 'sive'], stressedIdx: 1 },
  'syntactic': { syllables: ['syn', 'tac', 'tic'], stressedIdx: 1 },
  'catenation': { syllables: ['cat', 'e', 'na', 'tion'], stressedIdx: 2 },
  'cadence': { syllables: ['ca', 'dence'], stressedIdx: 0 },
  'intelligibility': { syllables: ['in', 'tel', 'li', 'gi', 'bil', 'i', 'ty'], stressedIdx: 4 },
  'articulation': { syllables: ['ar', 'tic', 'u', 'la', 'tion'], stressedIdx: 3 },
  'monolithic': { syllables: ['mon', 'o', 'lith', 'ic'], stressedIdx: 2 },
  'disillusioned': { syllables: ['dis', 'il', 'lu', 'sioned'], stressedIdx: 2 },
  'counterproductive': { syllables: ['coun', 'ter', 'pro', 'duc', 'tive'], stressedIdx: 3 },
  'circumlocution': { syllables: ['cir', 'cum', 'lo', 'cu', 'tion'], stressedIdx: 3 },
  'ostracize': { syllables: ['os', 'tra', 'cize'], stressedIdx: 0 },
  'veracity': { syllables: ['ve', 'rac', 'i', 'ty'], stressedIdx: 1 },
  'propensity': { syllables: ['pro', 'pen', 'si', 'ty'], stressedIdx: 1 },
  'idiosyncratic': { syllables: ['id', 'i', 'o', 'syn', 'crat', 'ic'], stressedIdx: 4 },
  'subjugate': { syllables: ['sub', 'ju', 'gate'], stressedIdx: 0 }
};

/**
 * Word similarity calculation using normalized Levenshtein distance
 */
function calculateWordSimilarity(s1, s2) {
  if (s1 === s2) return 1.0;
  if (!s1 || !s2) return 0.0;

  // Suffix strip & morphological matching (e.g., "mitigating" vs "mitigate", "paradigms" vs "paradigm")
  if (s1.startsWith(s2) || s2.startsWith(s1)) {
    const diff = Math.abs(s1.length - s2.length);
    if (diff <= 3) return 0.88;
    if (diff <= 5 && Math.min(s1.length, s2.length) >= 4) return 0.82;
  }

  const distance = levenshteinDistance(s1, s2);
  const maxLength = Math.max(s1.length, s2.length);
  return 1 - (distance / maxLength);
}
function levenshteinDistance(a, b) {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

/**
 * Deconstructs an English word into syllables and determines the primary tonic stress
 * @param {string} rawWord - The word to syllabify
 * @returns {Object} Syllable breakdown with formatted text and HTML
 */
function getWordSyllableAndStress(rawWord) {
  if (!rawWord || typeof rawWord !== 'string') {
    return {
      word: '',
      syllables: [],
      stressedIdx: 0,
      formattedText: '',
      formattedHtml: ''
    };
  }

  const clean = rawWord.toLowerCase().trim().replace(/[^a-z]/g, '');
  if (!clean) {
    return {
      word: rawWord,
      syllables: [rawWord],
      stressedIdx: 0,
      formattedText: rawWord,
      formattedHtml: rawWord
    };
  }

  // 1. Check known C1/C2 phonetic dictionary
  if (KNOWN_WORD_PHONETICS[clean]) {
    const item = KNOWN_WORD_PHONETICS[clean];
    const sIdx = Math.min(item.stressedIdx, item.syllables.length - 1);
    const textPieces = item.syllables.map((s, idx) => idx === sIdx ? s.toUpperCase() : s);
    const htmlPieces = item.syllables.map((s, idx) =>
      idx === sIdx
        ? `<span class="syllable-stressed" title="Primary Tonic Stress">${s.toUpperCase()}</span>`
        : `<span class="syllable-unstressed">${s}</span>`
    );
    return {
      word: clean,
      syllables: item.syllables,
      stressedIdx: sIdx,
      formattedText: textPieces.join(' · '),
      formattedHtml: htmlPieces.join(' · ')
    };
  }

  // 2. Algorithmic syllabification for any arbitrary English word
  const syllables = algorithmicSyllabify(clean);
  const stressedIdx = determineStressedSyllable(clean, syllables);

  const textPieces = syllables.map((s, idx) => idx === stressedIdx ? s.toUpperCase() : s);
  const htmlPieces = syllables.map((s, idx) =>
    idx === stressedIdx
      ? `<span class="syllable-stressed" title="Primary Tonic Stress">${s.toUpperCase()}</span>`
      : `<span class="syllable-unstressed">${s}</span>`
  );

  return {
    word: clean,
    syllables,
    stressedIdx,
    formattedText: textPieces.join(' · '),
    formattedHtml: htmlPieces.join(' · ')
  };
}

/**
 * Algorithmic English syllabification based on vowel nuclei and maximal onset
 */
function algorithmicSyllabify(word) {
  if (word.length <= 3) return [word];

  const isVowel = (c) => /[aeiouy]/i.test(c);
  const vowels = [];
  let inVowelGroup = false;

  for (let i = 0; i < word.length; i++) {
    // Treat silent terminal 'e' (unless only vowel or ending in '-le')
    if (i === word.length - 1 && word[i] === 'e' && vowels.length > 0 && word[i - 1] !== 'l') {
      continue;
    }
    if (isVowel(word[i])) {
      if (!inVowelGroup) {
        vowels.push(i);
        inVowelGroup = true;
      }
    } else {
      inVowelGroup = false;
    }
  }

  if (vowels.length <= 1) return [word];

  const cuts = [];
  for (let v = 0; v < vowels.length - 1; v++) {
    const v1 = vowels[v];
    const v2 = vowels[v + 1];
    const consCount = v2 - (v1 + 1);

    if (consCount <= 0) {
      // Vowel hiatus (e.g. di-et)
      cuts.push(v1 + 1);
    } else if (consCount === 1) {
      // Single consonant: goes with second syllable (V-CV)
      cuts.push(v1 + 1);
    } else if (consCount === 2) {
      // Two consonants: split between them (VC-CV)
      cuts.push(v1 + 2);
    } else {
      // 3+ consonants: keep first with coda, rest with onset
      cuts.push(v1 + 2);
    }
  }

  const result = [];
  let start = 0;
  for (const cut of cuts) {
    if (cut > start && cut < word.length) {
      result.push(word.slice(start, cut));
      start = cut;
    }
  }
  if (start < word.length) {
    result.push(word.slice(start));
  }
  return result.length > 0 ? result : [word];
}

/**
 * Determines the primary stressed syllable index using English phonotactic suffix heuristics
 */
function determineStressedSyllable(word, syllables) {
  const len = syllables.length;
  if (len <= 1) return 0;
  if (len === 2) {
    if (/(?:ceive|fer|mit|pel|vide|press|voke)$/.test(word)) return 1;
    return 0; // Default 2-syllable noun/adj stress on 1st
  }
  // Suffixes with penultimate stress (stress on syllable immediately preceding suffix):
  if (/(?:tion|sion|ic|ical|ity|ious|ian)$/.test(word)) {
    return Math.max(0, len - 2);
  }
  // Suffixes with antepenultimate stress (3rd from end):
  if (/(?:ate|ize|ise|ous|ment|able|al|y)$/.test(word)) {
    return Math.max(0, len - 3);
  }
  // Polysyllabic general rule: penultimate or antepenultimate
  return Math.max(0, len - 2);
}

// Attach static helpers
SpeechEngine.calculateWordSimilarity = calculateWordSimilarity;
SpeechEngine.getWordSyllableAndStress = getWordSyllableAndStress;
SpeechEngine.levenshteinDistance = levenshteinDistance;


  // ==========================================
  // 5. COMMUNICATION LAB (STAGE 4)
  // ==========================================
/**
 * FluentEdge Communication Lab — Structured Discussions Scenario Bank
 * 20 Scenarios (10 C1 Advanced + 10 C2 Proficiency)
 * Category: 'structured-discussion'
 */
const COMM_DISCUSSIONS = [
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



/**
 * FluentEdge Communication Lab — Professional Communication Scenario Bank
 * 15 Scenarios (8 C1 Advanced + 7 C2 Proficiency)
 * Category: 'professional-communication'
 */
const COMM_PROFESSIONAL = [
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



/**
 * FluentEdge Communication Lab — Explaining Complex Ideas Scenario Bank
 * 15 Scenarios (8 C1 Advanced + 7 C2 Proficiency)
 * Category: 'explaining-complex-ideas'
 * Monologue component: evaluates Clarity, Coherence, Argumentation, and Audience Adaptation
 * (Interaction = N/A, proportionally scaled to /25). Supports dynamic audience switching.
 */
const COMM_EXPLANATIONS = [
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



/**
 * FluentEdge Communication Lab — Spontaneous Communication Scenario Bank
 * 20 Scenarios (10 C1 Advanced + 10 C2 Proficiency)
 * Category: 'spontaneous-communication'
 * Note: Follow-up turns remain hidden until the learner submits the prior turn.
 */
const COMM_SPONTANEOUS = [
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



/**
 * FluentEdge Communication Lab — Persuasion & Rhetoric Scenario Bank
 * 15 Scenarios (8 C1 Advanced + 7 C2 Proficiency)
 * Category: 'persuasion-rhetoric'
 * Trains learners WHEN and WHY to deploy Concession, Qualification, Reframing,
 * Diplomatic Disagreement, Synthesis, and Evidence-Based Persuasion.
 */
const COMM_PERSUASION = [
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
const COMM_RUBRIC_VERSION = '1.0.0';
const COMM_PERFORMANCE_BANDS = [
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
const COMM_CRITERIA_META = {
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
function extractEvidenceSnippets(responses, patternOrTerms, maxSnippets = 2) {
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
function getPerformanceBand(scaledScore25) {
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
function resolveApplicableCriteria(scenario = {}) {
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
function evaluateCommunication({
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
function evaluateTurnPracticeFeedback(turnPrompt, responseText, scenario = {}, options = {}) {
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


/**
 * FluentEdge Communication Lab — Session State Manager (Stage 4)
 *
 * Manages multi-turn conversation state, Practice vs Challenge modes,
 * hidden follow-ups, configurable non-penalizing timers, and response capture.
 * Pure JS (no DOM dependency) for deterministic unit testing and UI reuse.
 */
class CommunicationSession {
  /**
   * @param {Object} options
   * @param {Object} options.scenario - Scenario definition object
   * @param {string} [options.mode='practice'] - 'practice' | 'challenge'
   * @param {string} [options.level] - 'C1' | 'C2'
   * @param {string|null} [options.audience] - Selected audience for explanations
   * @param {number} [options.prepSeconds] - Advisory prep seconds (0 disables prep phase)
   * @param {number} [options.responseTimerSeconds] - Advisory per-turn seconds (0 disables countdown)
   */
  constructor({
    scenario,
    mode = 'practice',
    level = null,
    audience = null,
    prepSeconds = null,
    responseTimerSeconds = null
  } = {}) {
    if (!scenario || !scenario.id) {
      throw new Error('CommunicationSession requires a valid scenario with an id.');
    }

    this.scenario = scenario;
    this.mode = mode === 'challenge' ? 'challenge' : 'practice';
    this.level = level || scenario.level || 'C1';
    this.audience = audience || scenario.defaultAudience || null;

    // Build ordered turns: Turn 0 is always the scenario's initial prompt
    const followUpTurns = Array.isArray(scenario.turns) && scenario.turns.length > 0
      ? scenario.turns
      : (Array.isArray(scenario.followUps)
          ? scenario.followUps.map((q, idx) => ({
              id: `followup_${idx + 1}`,
              type: idx === 0 ? 'counterargument' : 'follow-up',
              label: idx === 0 ? 'Interlocutor Response' : `Follow-Up ${idx + 1}`,
              prompt: q
            }))
          : []);

    const openingPrompt = (this.audience && scenario.audiencePrompts && scenario.audiencePrompts[this.audience])
      ? scenario.audiencePrompts[this.audience]
      : scenario.prompt;

    this.turns = [
      {
        index: 0,
        id: 'turn_0',
        type: 'opening',
        label: 'Opening Prompt',
        prompt: openingPrompt
      },
      ...followUpTurns.map((t, idx) => ({
        index: idx + 1,
        id: t.id || `turn_${idx + 1}`,
        type: t.type || 'follow-up',
        label: t.label || `Turn ${idx + 2}`,
        prompt: t.prompt
      }))
    ];

    this.prepSeconds = prepSeconds !== null
      ? Math.max(0, Number(prepSeconds) || 0)
      : (this.mode === 'challenge' ? Math.max(0, Number(scenario.prepTime) || 0) : 0);

    this.responseTimerSeconds = responseTimerSeconds !== null
      ? Math.max(0, Number(responseTimerSeconds) || 0)
      : (this.mode === 'challenge' ? Math.max(0, Number(scenario.suggestedDuration) || 120) : 0);

    this.status = this.prepSeconds > 0 ? 'prep' : 'active'; // 'prep' | 'active' | 'completed'
    this.currentTurnIndex = 0;
    this.responses = [];
    this.turnFeedbackHistory = [];
    this.startedAt = Date.now();
    this.turnStartedAt = Date.now();
    this.totalElapsedSeconds = 0;
    this.prepRemainingSeconds = this.prepSeconds;
    this.turnElapsedSeconds = 0;
    this.lastEvaluation = null;

    this._timerId = null;
    this.onTick = null;
    this.onStateChange = null;
  }

  getTotalTurns() {
    return this.turns.length;
  }

  getCurrentTurn() {
    return this.turns[this.currentTurnIndex] || null;
  }

  /**
   * Returns only turns that are permitted to be visible right now.
   * In Challenge mode or Spontaneous scenarios, upcoming turns remain strictly hidden
   * until the learner submits the preceding turn.
   */
  getVisibleTurns() {
    const hideFutureTurns = this.mode === 'challenge' ||
      this.scenario.category === 'spontaneous-communication' ||
      this.scenario.hideFollowUps === true;

    if (!hideFutureTurns || this.status === 'completed') {
      return this.turns.slice();
    }
    return this.turns.slice(0, this.currentTurnIndex + 1);
  }

  areUpcomingTurnsHidden() {
    return (this.mode === 'challenge' ||
      this.scenario.category === 'spontaneous-communication' ||
      this.scenario.hideFollowUps === true) &&
      this.status !== 'completed' &&
      this.currentTurnIndex < this.turns.length - 1;
  }

  startActivePhase() {
    if (this.status === 'completed') return;
    this.status = 'active';
    this.prepRemainingSeconds = 0;
    this.turnStartedAt = Date.now();
    this.turnElapsedSeconds = 0;
    if (this.onStateChange) this.onStateChange({ status: this.status, turnIndex: this.currentTurnIndex });
  }

  startTimers() {
    this.stopTimers();
    this._timerId = setInterval(() => {
      if (this.status === 'completed') {
        this.stopTimers();
        return;
      }
      if (this.status === 'prep') {
        if (this.prepRemainingSeconds > 0) {
          this.prepRemainingSeconds -= 1;
        }
        if (this.prepRemainingSeconds <= 0) {
          this.startActivePhase();
        }
      } else if (this.status === 'active') {
        this.turnElapsedSeconds += 1;
        this.totalElapsedSeconds += 1;
      }

      if (this.onTick) {
        this.onTick({
          status: this.status,
          prepRemainingSeconds: this.prepRemainingSeconds,
          turnElapsedSeconds: this.turnElapsedSeconds,
          totalElapsedSeconds: this.totalElapsedSeconds,
          advisoryLimitSeconds: this.responseTimerSeconds,
          overAdvisoryLimit: this.responseTimerSeconds > 0 && this.turnElapsedSeconds > this.responseTimerSeconds
        });
      }
    }, 1000);
  }

  stopTimers() {
    if (this._timerId) {
      clearInterval(this._timerId);
      this._timerId = null;
    }
  }

  /**
   * Switches the active target audience before the initial turn is submitted.
   */
  setAudience(audienceId) {
    if (!audienceId || this.responses.length > 0 || this.status === 'completed') {
      return false;
    }
    this.audience = audienceId;
    if (this.turns[0] && this.scenario.audiencePrompts && this.scenario.audiencePrompts[audienceId]) {
      this.turns[0].prompt = this.scenario.audiencePrompts[audienceId];
    } else if (this.turns[0]) {
      this.turns[0].prompt = this.scenario.prompt;
    }
    return true;
  }

  /**
   * Submits a response for the active turn, advances to the next turn,
   * or completes the session and generates Practice feedback / final report.
   * Note: Exceeding the advisory timer never blocks or auto-penalizes submission.
   */
  submitTurnResponse(text, meta = {}) {
    if (this.status === 'completed') {
      throw new Error('Cannot submit response: session is already completed.');
    }
    if (this.status === 'prep') {
      this.startActivePhase();
    }

    const cleanText = String(text || '').trim();
    if (!cleanText) {
      return { accepted: false, error: 'Please provide a spoken or typed response before submitting.' };
    }

    const currentTurn = this.getCurrentTurn();
    const measuredSeconds = meta.elapsedSeconds !== undefined
      ? Number(meta.elapsedSeconds)
      : Math.max(this.turnElapsedSeconds, Math.round((Date.now() - this.turnStartedAt) / 1000));

    const entry = {
      turnIndex: currentTurn.index,
      id: currentTurn.id,
      type: currentTurn.type,
      label: currentTurn.label,
      prompt: currentTurn.prompt,
      text: cleanText,
      elapsedSeconds: Math.max(0, measuredSeconds),
      inputMode: meta.inputMode || 'text',
      speechMetrics: meta.speechMetrics || null,
      submittedAt: new Date().toISOString()
    };

    this.responses.push(entry);

    let turnCoaching = null;
    if (this.mode === 'practice') {
      turnCoaching = evaluateTurnPracticeFeedback(
        currentTurn.prompt,
        cleanText,
        this.scenario,
        { audience: this.audience }
      );
      this.turnFeedbackHistory.push({
        turnIndex: currentTurn.index,
        ...turnCoaching
      });
    }

    if (this.currentTurnIndex < this.turns.length - 1) {
      this.currentTurnIndex += 1;
      this.turnStartedAt = Date.now();
      this.turnElapsedSeconds = 0;
      if (this.onStateChange) {
        this.onStateChange({ status: this.status, turnIndex: this.currentTurnIndex });
      }
      return {
        accepted: true,
        completed: false,
        submittedTurn: entry,
        nextTurn: this.getCurrentTurn(),
        turnCoaching
      };
    }

    // Final turn completed
    this.status = 'completed';
    this.stopTimers();

    const aggregatedSpeech = this._aggregateSpeechMetrics();
    this.lastEvaluation = evaluateCommunication({
      scenario: this.scenario,
      responses: this.responses,
      level: this.level,
      mode: this.mode,
      audience: this.audience,
      speechMetrics: aggregatedSpeech
    });
    this.lastEvaluation.totalDurationSeconds = Math.max(
      this.totalElapsedSeconds,
      this.responses.reduce((sum, r) => sum + (r.elapsedSeconds || 0), 0)
    );

    if (this.onStateChange) {
      this.onStateChange({ status: this.status, evaluation: this.lastEvaluation });
    }

    return {
      accepted: true,
      completed: true,
      submittedTurn: entry,
      nextTurn: null,
      turnCoaching,
      evaluation: this.lastEvaluation
    };
  }

  _aggregateSpeechMetrics() {
    const spokenEntries = this.responses.filter(r => r.inputMode === 'speech' || r.inputMode === 'mixed');
    if (spokenEntries.length === 0) return null;

    const withWpm = spokenEntries.filter(r => r.speechMetrics && r.speechMetrics.wpm > 0);
    const avgWpm = withWpm.length > 0
      ? Math.round(withWpm.reduce((s, r) => s + r.speechMetrics.wpm, 0) / withWpm.length)
      : null;

    return {
      inputMode: spokenEntries.length === this.responses.length ? 'speech' : 'mixed',
      spokenTurns: spokenEntries.length,
      totalTurns: this.responses.length,
      avgWpm
    };
  }
}



/**
 * FluentEdge Communication Lab — Progress & Analytics Tracker (Stage 4)
 *
 * Persists session outcomes, computes per-criterion skill trends,
 * detects recurring weaknesses, compares baseline vs recent performance,
 * and generates personalized scenario recommendations.
 */
const COMM_PROGRESS_STORAGE_KEY = 'fluentedge_comm_progress_v1';

const CRITERIA_KEYS = ['clarity', 'coherence', 'argumentation', 'adaptability', 'interaction'];

function createDefaultStorageAdapter() {
  return {
    getItem(key) {
      try {
        return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
      } catch (e) {
        return null;
      }
    },
    setItem(key, value) {
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
      } catch (e) {}
    },
    removeItem(key) {
      try {
        if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
      } catch (e) {}
    }
  };
}
class CommunicationProgressTracker {
  constructor(storageAdapter = null, storageKey = COMM_PROGRESS_STORAGE_KEY) {
    this.storage = storageAdapter || createDefaultStorageAdapter();
    this.storageKey = storageKey;
    this.records = this._load();
  }

  _load() {
    const raw = this.storage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  _save() {
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(this.records));
    } catch (e) {}
  }

  clearAll() {
    this.records = [];
    this.storage.removeItem(this.storageKey);
  }

  /**
   * Records a completed evaluation report from CommunicationSession / evaluateCommunication().
   */
  recordEvaluation(evaluation, extraMeta = {}) {
    if (!evaluation || !evaluation.layerB) {
      throw new Error('recordEvaluation requires a valid evaluation report with layerB.');
    }

    const criteriaScores = {};
    for (const key of CRITERIA_KEYS) {
      const c = evaluation.layerB.criteria && evaluation.layerB.criteria[key];
      criteriaScores[key] = (c && c.applicable && typeof c.score === 'number') ? c.score : null;
    }

    const record = {
      id: `comm_attempt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      scenarioId: evaluation.scenarioId || 'unknown',
      category: evaluation.category || 'structured-discussion',
      title: evaluation.title || 'Communication Exercise',
      level: evaluation.level || 'C1',
      mode: evaluation.mode || 'practice',
      audience: evaluation.audience || null,
      timestamp: evaluation.evaluatedAt || new Date().toISOString(),
      durationSeconds: Number(extraMeta.durationSeconds ?? evaluation.totalDurationSeconds) || 0,
      scaledScore25: evaluation.layerB.scaledScore25,
      rawTotal: evaluation.layerB.rawTotal,
      maxApplicable: evaluation.layerB.maxApplicable,
      percentage: evaluation.layerB.percentage,
      bandId: evaluation.layerB.band ? evaluation.layerB.band.id : 'developing',
      bandLabel: evaluation.layerB.band ? evaluation.layerB.band.label : 'Developing',
      criteriaScores,
      weaknesses: (evaluation.layerB.weaknesses || []).map(w => w.criterion),
      wordCount: evaluation.layerA?.linguisticMetrics?.wordCount || 0
    };

    this.records.push(record);
    this._save();
    return record;
  }

  getHistory(limit = null) {
    const ordered = [...this.records].reverse();
    return limit ? ordered.slice(0, limit) : ordered;
  }

  /**
   * Computes average score (0–5) per communicative criterion, skipping N/A (null) entries.
   */
  getSkillAverages() {
    const sums = {};
    const counts = {};
    for (const key of CRITERIA_KEYS) {
      sums[key] = 0;
      counts[key] = 0;
    }

    for (const rec of this.records) {
      for (const key of CRITERIA_KEYS) {
        const val = rec.criteriaScores ? rec.criteriaScores[key] : null;
        if (typeof val === 'number') {
          sums[key] += val;
          counts[key] += 1;
        }
      }
    }

    const averages = {};
    for (const key of CRITERIA_KEYS) {
      averages[key] = counts[key] > 0
        ? Number((sums[key] / counts[key]).toFixed(2))
        : null;
    }
    return averages;
  }

  /**
   * Identifies recurring weak criteria ordered from weakest to strongest.
   */
  getRecurringWeaknesses() {
    const averages = this.getSkillAverages();
    const freq = {};
    for (const key of CRITERIA_KEYS) freq[key] = 0;

    for (const rec of this.records) {
      for (const w of (rec.weaknesses || [])) {
        if (freq[w] !== undefined) freq[w] += 1;
      }
    }

    return CRITERIA_KEYS
      .filter(key => averages[key] !== null)
      .map(key => ({
        criterion: key,
        averageScore: averages[key],
        flaggedCount: freq[key]
      }))
      .filter(item => item.averageScore < 4.0 || item.flaggedCount > 0)
      .sort((a, b) => a.averageScore - b.averageScore || b.flaggedCount - a.flaggedCount);
  }

  /**
   * Compares initial attempts vs most recent attempts, including unfamiliar-scenario blind tracking.
   */
  getProgressComparison() {
    const total = this.records.length;
    if (total === 0) {
      return {
        hasData: false,
        totalAttempts: 0,
        baselineAverage25: null,
        recentAverage25: null,
        delta25: null,
        unfamiliarAverage25: null,
        repeatRate: 0
      };
    }

    const windowSize = Math.min(3, Math.max(1, Math.floor(total / 2) || 1));
    const baselineSlice = this.records.slice(0, windowSize);
    const recentSlice = this.records.slice(-windowSize);

    const avg = (arr) => Number((arr.reduce((s, r) => s + r.scaledScore25, 0) / arr.length).toFixed(1));
    const baselineAverage25 = avg(baselineSlice);
    const recentAverage25 = avg(recentSlice);
    const delta25 = total >= 2 ? Number((recentAverage25 - baselineAverage25).toFixed(1)) : 0;

    // Unfamiliar scenarios: first attempt ever on each scenarioId (avoids confusing familiarity with growth)
    const seenIds = new Set();
    const firstAttemptRecords = [];
    for (const rec of this.records) {
      if (!seenIds.has(rec.scenarioId)) {
        seenIds.add(rec.scenarioId);
        firstAttemptRecords.push(rec);
      }
    }

    const unfamiliarAverage25 = firstAttemptRecords.length > 0 ? avg(firstAttemptRecords) : null;
    const repeatAttempts = total - seenIds.size;
    const repeatRate = total > 0 ? Math.round((repeatAttempts / total) * 100) : 0;

    return {
      hasData: true,
      totalAttempts: total,
      uniqueScenarios: seenIds.size,
      baselineAverage25,
      recentAverage25,
      delta25,
      unfamiliarAverage25,
      repeatRate
    };
  }

  /**
   * Compares initial vs latest attempt for a specific scenario.
   */
  getScenarioComparison(scenarioId) {
    const matching = this.records.filter(r => r.scenarioId === scenarioId);
    if (matching.length === 0) return null;
    const initial = matching[0];
    const latest = matching[matching.length - 1];
    return {
      scenarioId,
      attempts: matching.length,
      initialScore25: initial.scaledScore25,
      latestScore25: latest.scaledScore25,
      improvement25: Number((latest.scaledScore25 - initial.scaledScore25).toFixed(1))
    };
  }

  getSummaryStats() {
    const total = this.records.length;
    const categoryCounts = {};
    const completedScenarioIds = new Set();
    let totalScore = 0;
    let totalDuration = 0;

    for (const rec of this.records) {
      completedScenarioIds.add(rec.scenarioId);
      categoryCounts[rec.category] = (categoryCounts[rec.category] || 0) + 1;
      totalScore += rec.scaledScore25;
      totalDuration += rec.durationSeconds || 0;
    }

    return {
      totalCompleted: total,
      uniqueCompletedCount: completedScenarioIds.size,
      completedScenarioIds: Array.from(completedScenarioIds),
      averageScore25: total > 0 ? Number((totalScore / total).toFixed(1)) : 0,
      averageDurationSeconds: total > 0 ? Math.round(totalDuration / total) : 0,
      categoryCounts,
      skillAverages: this.getSkillAverages(),
      recurringWeaknesses: this.getRecurringWeaknesses(),
      comparison: this.getProgressComparison()
    };
  }

  /**
   * Recommends next scenarios based on weakest skill and unattempted scenario pool.
   */
  getRecommendations(allScenarios = [], targetLevel = 'C1', limit = 3) {
    const completedSet = new Set(this.records.map(r => r.scenarioId));
    const weaknesses = this.getRecurringWeaknesses();
    const topWeakness = weaknesses[0]?.criterion || null;

    const preferredCategoryMap = {
      clarity: 'explaining-complex-ideas',
      coherence: 'structured-discussion',
      argumentation: 'persuasion-rhetoric',
      adaptability: 'professional-communication',
      interaction: 'spontaneous-communication'
    };

    const preferredCategory = topWeakness ? preferredCategoryMap[topWeakness] : 'structured-discussion';

    const scoredCandidates = allScenarios.map(sc => {
      let priority = 0;
      if (!completedSet.has(sc.id)) priority += 10;
      if (sc.level === targetLevel) priority += 4;
      if (sc.category === preferredCategory) priority += 6;
      if (topWeakness && Array.isArray(sc.assessmentCriteria) && sc.assessmentCriteria.includes(topWeakness)) {
        priority += 3;
      }
      return { scenario: sc, priority };
    });

    scoredCandidates.sort((a, b) => b.priority - a.priority);

    return {
      focusCriterion: topWeakness,
      preferredCategory,
      exercises: scoredCandidates.slice(0, limit).map(item => item.scenario)
    };
  }
}



/**
 * FluentEdge Communication Lab — Stage 4 UI Controller
 *
 * Orchestrates the 6-component dashboard, exercise selector, multi-turn
 * session workspace (Practice & Challenge modes), speech dictation + text
 * fallback, evidence-linked assessment report, and progress analytics view.
 */
const COMM_COMPONENTS = [
  {
    id: 'structured-discussion',
    name: 'Structured Discussions',
    shortDesc: 'Formulate positions, defend arguments, handle counterarguments, and synthesize nuanced conclusions.',
    icon: '💬',
    badge: 'Debate & Synthesis'
  },
  {
    id: 'professional-communication',
    name: 'Professional Communication',
    shortDesc: 'Navigate meetings, negotiations, conflict resolution, senior interviews, and diplomatic feedback.',
    icon: '💼',
    badge: 'Workplace Agility'
  },
  {
    id: 'explaining-complex-ideas',
    name: 'Explaining Complex Ideas',
    shortDesc: 'Adapt technical, scientific, or economic concepts for the general public, students, or specialists.',
    icon: '💡',
    badge: 'Audience Adaptation'
  },
  {
    id: 'spontaneous-communication',
    name: 'Spontaneous Communication',
    shortDesc: 'Respond under pressure to hidden follow-ups, sudden pivots, ambiguity, and sharp objections.',
    icon: '⚡',
    badge: 'Unscripted Agility'
  },
  {
    id: 'persuasion-rhetoric',
    name: 'Persuasion & Rhetoric',
    shortDesc: 'Apply concession, qualification, reframing, and diplomatic disagreement to win over skeptics.',
    icon: '🎯',
    badge: 'Strategic Rhetoric'
  },
  {
    id: 'performance-progress',
    name: 'Performance & Progress',
    shortDesc: 'Track skill trends across the 5 communicative criteria, spot recurring weaknesses, and review history.',
    icon: '📈',
    badge: 'Analytics & Growth'
  }
];

const AUDIENCE_OPTIONS = [
  { id: 'general-public', label: 'General Public', hint: 'Plain analogies, minimal jargon' },
  { id: 'university-students', label: 'University Students', hint: 'Structured conceptual depth' },
  { id: 'subject-specialists', label: 'Subject Specialists', hint: 'Technical precision & caveats' }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDurationClock(totalSeconds) {
  const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
class CommunicationLabController {
  constructor({
    container,
    speechEngine = null,
    targetLevel = 'C1',
    extraScenarios = [],
    progressTracker = null,
    onExitLab = null
  } = {}) {
    this.container = container;
    this.speechEngine = speechEngine;
    this.targetLevel = targetLevel === 'C2' ? 'C2' : 'C1';
    this.progress = progressTracker || new CommunicationProgressTracker();
    this.onExitLab = typeof onExitLab === 'function' ? onExitLab : null;

    this.scenarios = [
      ...COMM_DISCUSSIONS,
      ...COMM_PROFESSIONAL,
      ...COMM_EXPLANATIONS,
      ...COMM_SPONTANEOUS,
      ...COMM_PERSUASION,
      ...extraScenarios
    ];

    // UI State
    this.view = 'dashboard'; // 'dashboard' | 'selector' | 'session' | 'report' | 'progress'
    this.selectedCategory = 'structured-discussion';
    this.filterLevel = 'ALL'; // 'ALL' | 'C1' | 'C2'
    this.searchQuery = '';
    this.selectedMode = 'practice'; // 'practice' | 'challenge'
    this.selectedAudience = 'general-public';
    this.prepSecondsOption = 0;
    this.responseTimerOption = 0;

    // Active Session & Dictation State
    this.session = null;
    this.lastEvaluation = null;
    this.lastTurnCoaching = null;
    this.currentInputMode = 'text';
    this.lastDictationMetrics = null;
    this.isDictating = false;
    this.dictationError = '';
    this.interimTranscript = '';
    this._draftText = '';
    this._dictationBaseText = '';
  }

  registerExtraScenarios(list = []) {
    if (!Array.isArray(list) || list.length === 0) return;
    const existingIds = new Set(this.scenarios.map(s => s.id));
    for (const sc of list) {
      if (sc && sc.id && !existingIds.has(sc.id)) {
        this.scenarios.push(sc);
        existingIds.add(sc.id);
      }
    }
    if (this.container && this.view === 'dashboard') {
      this.render();
    }
  }

  setTargetLevel(level) {
    this.targetLevel = level === 'C2' ? 'C2' : 'C1';
  }

  cleanupActiveMedia() {
    if (this.isDictating && this.speechEngine && this.speechEngine.stopFreeDictation) {
      this.speechEngine.stopFreeDictation();
    }
    this.isDictating = false;
    if (this.speechEngine && this.speechEngine.stopSpeakingModel) {
      this.speechEngine.stopSpeakingModel();
    }
    if (this.session) {
      this.session.stopTimers();
    }
  }

  getScenariosForCategory(categoryId) {
    return this.scenarios.filter(s => s.category === categoryId);
  }

  getScenarioById(id) {
    return this.scenarios.find(s => s.id === id) || null;
  }

  render() {
    if (!this.container) return;

    if (this.view === 'dashboard') {
      this.renderDashboard();
    } else if (this.view === 'selector') {
      this.renderSelector();
    } else if (this.view === 'session') {
      this.renderSession();
    } else if (this.view === 'report') {
      this.renderReport();
    } else if (this.view === 'progress') {
      this.renderProgress();
    }
  }

  // ==========================================================================
  // 1. MAIN DASHBOARD (6 COMPONENT CARDS)
  // ==========================================================================

  renderDashboard() {
    const stats = this.progress.getSummaryStats();
    const completedIds = new Set(stats.completedScenarioIds || []);
    const recs = this.progress.getRecommendations(this.scenarios, this.targetLevel, 2);

    const cardsHtml = COMM_COMPONENTS.map(comp => {
      if (comp.id === 'performance-progress') {
        return `
          <article class="comm-component-card comm-card-analytics" data-component="${comp.id}">
            <div class="comm-card-top">
              <span class="comm-card-icon" aria-hidden="true">${comp.icon}</span>
              <span class="comm-card-badge">${escapeHtml(comp.badge)}</span>
            </div>
            <h3>${escapeHtml(comp.name)}</h3>
            <p class="comm-card-desc">${escapeHtml(comp.shortDesc)}</p>
            <div class="comm-card-meta">
              <span>${stats.totalCompleted} session${stats.totalCompleted === 1 ? '' : 's'} logged</span>
              <span>Avg: ${stats.totalCompleted > 0 ? `${stats.averageScore25}/25` : '—'}</span>
            </div>
            <button type="button" class="btn btn-primary comm-open-progress-btn">
              Open Progress Analytics →
            </button>
          </article>
        `;
      }

      const pool = this.getScenariosForCategory(comp.id);
      const doneCount = pool.filter(s => completedIds.has(s.id)).length;
      const isAvailable = pool.length > 0;

      return `
        <article class="comm-component-card ${!isAvailable ? 'comm-card-upcoming' : ''}" data-component="${comp.id}">
          <div class="comm-card-top">
            <span class="comm-card-icon" aria-hidden="true">${comp.icon}</span>
            <span class="comm-card-badge">${escapeHtml(comp.badge)}</span>
          </div>
          <h3>${escapeHtml(comp.name)}</h3>
          <p class="comm-card-desc">${escapeHtml(comp.shortDesc)}</p>
          <div class="comm-card-meta">
            <span>${pool.length} Scenario${pool.length === 1 ? '' : 's'}</span>
            <span>${isAvailable ? `${doneCount}/${pool.length} Completed` : 'Scheduled V1.1'}</span>
          </div>
          <button type="button" class="btn ${isAvailable ? 'btn-primary' : 'btn-secondary'} comm-select-category-btn"
            data-category="${comp.id}" ${!isAvailable ? 'disabled aria-disabled="true"' : ''}>
            ${isAvailable ? 'Browse &amp; Start →' : 'Coming in Stage 4 (V1.1)'}
          </button>
        </article>
      `;
    }).join('');

    const recHtml = recs.exercises.length > 0 ? `
      <div class="comm-quick-rec-bar">
        <div class="comm-rec-info">
          <span class="comm-rec-pill">Recommended Next</span>
          <span>${recs.focusCriterion
            ? `Targeted focus on <strong>${escapeHtml(COMM_CRITERIA_META[recs.focusCriterion]?.name || recs.focusCriterion)}</strong>:`
            : `Suggested ${this.targetLevel} practice:`}</span>
        </div>
        <div class="comm-rec-actions">
          ${recs.exercises.map(sc => `
            <button type="button" class="btn btn-secondary btn-sm comm-quick-launch-btn" data-scenario-id="${escapeHtml(sc.id)}">
              <span>${escapeHtml(sc.level)} · ${escapeHtml(sc.title)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    ` : '';

    this.container.innerHTML = `
      <div class="comm-header-bar">
        <div class="panel-title">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" stroke-width="2" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <div>
            <h2 id="commLabHeading">Communication Lab</h2>
            <p class="comm-subtitle">Develop spontaneous responsiveness, argumentation, diplomacy, and audience adaptation in realistic C1–C2 interactions.</p>
          </div>
        </div>
        <div class="comm-header-stats">
          ${this.onExitLab ? `
            <button type="button" class="btn btn-secondary btn-sm comm-exit-lab-btn">
              ← Essay &amp; Speaking Studio
            </button>
          ` : ''}
          <div class="comm-stat-pill">
            <span class="comm-stat-val">${stats.totalCompleted}</span>
            <span class="comm-stat-lbl">Completed</span>
          </div>
          <div class="comm-stat-pill">
            <span class="comm-stat-val">${stats.totalCompleted > 0 ? stats.averageScore25 : '—'}</span>
            <span class="comm-stat-lbl">Avg / 25</span>
          </div>
        </div>
      </div>

      ${recHtml}

      <div class="comm-components-grid">
        ${cardsHtml}
      </div>
    `;

    this.container.querySelector('.comm-exit-lab-btn')?.addEventListener('click', () => {
      if (this.onExitLab) this.onExitLab();
    });

    this.container.querySelectorAll('.comm-select-category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        if (!cat) return;
        this.selectedCategory = cat;
        this.filterLevel = 'ALL';
        this.searchQuery = '';
        this.view = 'selector';
        this.render();
      });
    });

    const progBtn = this.container.querySelector('.comm-open-progress-btn');
    if (progBtn) {
      progBtn.addEventListener('click', () => {
        this.view = 'progress';
        this.render();
      });
    }

    this.container.querySelectorAll('.comm-quick-launch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sc = this.getScenarioById(btn.getAttribute('data-scenario-id'));
        if (sc) this.startScenario(sc);
      });
    });
  }

  // ==========================================================================
  // 2. EXERCISE SELECTOR
  // ==========================================================================

  renderSelector() {
    const comp = COMM_COMPONENTS.find(c => c.id === this.selectedCategory) || COMM_COMPONENTS[0];
    const completedIds = new Set(this.progress.getSummaryStats().completedScenarioIds || []);
    const allInCategory = this.getScenariosForCategory(this.selectedCategory);

    const filtered = allInCategory.filter(sc => {
      if (this.filterLevel !== 'ALL' && sc.level !== this.filterLevel) return false;
      if (this.searchQuery.trim()) {
        const q = this.searchQuery.toLowerCase();
        const hay = `${sc.title} ${sc.domain} ${sc.context} ${sc.subCategory || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const isExplanation = this.selectedCategory === 'explaining-complex-ideas';

    this.container.innerHTML = `
      <div class="comm-subpage-header">
        <button type="button" class="btn btn-secondary btn-sm comm-back-dashboard-btn">
          ← Communication Lab Dashboard
        </button>
        <div class="comm-subpage-title">
          <span class="comm-inline-icon" aria-hidden="true">${comp.icon}</span>
          <div>
            <h2>${escapeHtml(comp.name)}</h2>
            <p>${escapeHtml(comp.shortDesc)}</p>
          </div>
        </div>
      </div>

      <!-- Session Configuration Bar -->
      <div class="comm-config-bar">
        <div class="comm-config-group">
          <span class="comm-config-label">Mode:</span>
          <div class="comm-segmented" role="group" aria-label="Practice or Challenge Mode">
            <button type="button" class="comm-seg-btn ${this.selectedMode === 'practice' ? 'active' : ''}" data-mode="practice" title="No time pressure, immediate per-turn coaching">
              Practice Mode
            </button>
            <button type="button" class="comm-seg-btn ${this.selectedMode === 'challenge' ? 'active' : ''}" data-mode="challenge" title="Follow-ups stay hidden; final assessment report">
              Challenge Mode
            </button>
          </div>
        </div>

        <div class="comm-config-group">
          <span class="comm-config-label">Difficulty:</span>
          <div class="comm-segmented" role="group" aria-label="CEFR Level Filter">
            <button type="button" class="comm-seg-btn ${this.filterLevel === 'ALL' ? 'active' : ''}" data-level="ALL">All</button>
            <button type="button" class="comm-seg-btn ${this.filterLevel === 'C1' ? 'active' : ''}" data-level="C1">C1</button>
            <button type="button" class="comm-seg-btn ${this.filterLevel === 'C2' ? 'active' : ''}" data-level="C2">C2</button>
          </div>
        </div>

        <div class="comm-config-group">
          <label class="comm-config-label" for="commPrepSelect">Prep:</label>
          <select id="commPrepSelect" class="comm-select">
            <option value="0" ${this.prepSecondsOption === 0 ? 'selected' : ''}>None</option>
            <option value="15" ${this.prepSecondsOption === 15 ? 'selected' : ''}>15s</option>
            <option value="30" ${this.prepSecondsOption === 30 ? 'selected' : ''}>30s</option>
            <option value="45" ${this.prepSecondsOption === 45 ? 'selected' : ''}>45s</option>
          </select>
        </div>

        <div class="comm-config-group">
          <label class="comm-config-label" for="commTimerSelect">Advisory Timer:</label>
          <select id="commTimerSelect" class="comm-select" title="Configurable advisory pace guide (never auto-penalizes thoughtful responses)">
            <option value="0" ${this.responseTimerOption === 0 ? 'selected' : ''}>Untimed</option>
            <option value="60" ${this.responseTimerOption === 60 ? 'selected' : ''}>60s / turn</option>
            <option value="120" ${this.responseTimerOption === 120 ? 'selected' : ''}>120s / turn</option>
            <option value="180" ${this.responseTimerOption === 180 ? 'selected' : ''}>180s / turn</option>
          </select>
        </div>

        ${isExplanation ? `
          <div class="comm-config-group">
            <label class="comm-config-label" for="commAudienceSelect">Audience:</label>
            <select id="commAudienceSelect" class="comm-select">
              ${AUDIENCE_OPTIONS.map(a => `
                <option value="${a.id}" ${this.selectedAudience === a.id ? 'selected' : ''}>${escapeHtml(a.label)}</option>
              `).join('')}
            </select>
          </div>
        ` : ''}

        <div class="comm-config-search">
          <input type="search" id="commSearchInput" class="comm-search-input"
            placeholder="Filter topics or domains…" value="${escapeHtml(this.searchQuery)}" aria-label="Filter scenarios">
        </div>
      </div>

      <div class="comm-scenario-list">
        ${filtered.length === 0 ? `
          <div class="comm-empty-state">No scenarios match the current filter. Try resetting level or search terms.</div>
        ` : filtered.map(sc => {
          const isDone = completedIds.has(sc.id);
          const mins = Math.max(1, Math.round((sc.suggestedDuration || 180) / 60));
          return `
            <div class="comm-scenario-card ${isDone ? 'is-completed' : ''}">
              <div class="comm-scenario-main">
                <div class="comm-scenario-pills">
                  <span class="cefr-pill ${sc.level === 'C2' ? 'badge-c2' : 'badge-c1'}">${escapeHtml(sc.level)}</span>
                  <span class="comm-domain-pill">${escapeHtml(sc.subCategory || sc.domain)}</span>
                  <span class="comm-duration-pill">~${mins} min · ${(sc.turns?.length || 0) + 1} turn${(sc.turns?.length || 0) > 0 ? 's' : ''}</span>
                  ${isDone ? '<span class="comm-done-pill">✓ Completed</span>' : ''}
                </div>
                <h3>${escapeHtml(sc.title)}</h3>
                <p class="comm-scenario-context">${escapeHtml(sc.context)}</p>
                <div class="comm-scenario-role"><strong>Your Role:</strong> ${escapeHtml(sc.role)}</div>
              </div>
              <div class="comm-scenario-action">
                <button type="button" class="btn btn-primary comm-start-scenario-btn" data-scenario-id="${escapeHtml(sc.id)}">
                  Start Exercise →
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.container.querySelector('.comm-back-dashboard-btn')?.addEventListener('click', () => {
      this.view = 'dashboard';
      this.render();
    });

    this.container.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectedMode = btn.getAttribute('data-mode');
        this.renderSelector();
      });
    });

    this.container.querySelectorAll('[data-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterLevel = btn.getAttribute('data-level');
        this.renderSelector();
      });
    });

    this.container.querySelector('#commPrepSelect')?.addEventListener('change', (e) => {
      this.prepSecondsOption = Number(e.target.value) || 0;
    });

    this.container.querySelector('#commTimerSelect')?.addEventListener('change', (e) => {
      this.responseTimerOption = Number(e.target.value) || 0;
    });

    this.container.querySelector('#commAudienceSelect')?.addEventListener('change', (e) => {
      this.selectedAudience = e.target.value;
    });

    this.container.querySelector('#commSearchInput')?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.renderSelector();
      const input = this.container.querySelector('#commSearchInput');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });

    this.container.querySelectorAll('.comm-start-scenario-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sc = this.getScenarioById(btn.getAttribute('data-scenario-id'));
        if (sc) this.startScenario(sc);
      });
    });
  }

  // ==========================================================================
  // 3. ACTIVE SESSION INTERFACE
  // ==========================================================================

  startScenario(scenario) {
    this.cleanupActiveMedia();
    this.selectedCategory = scenario.category;
    this.lastEvaluation = null;
    this.lastTurnCoaching = null;
    this._draftText = '';
    this.interimTranscript = '';
    this.dictationError = '';
    this.currentInputMode = 'text';
    this.lastDictationMetrics = null;

    const prepSec = this.selectedMode === 'challenge' && this.prepSecondsOption === 0
      ? (scenario.prepTime || 0)
      : this.prepSecondsOption;

    this.session = new CommunicationSession({
      scenario,
      mode: this.selectedMode,
      level: scenario.level,
      audience: scenario.category === 'explaining-complex-ideas' ? this.selectedAudience : null,
      prepSeconds: prepSec,
      responseTimerSeconds: this.responseTimerOption
    });

    this.session.onTick = (tickInfo) => this.updateTimerDisplay(tickInfo);
    this.session.onStateChange = ({ status }) => {
      if (status === 'active' && this.view === 'session') {
        const prepBanner = this.container.querySelector('#commPrepBanner');
        if (prepBanner) prepBanner.style.display = 'none';
      }
    };
    this.session.startTimers();

    this.view = 'session';
    this.render();
  }

  updateTimerDisplay(tickInfo) {
    const badge = this.container?.querySelector('#commTimerBadge');
    if (!badge) return;
    if (tickInfo.status === 'prep') {
      badge.textContent = `Prep: ${formatDurationClock(tickInfo.prepRemainingSeconds)}`;
      badge.className = 'comm-timer-badge is-prep';
    } else if (tickInfo.advisoryLimitSeconds > 0) {
      badge.textContent = `${formatDurationClock(tickInfo.turnElapsedSeconds)} / ${formatDurationClock(tickInfo.advisoryLimitSeconds)} (advisory)`;
      badge.className = `comm-timer-badge ${tickInfo.overAdvisoryLimit ? 'is-over-advisory' : ''}`;
    } else {
      badge.textContent = `Elapsed: ${formatDurationClock(tickInfo.turnElapsedSeconds)}`;
      badge.className = 'comm-timer-badge';
    }
  }

  renderSession() {
    if (!this.session) {
      this.view = 'dashboard';
      this.render();
      return;
    }

    const sc = this.session.scenario;
    const visibleTurns = this.session.getVisibleTurns();
    const currentTurn = this.session.getCurrentTurn();
    const totalTurns = this.session.getTotalTurns();
    const hiddenFuture = this.session.areUpcomingTurnsHidden();
    const isFinalTurn = this.session.currentTurnIndex === totalTurns - 1;
    const isExplanation = sc.category === 'explaining-complex-ideas';

    const audienceObj = isExplanation
      ? AUDIENCE_OPTIONS.find(a => a.id === this.session.audience) || AUDIENCE_OPTIONS[0]
      : null;

    const historyThreadHtml = visibleTurns.map(turn => {
      const submitted = this.session.responses.find(r => r.turnIndex === turn.index);
      const isCurrent = currentTurn && turn.index === currentTurn.index;

      return `
        <div class="comm-turn-block ${isCurrent ? 'is-current' : 'is-past'}">
          <div class="comm-interlocutor-msg">
            <div class="comm-turn-header">
              <span class="comm-turn-badge">${escapeHtml(turn.label)} (${turn.index + 1}/${totalTurns})</span>
              <button type="button" class="btn btn-secondary btn-xs comm-speak-prompt-btn" data-prompt="${escapeHtml(turn.prompt)}" title="Listen to prompt audio">
                🔊 Listen
              </button>
            </div>
            <p class="comm-prompt-text">${escapeHtml(turn.prompt)}</p>
          </div>
          ${submitted ? `
            <div class="comm-learner-msg">
              <div class="comm-learner-meta">
                <span>Your Response (${submitted.inputMode === 'speech' ? 'Spoken' : submitted.inputMode === 'mixed' ? 'Spoken + Edited' : 'Typed'})</span>
                <span>${submitted.text.split(/\s+/).filter(Boolean).length} words · ${submitted.elapsedSeconds}s</span>
              </div>
              <p>${escapeHtml(submitted.text)}</p>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const coachingHtml = this.lastTurnCoaching && this.session.mode === 'practice' ? `
      <div class="comm-practice-coaching" role="status">
        <div class="comm-coaching-title">Practice Mode Turn Coaching (${this.lastTurnCoaching.wordCount} words)</div>
        ${this.lastTurnCoaching.strengths.length > 0 ? `
          <ul class="comm-coaching-list is-good">
            ${this.lastTurnCoaching.strengths.map(s => `<li>✓ ${escapeHtml(s)}</li>`).join('')}
          </ul>
        ` : ''}
        ${this.lastTurnCoaching.tips.length > 0 ? `
          <ul class="comm-coaching-list is-tip">
            ${this.lastTurnCoaching.tips.map(t => `<li>→ ${escapeHtml(t)}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    ` : '';

    const vocabChipsHtml = Array.isArray(sc.vocabularySupport) && sc.vocabularySupport.length > 0 ? `
      <div class="comm-vocab-support">
        <span class="comm-vocab-label">Optional Register Lexis (click to hear):</span>
        <div class="comm-vocab-chips">
          ${sc.vocabularySupport.map(w => `
            <button type="button" class="comm-vocab-pill" data-speak-vocab="${escapeHtml(w)}" title="Listen to pronunciation">
              🔊 ${escapeHtml(w)}
            </button>
          `).join('')}
        </div>
      </div>
    ` : '';

    const draftWords = this._draftText.trim() ? this._draftText.trim().split(/\s+/).length : 0;

    this.container.innerHTML = `
      <div class="comm-session-topbar">
        <button type="button" class="btn btn-secondary btn-sm comm-exit-session-btn">← Exit Exercise</button>
        <div class="comm-session-badges">
          <span class="cefr-pill ${sc.level === 'C2' ? 'badge-c2' : 'badge-c1'}">${escapeHtml(sc.level)}</span>
          <span class="comm-mode-pill">${this.session.mode === 'challenge' ? 'Challenge Mode' : 'Practice Mode'}</span>
          <span class="comm-progress-pill">Turn ${this.session.currentTurnIndex + 1} of ${totalTurns}</span>
          <span id="commTimerBadge" class="comm-timer-badge ${this.session.status === 'prep' ? 'is-prep' : ''}">
            ${this.session.status === 'prep'
              ? `Prep: ${formatDurationClock(this.session.prepRemainingSeconds)}`
              : `Elapsed: ${formatDurationClock(this.session.turnElapsedSeconds)}`}
          </span>
        </div>
      </div>

      <div class="comm-session-grid">
        <!-- Left Brief Column -->
        <aside class="comm-brief-card">
          <h3>${escapeHtml(sc.title)}</h3>
          <div class="comm-brief-field">
            <span class="comm-field-lbl">Your Role</span>
            <p>${escapeHtml(sc.role)}</p>
          </div>
          <div class="comm-brief-field">
            <span class="comm-field-lbl">Scenario Context</span>
            <p>${escapeHtml(sc.context)}</p>
          </div>
          ${audienceObj ? `
            <div class="comm-brief-field">
              <span class="comm-field-lbl">Target Audience</span>
              ${this.session.responses.length === 0 ? `
                <select id="commSessionAudienceSelect" class="comm-select" aria-label="Target Audience for Explanation" style="width: 100%; margin: 0.25rem 0;">
                  ${AUDIENCE_OPTIONS.map(a => `
                    <option value="${a.id}" ${this.session.audience === a.id ? 'selected' : ''}>${escapeHtml(a.label)} — ${escapeHtml(a.hint)}</option>
                  `).join('')}
                </select>
              ` : `
                <p><strong>${escapeHtml(audienceObj.label)}</strong> — ${escapeHtml(audienceObj.hint)}</p>
              `}
            </div>
          ` : ''}
          ${Array.isArray(sc.rhetoricalStrategies) && sc.rhetoricalStrategies.length > 0 ? `
            <div class="comm-brief-field">
              <span class="comm-field-lbl">Key Rhetorical Strategies</span>
              <div class="comm-vocab-chips">
                ${sc.rhetoricalStrategies.map(st => `<span class="comm-domain-pill">${escapeHtml(st)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          <div class="comm-brief-field">
            <span class="comm-field-lbl">Communication Objectives</span>
            <ul class="comm-objectives-list">
              ${sc.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
          ${vocabChipsHtml}
        </aside>

        <!-- Right Interactive Conversation & Composer -->
        <div class="comm-workspace-col">
          ${this.session.status === 'prep' ? `
            <div id="commPrepBanner" class="comm-prep-banner">
              <div>
                <strong>Preparation Window Active</strong> — Organize your key points. You can start responding immediately whenever ready.
              </div>
              <button type="button" class="btn btn-primary btn-sm comm-skip-prep-btn">Begin Response Now</button>
            </div>
          ` : ''}

          <div class="comm-thread-box">
            ${historyThreadHtml}
            ${hiddenFuture ? `
              <div class="comm-hidden-turns-notice">
                🔒 ${totalTurns - visibleTurns.length} upcoming follow-up turn${totalTurns - visibleTurns.length === 1 ? '' : 's'} hidden until you submit this response.
              </div>
            ` : ''}
          </div>

          ${coachingHtml}

          <div class="comm-composer-card">
            <div class="comm-composer-toolbar">
              <div class="comm-mic-controls">
                <button type="button" id="commMicToggleBtn" class="btn ${this.isDictating ? 'btn-crimson' : 'btn-emerald'} btn-sm">
                  ${this.isDictating ? '⏹ Stop Dictation' : '🎙 Speak Response'}
                </button>
                <canvas id="commVisualizerCanvas" class="comm-visualizer" width="160" height="32" style="display: ${this.isDictating ? 'block' : 'none'};"></canvas>
                <span class="comm-mic-status">${this.isDictating ? 'Listening… speak naturally (editable below)' : 'Voice dictation or typed response'}</span>
              </div>
              <span id="commDraftWordCount" class="comm-word-counter">${draftWords} words</span>
            </div>

            ${this.dictationError ? `<div class="comm-inline-alert" role="alert">${escapeHtml(this.dictationError)}</div>` : ''}
            ${this.interimTranscript ? `<div class="comm-interim-preview">Hearing: <em>${escapeHtml(this.interimTranscript)}</em></div>` : ''}

            <textarea id="commResponseInput" class="comm-response-textarea" rows="5"
              placeholder="Respond directly in character here—or click 'Speak Response' to dictate and refine your transcript..."
              aria-label="Your communication response">${escapeHtml(this._draftText)}</textarea>

            <div class="comm-composer-footer">
              <span class="comm-timer-note">Timers are advisory only and never penalize thoughtful answers.</span>
              <button type="button" id="commSubmitTurnBtn" class="btn btn-primary">
                ${isFinalTurn ? 'Complete &amp; Evaluate Session' : 'Submit &amp; Continue →'}
                <kbd class="hotkey-badge">Ctrl+↵</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire session events
    this.container.querySelector('.comm-exit-session-btn')?.addEventListener('click', () => {
      this.cleanupActiveMedia();
      this.session = null;
      this.view = 'selector';
      this.render();
    });

    this.container.querySelector('.comm-skip-prep-btn')?.addEventListener('click', () => {
      this.session?.startActivePhase();
      this.renderSession();
    });

    this.container.querySelectorAll('.comm-speak-prompt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const promptText = btn.getAttribute('data-prompt');
        if (promptText && this.speechEngine) {
          this.speechEngine.speakText(promptText, 0.95);
        }
      });
    });

    this.container.querySelectorAll('.comm-vocab-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const word = btn.getAttribute('data-speak-vocab');
        if (word && this.speechEngine) {
          this.speechEngine.speakVocabWord(word, 0.85);
        }
      });
    });

    const textarea = this.container.querySelector('#commResponseInput');
    const wordCounter = this.container.querySelector('#commDraftWordCount');
    if (textarea) {
      textarea.addEventListener('input', () => {
        this._draftText = textarea.value;
        if (this.currentInputMode === 'speech') {
          this.currentInputMode = 'mixed';
        }
        if (wordCounter) {
          const count = this._draftText.trim() ? this._draftText.trim().split(/\s+/).length : 0;
          wordCounter.textContent = `${count} words`;
        }
      });
      textarea.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
          e.preventDefault();
          this.handleSubmitCurrentTurn();
        }
      });
    }

    this.container.querySelector('#commMicToggleBtn')?.addEventListener('click', () => {
      this.toggleDictation();
    });

    this.container.querySelector('#commSubmitTurnBtn')?.addEventListener('click', () => {
      this.handleSubmitCurrentTurn();
    });

    this.container.querySelector('#commSessionAudienceSelect')?.addEventListener('change', (e) => {
      const nextAud = e.target.value;
      this.selectedAudience = nextAud;
      if (this.session && this.session.setAudience(nextAud)) {
        this.renderSession();
      }
    });
  }

  toggleDictation() {
    if (!this.speechEngine || !this.speechEngine.startFreeDictation) {
      this.dictationError = 'Speech engine unavailable; please type your response below.';
      this.renderSession();
      return;
    }

    if (this.isDictating) {
      this.speechEngine.stopFreeDictation();
      this.isDictating = false;
      this.interimTranscript = '';
      this.renderSession();
      return;
    }

    if (this.session && this.session.status === 'prep') {
      this.session.startActivePhase();
    }

    this.dictationError = '';
    this._dictationBaseText = this._draftText.trim();
    const canvas = this.container?.querySelector('#commVisualizerCanvas');

    const started = this.speechEngine.startFreeDictation({
      canvas,
      onStart: () => {
        this.isDictating = true;
        this.currentInputMode = this._dictationBaseText ? 'mixed' : 'speech';
        const btn = this.container?.querySelector('#commMicToggleBtn');
        if (btn) {
          btn.textContent = '⏹ Stop Dictation';
          btn.classList.remove('btn-emerald');
          btn.classList.add('btn-crimson');
        }
        if (canvas) canvas.style.display = 'block';
        const statusEl = this.container?.querySelector('.comm-mic-status');
        if (statusEl) statusEl.textContent = 'Listening… speak naturally (editable below)';
      },
      onTranscript: ({ finalText, interimText }) => {
        this.interimTranscript = interimText || '';
        const combined = [this._dictationBaseText, finalText].filter(Boolean).join(' ').trim();
        this._draftText = combined;

        const ta = this.container?.querySelector('#commResponseInput');
        if (ta) ta.value = combined;

        const wc = this.container?.querySelector('#commDraftWordCount');
        if (wc) {
          const count = combined ? combined.split(/\s+/).length : 0;
          wc.textContent = `${count} words`;
        }
      },
      onMetrics: (metrics) => {
        this.lastDictationMetrics = metrics;
      },
      onError: (msg) => {
        this.dictationError = msg;
        this.isDictating = false;
        this.interimTranscript = '';
        this.renderSession();
      },
      onStop: ({ finalText, elapsedSeconds, wpm }) => {
        this.isDictating = false;
        this.interimTranscript = '';
        if (wpm > 0) this.lastDictationMetrics = { elapsedSeconds, wpm };
        if (finalText) {
          this._draftText = [this._dictationBaseText, finalText].filter(Boolean).join(' ').trim();
        }
        if (this.view === 'session') this.renderSession();
      }
    });

    if (!started) {
      this.isDictating = false;
    }
  }

  handleSubmitCurrentTurn() {
    if (!this.session) return;
    if (this.isDictating && this.speechEngine) {
      this.speechEngine.stopFreeDictation();
      this.isDictating = false;
      this.interimTranscript = '';
    }

    const res = this.session.submitTurnResponse(this._draftText, {
      inputMode: this.currentInputMode,
      speechMetrics: this.lastDictationMetrics
    });

    if (!res.accepted) {
      this.dictationError = res.error || 'Please enter a response before submitting.';
      this.renderSession();
      return;
    }

    this._draftText = '';
    this.dictationError = '';
    this.currentInputMode = 'text';
    this.lastDictationMetrics = null;
    this.lastTurnCoaching = res.turnCoaching || null;

    if (res.completed && res.evaluation) {
      this.lastEvaluation = res.evaluation;
      this.progress.recordEvaluation(res.evaluation, {
        durationSeconds: res.evaluation.totalDurationSeconds
      });
      this.view = 'report';
    }
    this.render();
  }

  // ==========================================================================
  // 4. ASSESSMENT REPORT VIEW (TWO-LAYER ARCHITECTURE)
  // ==========================================================================

  renderReport() {
    if (!this.lastEvaluation) {
      this.view = 'dashboard';
      this.render();
      return;
    }

    const ev = this.lastEvaluation;
    const { layerA, layerB } = ev;
    const ling = layerA.linguisticMetrics;

    const criteriaCardsHtml = Object.values(layerB.criteria).map(c => {
      if (!c.applicable) {
        return `
          <div class="comm-criterion-card is-na">
            <div class="comm-crit-head">
              <span class="comm-crit-name">${escapeHtml(c.name)}</span>
              <span class="comm-crit-score is-na-pill">N/A (Monologue)</span>
            </div>
            <p class="comm-crit-rationale">${escapeHtml(c.rationale)}</p>
          </div>
        `;
      }

      const pct = Math.round((c.score / 5) * 100);
      return `
        <div class="comm-criterion-card">
          <div class="comm-crit-head">
            <span class="comm-crit-name">${escapeHtml(c.name)}</span>
            <span class="comm-crit-score">${c.score.toFixed(1)} / 5</span>
          </div>
          <div class="comm-crit-bar"><div class="comm-crit-fill" style="width: ${pct}%;"></div></div>
          <p class="comm-crit-rationale">${escapeHtml(c.rationale)}</p>
          ${c.evidence && c.evidence.length > 0 ? `
            <div class="comm-evidence-list">
              ${c.evidence.map(q => `<blockquote class="comm-evidence-quote">“${escapeHtml(q)}”</blockquote>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const recs = this.progress.getRecommendations(this.scenarios, ev.level, 2);

    this.container.innerHTML = `
      <div class="comm-subpage-header">
        <button type="button" class="btn btn-secondary btn-sm comm-back-dashboard-btn">← Communication Lab Dashboard</button>
        <div class="comm-subpage-title">
          <h2>Communication Assessment Report</h2>
          <p>${escapeHtml(ev.title)} · ${escapeHtml(ev.level)} · ${escapeHtml(ev.mode === 'challenge' ? 'Challenge Mode' : 'Practice Mode')} · Rubric v${escapeHtml(ev.rubricVersion)}</p>
        </div>
      </div>

      <!-- Score & Band Hero -->
      <div class="comm-report-hero">
        <div class="comm-hero-score">
          <div class="comm-score-big">${layerB.scaledScore25}<span>/25</span></div>
          <div class="comm-score-sub">${layerB.percentage}% (${layerB.rawTotal}/${layerB.maxApplicable} applicable pts)</div>
        </div>
        <div class="comm-hero-band">
          <span class="comm-band-pill">${escapeHtml(layerB.band.label)} (${escapeHtml(layerB.band.rangeLabel)})</span>
          <p>${escapeHtml(layerB.band.description)}</p>
          <span class="comm-band-disclaimer">Internal Communication Lab performance band (not an official CEFR exam certificate).</span>
        </div>
      </div>

      <!-- Layer B: Communicative Performance -->
      <section class="comm-report-section">
        <h3 class="comm-section-heading">Layer B — Communicative Performance (5 Criteria)</h3>
        <div class="comm-criteria-grid">
          ${criteriaCardsHtml}
        </div>
      </section>

      <!-- Weaknesses & Personalized Recommendations -->
      <section class="comm-report-section comm-two-col">
        <div class="comm-feedback-box">
          <h4>Key Strengths</h4>
          ${layerB.strengths.length > 0 ? `
            <ul>${layerB.strengths.map(s => `<li><strong>${escapeHtml(s.name)} (${s.score}/5):</strong> ${escapeHtml(s.detail)}</li>`).join('')}</ul>
          ` : '<p class="comm-muted">Complete more turns with explicit reasoning and examples to build clear strengths.</p>'}
        </div>
        <div class="comm-feedback-box">
          <h4>Priority Growth Areas &amp; Next Steps</h4>
          ${layerB.weaknesses.length > 0 ? `
            <ul>${layerB.weaknesses.map(w => `<li><strong>${escapeHtml(w.name)} (${w.score}/5):</strong> ${escapeHtml(w.detail)}</li>`).join('')}</ul>
          ` : '<p class="comm-muted">No major weaknesses flagged across applicable criteria.</p>'}
          <p class="comm-rec-summary"><strong>Recommendation:</strong> ${escapeHtml(layerB.recommendations.summary)}</p>
        </div>
      </section>

      <!-- Layer A: Linguistic Analysis (Kept Separate) -->
      <section class="comm-report-section comm-layer-a-box">
        <div class="comm-layer-a-header">
          <h4>Layer A — Linguistic Analysis (Informational, Separate from Communicative Score)</h4>
          <span>Reused from FluentEdge Linguistic Analyzer</span>
        </div>
        <div class="comm-layer-a-metrics">
          <div class="comm-la-item"><span>Total Words</span><strong>${ling.wordCount}</strong></div>
          <div class="comm-la-item"><span>Sentences</span><strong>${ling.sentenceCount}</strong></div>
          <div class="comm-la-item"><span>Avg Words/Sentence</span><strong>${ling.avgSentenceLength}</strong></div>
          <div class="comm-la-item"><span>Lexical Variety (TTR)</span><strong>${ling.typeTokenRatio}%</strong></div>
          <div class="comm-la-item"><span>C1/C2 Syntax Patterns</span><strong>${ling.identifiedStructures.length}</strong></div>
          <div class="comm-la-item"><span>Informal Register Flags</span><strong>${ling.informalMatches.length}</strong></div>
          ${layerA.speechMetrics?.avgWpm ? `<div class="comm-la-item"><span>Spoken Pace</span><strong>${layerA.speechMetrics.avgWpm} WPM</strong></div>` : ''}
        </div>
      </section>

      <div class="comm-report-actions">
        <button type="button" class="btn btn-secondary comm-retry-scenario-btn">↻ Retry Scenario</button>
        ${ev.category === 'explaining-complex-ideas' ? `
          <button type="button" class="btn btn-secondary comm-switch-audience-btn">👥 Explain to Another Audience</button>
        ` : ''}
        ${recs.exercises[0] ? `
          <button type="button" class="btn btn-primary comm-launch-rec-btn" data-scenario-id="${escapeHtml(recs.exercises[0].id)}">
            Try Recommended: ${escapeHtml(recs.exercises[0].title)} →
          </button>
        ` : ''}
        <button type="button" class="btn btn-secondary comm-open-progress-btn">View Progress Dashboard</button>
      </div>
    `;

    this.container.querySelector('.comm-back-dashboard-btn')?.addEventListener('click', () => {
      this.view = 'dashboard';
      this.render();
    });
    this.container.querySelector('.comm-retry-scenario-btn')?.addEventListener('click', () => {
      const sc = this.getScenarioById(ev.scenarioId);
      if (sc) this.startScenario(sc);
    });
    this.container.querySelector('.comm-switch-audience-btn')?.addEventListener('click', () => {
      const sc = this.getScenarioById(ev.scenarioId);
      if (!sc) return;
      const idx = AUDIENCE_OPTIONS.findIndex(a => a.id === this.selectedAudience);
      this.selectedAudience = AUDIENCE_OPTIONS[(idx + 1) % AUDIENCE_OPTIONS.length].id;
      this.startScenario(sc);
    });
    this.container.querySelector('.comm-launch-rec-btn')?.addEventListener('click', (e) => {
      const sc = this.getScenarioById(e.currentTarget.getAttribute('data-scenario-id'));
      if (sc) this.startScenario(sc);
    });
    this.container.querySelector('.comm-open-progress-btn')?.addEventListener('click', () => {
      this.view = 'progress';
      this.render();
    });
  }

  // ==========================================================================
  // 5. COMPONENT 6 — PERFORMANCE & PROGRESS DASHBOARD
  // ==========================================================================

  renderProgress() {
    const stats = this.progress.getSummaryStats();
    const history = this.progress.getHistory(20);
    const comp = stats.comparison;
    const recs = this.progress.getRecommendations(this.scenarios, this.targetLevel, 3);

    const skillBarsHtml = Object.keys(COMM_CRITERIA_META).map(key => {
      const meta = COMM_CRITERIA_META[key];
      const avg = stats.skillAverages[key];
      const pct = avg !== null ? Math.round((avg / 5) * 100) : 0;
      return `
        <div class="comm-skill-row">
          <div class="comm-skill-lbl">
            <span>${escapeHtml(meta.name)}</span>
            <strong>${avg !== null ? `${avg} / 5` : 'No data'}</strong>
          </div>
          <div class="comm-crit-bar"><div class="comm-crit-fill" style="width: ${pct}%;"></div></div>
        </div>
      `;
    }).join('');

    this.container.innerHTML = `
      <div class="comm-subpage-header">
        <button type="button" class="btn btn-secondary btn-sm comm-back-dashboard-btn">← Communication Lab Dashboard</button>
        <div class="comm-subpage-title">
          <h2>Component 6: Performance &amp; Progress</h2>
          <p>Longitudinal view of your communicative effectiveness, skill balance, and improvement over baseline.</p>
        </div>
      </div>

      <div class="comm-kpi-grid">
        <div class="comm-kpi-card">
          <span class="comm-kpi-lbl">Exercises Completed</span>
          <strong class="comm-kpi-val">${stats.totalCompleted}</strong>
          <span class="comm-kpi-sub">${stats.uniqueCompletedCount} unique scenarios</span>
        </div>
        <div class="comm-kpi-card">
          <span class="comm-kpi-lbl">Average Score</span>
          <strong class="comm-kpi-val">${stats.totalCompleted > 0 ? `${stats.averageScore25}/25` : '—'}</strong>
          <span class="comm-kpi-sub">Avg duration: ${formatDurationClock(stats.averageDurationSeconds)}</span>
        </div>
        <div class="comm-kpi-card">
          <span class="comm-kpi-lbl">Baseline → Recent Trend</span>
          <strong class="comm-kpi-val">${comp.hasData && comp.totalAttempts >= 2 ? `${comp.delta25 >= 0 ? '+' : ''}${comp.delta25}` : '—'}</strong>
          <span class="comm-kpi-sub">${comp.hasData ? `First attempts avg: ${comp.unfamiliarAverage25}/25` : 'Complete 2+ sessions'}</span>
        </div>
        <div class="comm-kpi-card">
          <span class="comm-kpi-lbl">Priority Growth Area</span>
          <strong class="comm-kpi-val">${stats.recurringWeaknesses[0] ? escapeHtml(COMM_CRITERIA_META[stats.recurringWeaknesses[0].criterion]?.shortName) : '—'}</strong>
          <span class="comm-kpi-sub">${stats.recurringWeaknesses[0] ? `Avg ${stats.recurringWeaknesses[0].averageScore}/5` : 'Balanced profile'}</span>
        </div>
      </div>

      <div class="comm-report-section comm-two-col">
        <div class="comm-feedback-box">
          <h4>Individual Skill Performance</h4>
          ${skillBarsHtml}
        </div>
        <div class="comm-feedback-box">
          <h4>Personalized Exercise Recommendations</h4>
          ${recs.exercises.map(sc => `
            <div class="comm-rec-item">
              <div>
                <strong>${escapeHtml(sc.title)}</strong>
                <div class="comm-muted">${escapeHtml(sc.level)} · ${escapeHtml(sc.category)}</div>
              </div>
              <button type="button" class="btn btn-primary btn-xs comm-launch-rec-btn" data-scenario-id="${escapeHtml(sc.id)}">Start</button>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="comm-report-section">
        <div class="comm-history-header">
          <h4>Recent Exercise History</h4>
          ${history.length > 0 ? `<button type="button" class="btn btn-secondary btn-xs comm-clear-history-btn">Clear History</button>` : ''}
        </div>
        ${history.length === 0 ? `
          <div class="comm-empty-state">No Communication Lab exercises recorded yet. Complete an exercise to track progress.</div>
        ` : `
          <div class="comm-history-list">
            ${history.map(item => {
              const scComp = this.progress.getScenarioComparison(item.scenarioId);
              const repeatBadge = scComp && scComp.attempts > 1
                ? `<span class="comm-repeat-delta">Initial ${scComp.initialScore25} → Latest ${scComp.latestScore25}</span>`
                : '';
              return `
                <div class="comm-history-row">
                  <div>
                    <strong>${escapeHtml(item.title)}</strong>
                    <div class="comm-muted">${escapeHtml(item.level)} · ${escapeHtml(item.category)} · ${escapeHtml(item.mode)} · ${new Date(item.timestamp).toLocaleDateString()}</div>
                  </div>
                  <div class="comm-history-right">
                    ${repeatBadge}
                    <span class="comm-band-pill">${item.scaledScore25}/25 (${escapeHtml(item.bandLabel)})</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;

    this.container.querySelector('.comm-back-dashboard-btn')?.addEventListener('click', () => {
      this.view = 'dashboard';
      this.render();
    });
    this.container.querySelectorAll('.comm-launch-rec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sc = this.getScenarioById(btn.getAttribute('data-scenario-id'));
        if (sc) this.startScenario(sc);
      });
    });
    this.container.querySelector('.comm-clear-history-btn')?.addEventListener('click', () => {
      if (confirm('Clear all saved Communication Lab progress history?')) {
        this.progress.clearAll();
        this.renderProgress();
      }
    });
  }
}



  // ==========================================
  // 6. MAIN APP LOGIC
  // ==========================================
/**
 * FluentEdge: C1–C2 English Training - Main Application Controller
 */
class FluentEdgeApp {
  constructor() {
    this.targetLevel = 'C1';
    try {
      this.targetLevel = localStorage.getItem('fluentedge_target_level') || 'C1';
    } catch (e) {}
    this.topicDifficulty = 'all';
    try {
      this.topicDifficulty = localStorage.getItem('fluentedge_topic_difficulty') || 'all';
    } catch (e) {}
    this.hasDrawnTopic = false;
    this.currentTopic = getDefaultStartingTopic(this.targetLevel);

    this.activeVocabulary = [];
    this.speechEngine = new SpeechEngine();
    this.communicationLab = null;
    this.lastEvaluationResult = null;
    this.meetsC1Threshold = false;
    this.currentStage = 1;
    this.lastEssayStage = 1;

    // Individual Word Practice (Repeat-After-Me Drill) state
    this.practiceQueue = [];
    this.practiceCurrentIndex = 0;
    this.masteredPracticeWords = new Set();
    this.practiceSpeed = 0.85;
    this.currentWordPracticeController = null;
    this.isPracticingWord = false;

    this.dom = {};
    this.init();
  }

  init() {
    this.cacheDomElements();
    this.bindEvents();
    this.bindHotkeys();
    this.setupSpeechEngineCallbacks();
    this.initVoiceSelection();
    if (this.dom.communicationLabPanel) {
      this.communicationLab = new CommunicationLabController({
        container: this.dom.communicationLabPanel,
        speechEngine: this.speechEngine,
        targetLevel: this.targetLevel,
        onExitLab: () => this.setStage(this.lastEssayStage || 1)
      });
    }
    this.setTargetLevel(this.targetLevel, true);
    this.setTopicDifficulty(this.topicDifficulty, false);
    this.loadTopic(this.currentTopic);
    this.updateEducationalRequirementsCard();
    this.setStage(1);
  }

  cacheDomElements() {
    this.dom = {
      // Header
      historyDrawer: null,
      closeHistoryBtn: null,
      clearHistoryBtn: null,
      historyList: null,
      modeC1Btn: document.getElementById('modeC1Btn'),
      modeC2Btn: document.getElementById('modeC2Btn'),
      commLabHeaderBtn: document.getElementById('commLabHeaderBtn'),

      // Voice & Accent Header Controls
      headerVoiceBar: document.getElementById('headerVoiceBar'),
      voiceFlagCards: document.querySelectorAll('.voice-flag-card'),
      voiceGenderBtns: document.querySelectorAll('.voice-gender-btn'),

      // Stepper
      phaseStepper: document.querySelector('.phase-stepper'),
      stepIndicator1: document.getElementById('stepIndicator1'),
      stepIndicator2: document.getElementById('stepIndicator2'),
      stepIndicator3: document.getElementById('stepIndicator3'),
      step3LockIcon: document.getElementById('step3LockIcon'),
      step1LexisHint: document.getElementById('step1LexisHint'),
      step2WordCountHint: document.getElementById('step2WordCountHint'),
      targetWordCountHint: document.getElementById('targetWordCountHint'),

      // Workspaces & Stages
      mainWritingWorkspace: document.getElementById('mainWritingWorkspace'),
      stage1Panel: document.getElementById('stage1Panel'),
      stage2Panel: document.getElementById('stage2Panel'),
      speakingStudio: document.getElementById('speakingStudio'),
      communicationLabPanel: document.getElementById('communicationLabPanel'),
      chromeOriginNotice: document.getElementById('chromeOriginNotice'),
      proceedToStage2Btn: document.getElementById('proceedToStage2Btn'),
      backToStage1Btn: document.getElementById('backToStage1Btn'),
      writingTopicPill: document.getElementById('writingTopicPill'),
      stage2VocabDock: document.getElementById('stage2LexisDock'),
      stage2VocabChips: document.getElementById('stage2VocabChips'),
      stage2VocabCountDisplay: document.getElementById('stage2VocabCountDisplay'),

      // Educational Requirements Card
      stage1ReqsCard: document.getElementById('stage1ReqsCard'),
      reqsLevelIndicator: document.getElementById('reqsLevelIndicator'),
      reqsLevelTagline: document.getElementById('reqsLevelTagline'),
      reqsHeaderCallout: document.getElementById('reqsHeaderCallout'),
      reqsWordMetric: document.getElementById('reqsWordMetric'),
      reqsWordDesc: document.getElementById('reqsWordDesc'),
      reqsLexisMetric: document.getElementById('reqsLexisMetric'),
      reqsLexisDesc: document.getElementById('reqsLexisDesc'),
      reqsSyntaxMetric: document.getElementById('reqsSyntaxMetric'),
      reqsSyntaxDesc: document.getElementById('reqsSyntaxDesc'),
      reqsPassMetric: document.getElementById('reqsPassMetric'),
      reqsPassDesc: document.getElementById('reqsPassDesc'),

      // Topic Card & Tree Architecture
      rerollTopicBtn: document.getElementById('rerollTopicBtn'),
      rerollTechTopicBtn: document.getElementById('rerollTechTopicBtn'),
      topicTreeBadge: document.getElementById('topicTreeBadge'),
      topicTreeBadgeText: document.getElementById('topicTreeBadgeText'),
      topicDifficultySelector: document.getElementById('topicDifficultySelector'),
      topicDifficultyBtn: document.getElementById('topicDifficultyBtn'),
      topicDifficultyValue: document.getElementById('topicDifficultyValue'),
      topicDifficultyDropdown: document.getElementById('topicDifficultyDropdown'),
      diffIndicatorDot: document.getElementById('diffIndicatorDot'),
      topicComplexityBadge: document.getElementById('topicComplexityBadge'),
      topicCategory: document.getElementById('topicCategory'),
      topicType: document.getElementById('topicType'),
      topicTime: document.getElementById('topicTime'),
      topicTitle: document.getElementById('topicTitle'),
      topicMainSubjectNode: document.getElementById('topicMainSubjectNode'),
      topicMainSubjectText: document.getElementById('topicMainSubjectText'),
      topicSubTheme1Node: document.getElementById('topicSubTheme1Node'),
      topicSubTheme1Text: document.getElementById('topicSubTheme1Text'),
      topicSubTheme2Node: document.getElementById('topicSubTheme2Node'),
      topicSubTheme2Text: document.getElementById('topicSubTheme2Text'),
      topicDirective: document.getElementById('topicDirective'),
      vocabGrid: document.getElementById('vocabGrid'),
      vocabUsedCounter: document.getElementById('vocabUsedCounter'),
      rerollVocabBtn: document.getElementById('rerollVocabBtn'),

      // Writing Studio
      essayInput: document.getElementById('essayInput'),
      liveWordCount: document.getElementById('liveWordCount'),
      liveParaCount: document.getElementById('liveParaCount'),
      targetWordCountHint: document.getElementById('targetWordCountHint'),
      targetParaCountHint: document.getElementById('targetParaCountHint'),
      lengthGuidanceBadge: document.getElementById('lengthGuidanceBadge'),
      radarBadgesRow: document.getElementById('radarBadgesRow'),
      radarCountDisplay: document.getElementById('radarCountDisplay'),
      evaluateEssayBtn: document.getElementById('evaluateEssayBtn'),
      clearEssayBtn: document.getElementById('clearEssayBtn'),

      // Evaluation Modal
      evalModalBackdrop: document.getElementById('evalModalBackdrop'),
      closeEvalModalBtn: document.getElementById('closeEvalModalBtn'),
      evalScoreTotal: document.getElementById('evalScoreTotal'),
      evalPercentage: document.getElementById('evalPercentage'),
      evalVerdictTitle: document.getElementById('evalVerdictTitle'),
      evalVerdictDesc: document.getElementById('evalVerdictDesc'),
      scaleContentScore: document.getElementById('scaleContentScore'),
      scaleContentFeedback: document.getElementById('scaleContentFeedback'),
      scaleCommScore: document.getElementById('scaleCommScore'),
      scaleCommFeedback: document.getElementById('scaleCommFeedback'),
      scaleOrgScore: document.getElementById('scaleOrgScore'),
      scaleOrgFeedback: document.getElementById('scaleOrgFeedback'),
      scaleLangScore: document.getElementById('scaleLangScore'),
      scaleLangFeedback: document.getElementById('scaleLangFeedback'),
      gatekeeperBanner: document.getElementById('gatekeeperBanner'),
      gatekeeperHeading: document.getElementById('gatekeeperHeading'),
      gatekeeperSubtext: document.getElementById('gatekeeperSubtext'),
      gatekeeperActionBtn: document.getElementById('gatekeeperActionBtn'),

      // Front-and-Center Requirement Alert Modal
      reqAlertBackdrop: document.getElementById('reqAlertBackdrop'),
      reqAlertCard: document.getElementById('reqAlertCard'),
      reqAlertPill: document.getElementById('reqAlertPill'),
      reqAlertTitle: document.getElementById('reqAlertTitle'),
      reqAlertDesc: document.getElementById('reqAlertDesc'),
      reqAlertBody: document.getElementById('reqAlertBody'),
      reqAlertActionBtn: document.getElementById('reqAlertActionBtn'),
      closeReqAlertBtn: document.getElementById('closeReqAlertBtn'),

      // Speaking Studio
      returnToWritingBtn: document.getElementById('returnToWritingBtn'),
      teleprompterText: document.getElementById('teleprompterText'),
      retrySpeakingBtn: document.getElementById('retrySpeakingBtn'),
      startSpeakingBtn: document.getElementById('startSpeakingBtn'),
      stopSpeakingBtn: document.getElementById('stopSpeakingBtn'),
      playModelAudioBtn: document.getElementById('playModelAudioBtn'),
      playModelAudioBtnText: document.getElementById('playModelAudioBtnText'),
      stopModelAudioBtn: document.getElementById('stopModelAudioBtn'),
      visualizerCanvas: document.getElementById('visualizerCanvas'),
      liveSpeakingWpm: document.getElementById('liveSpeakingWpm'),
      liveSpeakingAcc: document.getElementById('liveSpeakingAcc'),
      liveSpeakingTime: document.getElementById('liveSpeakingTime'),
      speakingReportPanel: document.getElementById('speakingReportPanel'),
      speakingVoiceTip: document.getElementById('speakingVoiceTip'),
      speakingVoiceTipName: document.getElementById('speakingVoiceTipName'),

      // AI Essay Prompt Generator
      copyAiPromptBtn: document.getElementById('copyAiPromptBtn'),
      copyAiPromptBtnText: document.getElementById('copyAiPromptBtnText'),
      previewAiPromptBtn: document.getElementById('previewAiPromptBtn'),
      reqAlertCopyAiBtn: document.getElementById('reqAlertCopyAiBtn'),
      reqAlertCopyAiBtnText: document.getElementById('reqAlertCopyAiBtnText'),
      aiPromptModalBackdrop: document.getElementById('aiPromptModalBackdrop'),
      aiPromptModalCard: document.getElementById('aiPromptModalCard'),
      closeAiPromptModalBtn: document.getElementById('closeAiPromptModalBtn'),
      copyPromptInsideModalBtn: document.getElementById('copyPromptInsideModalBtn'),
      modalCopyBtnText: document.getElementById('modalCopyBtnText'),
      primaryCopyAiPromptBtn: document.getElementById('primaryCopyAiPromptBtn'),
      primaryCopyBtnLabel: document.getElementById('primaryCopyBtnLabel'),
      aiPromptLevelBadge: document.getElementById('aiPromptLevelBadge'),
      aiPromptWordTargetBadge: document.getElementById('aiPromptWordTargetBadge'),
      aiPromptFocusBadge: document.getElementById('aiPromptFocusBadge'),
      aiPromptVocabChips: document.getElementById('aiPromptVocabChips'),
      aiPromptVocabCount: document.getElementById('aiPromptVocabCount'),
      aiPromptTextarea: document.getElementById('aiPromptTextarea'),

      // Individual Word Practice Modal Elements
      wordPracticeModalBackdrop: document.getElementById('wordPracticeModalBackdrop'),
      closeWordPracticeModalBtn: document.getElementById('closeWordPracticeModalBtn'),
      wordPracticeStepPill: document.getElementById('wordPracticeStepPill'),
      wordPracticeTargetWord: document.getElementById('wordPracticeTargetWord'),
      wordPracticePosBadge: document.getElementById('wordPracticePosBadge'),
      wordPracticeSyllables: document.getElementById('wordPracticeSyllables'),
      wordPracticeDefBox: document.getElementById('wordPracticeDefBox'),
      wordPracticeDefText: document.getElementById('wordPracticeDefText'),
      wordPracticePlayModelBtn: document.getElementById('wordPracticePlayModelBtn'),
      wordPracticeModelBtnLabel: document.getElementById('wordPracticeModelBtnLabel'),
      wordPracticeSpeedSlowBtn: document.getElementById('wordPracticeSpeedSlowBtn'),
      wordPracticeSpeedNormalBtn: document.getElementById('wordPracticeSpeedNormalBtn'),
      wordPracticeVoiceTag: document.getElementById('wordPracticeVoiceTag'),
      wordPracticeMicBtn: document.getElementById('wordPracticeMicBtn'),
      wordPracticeMicStatusLabel: document.getElementById('wordPracticeMicStatusLabel'),
      wordPracticeMicStatusHint: document.getElementById('wordPracticeMicStatusHint'),
      wordPracticeScoreBadge: document.getElementById('wordPracticeScoreBadge'),
      wordPracticeScorePct: document.getElementById('wordPracticeScorePct'),
      wordPracticeMeterFill: document.getElementById('wordPracticeMeterFill'),
      wordPracticeTargetDisplay: document.getElementById('wordPracticeTargetDisplay'),
      wordPracticeSpokenDisplay: document.getElementById('wordPracticeSpokenDisplay'),
      wordPracticeFeedbackText: document.getElementById('wordPracticeFeedbackText'),
      wordPracticePrevBtn: document.getElementById('wordPracticePrevBtn'),
      wordPracticeNextBtn: document.getElementById('wordPracticeNextBtn'),
      wordPracticeMasteredSummary: document.getElementById('wordPracticeMasteredSummary')
    };
  }

  bindEvents() {
    // Mode toggle events (overlapping card stack toggle)
    const toggleStandard = () => {
      this.setTargetLevel(this.targetLevel === 'C1' ? 'C2' : 'C1');
    };

    if (this.dom.modeC1Btn) {
      this.dom.modeC1Btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleStandard();
      });
    }
    if (this.dom.modeC2Btn) {
      this.dom.modeC2Btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleStandard();
      });
    }
    const cefrSwitch = document.querySelector('.cefr-toggle-switch');
    if (cefrSwitch) {
      cefrSwitch.addEventListener('click', toggleStandard);
    }

    // Kokoro TTS Voice Selection Buttons
    if (this.dom.voiceGenderBtns) {
      this.dom.voiceGenderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const voiceId = btn.getAttribute('data-voice');
          this.selectVoice(voiceId);
        });
      });
    }



    // Topic events (Draw New Tree Topic)
    if (this.dom.rerollTopicBtn) {
      this.dom.rerollTopicBtn.addEventListener('click', () => {
        this.rerollTopic();
      });
    }

    // Professional Tech Topic event (Draw Tech Topic)
    if (this.dom.rerollTechTopicBtn) {
      this.dom.rerollTechTopicBtn.addEventListener('click', () => {
        this.rerollTechTopic();
      });
    }

    // Topic Difficulty Selector & Dropdown
    if (this.dom.topicDifficultyBtn && this.dom.topicDifficultySelector) {
      this.dom.topicDifficultyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = this.dom.topicDifficultySelector.classList.toggle('open');
        this.dom.topicDifficultyBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      if (this.dom.topicDifficultyDropdown) {
        this.dom.topicDifficultyDropdown.addEventListener('click', (e) => {
          const option = e.target.closest('.difficulty-option');
          if (!option) return;
          const selectedDiff = option.dataset.difficulty;
          this.setTopicDifficulty(selectedDiff, true);
          this.dom.topicDifficultySelector.classList.remove('open');
          this.dom.topicDifficultyBtn.setAttribute('aria-expanded', 'false');
        });
      }

      document.addEventListener('click', (e) => {
        if (!this.dom.topicDifficultySelector.contains(e.target)) {
          this.dom.topicDifficultySelector.classList.remove('open');
          this.dom.topicDifficultyBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    if (this.dom.rerollVocabBtn) {
      this.dom.rerollVocabBtn.addEventListener('click', () => {
        if (this.hasEssayContent()) {
          if (!confirm("You have an essay in progress. Rerolling compulsory target lexis will generate a new set of 10 words, and words you have already written may no longer count. Are you sure you want to reroll?")) {
            return;
          }
        }
        this.refreshRandomVocabulary(true);
      });
    }

    // Editor events
    this.dom.essayInput.addEventListener('input', () => this.handleEditorInput());
    this.dom.clearEssayBtn.addEventListener('click', () => this.clearEssay());
    this.dom.evaluateEssayBtn.addEventListener('click', () => this.triggerEvaluation());

    // Modal events
    this.dom.closeEvalModalBtn.addEventListener('click', () => this.closeEvaluationModal());
    this.dom.evalModalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.dom.evalModalBackdrop) this.closeEvaluationModal();
    });
    this.dom.gatekeeperActionBtn.addEventListener('click', () => this.handleGatekeeperAction());

    // Front-and-Center Requirement Alert Modal events
    if (this.dom.closeReqAlertBtn) {
      this.dom.closeReqAlertBtn.addEventListener('click', () => this.closeRequirementAlert());
    }
    if (this.dom.reqAlertActionBtn) {
      this.dom.reqAlertActionBtn.addEventListener('click', () => this.closeRequirementAlert());
    }
    if (this.dom.reqAlertBackdrop) {
      this.dom.reqAlertBackdrop.addEventListener('click', (e) => {
        if (e.target === this.dom.reqAlertBackdrop) this.closeRequirementAlert();
      });
    }

    // Speaking Studio events
    this.dom.returnToWritingBtn.addEventListener('click', () => this.returnToWriting());
    if (this.dom.retrySpeakingBtn) {
      this.dom.retrySpeakingBtn.addEventListener('click', () => this.retrySpeakingSession());
    }
    this.dom.startSpeakingBtn.addEventListener('click', () => this.startSpeakingSession());
    this.dom.stopSpeakingBtn.addEventListener('click', () => this.stopSpeakingSession());
    this.dom.playModelAudioBtn.addEventListener('click', () => this.playModelAudio());
    this.dom.stopModelAudioBtn.addEventListener('click', () => this.stopModelAudio());


    // Guard against accidental window/tab close or refresh when draft exists
    window.addEventListener('beforeunload', (e) => {
      if (this.hasEssayContent()) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    // Stepper navigation events
    if (this.dom.stepIndicator1) {
      this.dom.stepIndicator1.addEventListener('click', () => this.setStage(1));
      this.dom.stepIndicator1.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.setStage(1); }
      });
    }
    if (this.dom.stepIndicator2) {
      this.dom.stepIndicator2.addEventListener('click', () => this.setStage(2));
      this.dom.stepIndicator2.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.setStage(2); }
      });
    }
    if (this.dom.stepIndicator3) {
      this.dom.stepIndicator3.addEventListener('click', () => this.setStage(3));
      this.dom.stepIndicator3.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.setStage(3); }
      });
    }
    if (this.dom.commLabHeaderBtn) {
      this.dom.commLabHeaderBtn.addEventListener('click', () => {
        if (this.currentStage === 4) {
          this.setStage(this.lastEssayStage || 1);
        } else {
          this.setStage(4);
        }
      });
    }

    // Stage transition buttons
    if (this.dom.proceedToStage2Btn) {
      this.dom.proceedToStage2Btn.addEventListener('click', () => this.setStage(2));
    }
    if (this.dom.backToStage1Btn) {
      this.dom.backToStage1Btn.addEventListener('click', () => this.setStage(1));
    }

    // AI Essay Prompt Generator events
    if (this.dom.copyAiPromptBtn) {
      this.dom.copyAiPromptBtn.addEventListener('click', () => this.handleQuickCopyAiPrompt());
    }
    if (this.dom.previewAiPromptBtn) {
      this.dom.previewAiPromptBtn.addEventListener('click', () => this.openAiPromptModal());
    }
    if (this.dom.closeAiPromptModalBtn) {
      this.dom.closeAiPromptModalBtn.addEventListener('click', () => this.closeAiPromptModal());
    }
    if (this.dom.copyPromptInsideModalBtn) {
      this.dom.copyPromptInsideModalBtn.addEventListener('click', () => this.handleModalCopyAiPrompt());
    }
    if (this.dom.primaryCopyAiPromptBtn) {
      this.dom.primaryCopyAiPromptBtn.addEventListener('click', () => this.handleModalCopyAiPrompt());
    }
    if (this.dom.aiPromptModalBackdrop) {
      this.dom.aiPromptModalBackdrop.addEventListener('click', (e) => {
        if (e.target === this.dom.aiPromptModalBackdrop) this.closeAiPromptModal();
      });
    }
    if (this.dom.reqAlertCopyAiBtn) {
      this.dom.reqAlertCopyAiBtn.addEventListener('click', () => {
        this.closeRequirementAlert();
        this.handleQuickCopyAiPrompt(true);
      });
    }

    // Individual Word Practice Modal events
    if (this.dom.closeWordPracticeModalBtn) {
      this.dom.closeWordPracticeModalBtn.addEventListener('click', () => this.closeWordPracticeModal());
    }
    if (this.dom.wordPracticeModalBackdrop) {
      this.dom.wordPracticeModalBackdrop.addEventListener('click', (e) => {
        if (e.target === this.dom.wordPracticeModalBackdrop) this.closeWordPracticeModal();
      });
    }
    if (this.dom.wordPracticePlayModelBtn) {
      this.dom.wordPracticePlayModelBtn.addEventListener('click', () => this.playCurrentPracticeModelAudio());
    }
    if (this.dom.wordPracticeSpeedSlowBtn) {
      this.dom.wordPracticeSpeedSlowBtn.addEventListener('click', () => this.setPracticeSpeed(0.7));
    }
    if (this.dom.wordPracticeSpeedNormalBtn) {
      this.dom.wordPracticeSpeedNormalBtn.addEventListener('click', () => this.setPracticeSpeed(0.85));
    }
    if (this.dom.wordPracticeMicBtn) {
      this.dom.wordPracticeMicBtn.addEventListener('click', () => this.toggleWordPracticeRecording());
    }
    if (this.dom.wordPracticePrevBtn) {
      this.dom.wordPracticePrevBtn.addEventListener('click', () => this.prevWordPractice());
    }
    if (this.dom.wordPracticeNextBtn) {
      this.dom.wordPracticeNextBtn.addEventListener('click', () => this.nextWordPractice());
    }
  }

  bindHotkeys() {
    document.addEventListener('keydown', (e) => {
      const reqAlertOpen = this.dom.reqAlertBackdrop && (
        this.dom.reqAlertBackdrop.classList.contains('open') ||
        this.dom.reqAlertBackdrop.style.display === 'flex'
      );

      // Escape / Enter when requirement alert is open -> close alert & focus editor
      if (reqAlertOpen && (e.key === 'Escape' || e.key === 'Enter')) {
        e.preventDefault();
        this.closeRequirementAlert();
        return;
      }

      const aiPromptOpen = this.dom.aiPromptModalBackdrop && (
        this.dom.aiPromptModalBackdrop.classList.contains('open') ||
        this.dom.aiPromptModalBackdrop.style.display === 'flex'
      );

      // Escape / Enter when AI prompt modal is open
      if (aiPromptOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.closeAiPromptModal();
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          this.handleModalCopyAiPrompt();
          return;
        }
      }

      const wordPracticeOpen = this.dom.wordPracticeModalBackdrop && (
        this.dom.wordPracticeModalBackdrop.classList.contains('open') ||
        this.dom.wordPracticeModalBackdrop.style.display === 'flex'
      );

      // Escape when word practice modal is open
      if (wordPracticeOpen && e.key === 'Escape') {
        e.preventDefault();
        this.closeWordPracticeModal();
        return;
      }

      const modalOpen = (this.dom.evalModalBackdrop.classList.contains('visible') ||
                        this.dom.evalModalBackdrop.style.display === 'flex' ||
                        this.dom.evalModalBackdrop.classList.contains('open')) ||
                        Boolean(reqAlertOpen) ||
                        Boolean(aiPromptOpen) ||
                        Boolean(wordPracticeOpen);
      const inTextField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

      // Alt+1  →  Stage 1 (Topic & Lexis Educational Guide)
      if (e.altKey && e.key === '1' && !modalOpen) {
        e.preventDefault();
        this.setStage(1);
        return;
      }

      // Alt+2  →  Stage 2 (Writing & Evaluation Studio)
      if (e.altKey && e.key === '2' && !modalOpen) {
        e.preventDefault();
        this.setStage(2);
        return;
      }

      // Alt+3  →  Stage 3 (Speaking Studio)
      if (e.altKey && e.key === '3' && !modalOpen) {
        e.preventDefault();
        this.setStage(3);
        return;
      }

      // Alt+4  →  Stage 4 (Communication Lab)
      if (e.altKey && e.key === '4' && !modalOpen) {
        e.preventDefault();
        this.setStage(4);
        return;
      }

      // Enter on Stage 1 (when outside of text inputs/buttons) -> Proceed to Stage 2
      if (e.key === 'Enter' && this.currentStage === 1 && !inTextField && !modalOpen && !reqAlertOpen) {
        e.preventDefault();
        this.setStage(2);
        return;
      }

      // Alt+P  →  Copy AI Prompt
      if (e.altKey && (e.key === 'p' || e.key === 'P') && !modalOpen) {
        e.preventDefault();
        this.handleQuickCopyAiPrompt();
        return;
      }

      // Alt+M  →  Toggle C1 / C2 Standard Mode
      if (e.altKey && (e.key === 'm' || e.key === 'M') && !modalOpen) {
        e.preventDefault();
        const nextMode = this.targetLevel === 'C1' ? 'C2' : 'C1';
        this.setTargetLevel(nextMode);
        return;
      }

      // Alt+T  →  Draw New Topic (Randomize tree architecture)
      if (e.altKey && (e.key === 't' || e.key === 'T') && !modalOpen) {
        e.preventDefault();
        this.rerollTopic();
        return;
      }

      // Alt+K (or Alt+W)  →  Draw Professional Tech Topic
      if (e.altKey && (e.key === 'k' || e.key === 'K' || e.key === 'w' || e.key === 'W') && !modalOpen) {
        e.preventDefault();
        this.rerollTechTopic();
        return;
      }

      // Ctrl+Enter  →  Evaluate (works even from inside the essay textarea)
      if (e.ctrlKey && e.key === 'Enter' && !modalOpen) {
        e.preventDefault();
        this.triggerEvaluation();
      }
    });
  }

  setupSpeechEngineCallbacks() {
    this.speechEngine.onStateChange = ({ status }) => {
      if (status === 'recording') {
        this.dom.startSpeakingBtn.style.display = 'none';
        if (this.dom.retrySpeakingBtn) this.dom.retrySpeakingBtn.style.display = 'none';
        this.dom.stopSpeakingBtn.style.display = 'inline-flex';
      } else if (status === 'idle') {
        if (!this._isEvaluatingSpeech) {
          this.dom.startSpeakingBtn.style.display = 'inline-flex';
          if (this.dom.retrySpeakingBtn) this.dom.retrySpeakingBtn.style.display = 'inline-flex';
          this.dom.stopSpeakingBtn.style.display = 'none';
        }
      } else if (status === 'model_speaking') {
        this.dom.playModelAudioBtn.style.display = 'none';
        this.dom.stopModelAudioBtn.style.display = 'inline-flex';
      }
    };

    this.speechEngine.onComplete = () => {
      this.stopSpeakingSession();
    };

    this.speechEngine.onWordUpdate = ({ tokens, accuracy, wpm, elapsedSeconds }) => {
      this.updateTeleprompterDisplay(tokens);
      this.dom.liveSpeakingAcc.textContent = `${accuracy}%`;
      this.dom.liveSpeakingWpm.textContent = `${wpm}`;
      this.dom.liveSpeakingTime.textContent = this.formatSeconds(elapsedSeconds);
    };

    this.speechEngine.onMetricsUpdate = ({ elapsedSeconds, wpm }) => {
      this.dom.liveSpeakingTime.textContent = this.formatSeconds(elapsedSeconds);
      this.dom.liveSpeakingWpm.textContent = `${wpm}`;
    };

    this.speechEngine.onError = (message) => {
    };



    this.speechEngine.onVoiceChange = ({ voiceId }) => {
      this.updateVoiceUI(voiceId);
    };
  }

  initVoiceSelection() {
    let savedVoice = 'af_heart';
    try {
      savedVoice = localStorage.getItem('fluentedge_selected_voice') || 'af_heart';
      if (savedVoice === 'bf_emma') savedVoice = 'bf_isabella';
      if (savedVoice === 'af_sarah' || savedVoice === 'af_bella') savedVoice = 'af_heart';
      if (savedVoice === 'bm_george') savedVoice = 'bm_fable';
      if (savedVoice === 'am_adam') savedVoice = 'am_michael';
    } catch (e) {}
    this.speechEngine.setVoice(savedVoice);
    this.updateVoiceUI(this.speechEngine.currentVoiceId);
    // Background load Kokoro Neural TTS model
    this.speechEngine.initKokoro().catch(err => {
      console.warn("Kokoro TTS background initialization note:", err);
    });
  }

  selectVoice(voiceId) {
    if (!voiceId) return;
    this.speechEngine.setVoice(voiceId);
    try {
      localStorage.setItem('fluentedge_selected_voice', voiceId);
    } catch (e) {}
    this.updateVoiceUI(voiceId);
  }

  updateVoiceUI(voiceId) {
    if (!this.dom.voiceGenderBtns) return;
    let selectedAccent = 'us';
    this.dom.voiceGenderBtns.forEach(btn => {
      const isActive = btn.getAttribute('data-voice') === voiceId;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        selectedAccent = btn.getAttribute('data-accent') || 'us';
      }
    });

    if (this.dom.voiceFlagCards) {
      this.dom.voiceFlagCards.forEach(card => {
        const isCardActive = card.getAttribute('data-accent') === selectedAccent;
        card.classList.toggle('active', isCardActive);
      });
    }

    // Synchronize "Listen to Model" button label with selected voice
    const voiceLabels = {
      af_heart: 'Listen to Model (USA Female - Heart)',
      am_michael: 'Listen to Model (USA Male - Michael)',
      bf_isabella: 'Listen to Model (UK Female - Isabella)',
      bm_fable: 'Listen to Model (UK Male - Fable)'
    };
    const label = voiceLabels[voiceId] || 'Listen to Model Audio';

    if (this.dom.playModelAudioBtnText) {
      this.dom.playModelAudioBtnText.textContent = label;
    } else if (this.dom.playModelAudioBtn) {
      const svg = this.dom.playModelAudioBtn.querySelector('svg');
      this.dom.playModelAudioBtn.innerHTML = '';
      if (svg) this.dom.playModelAudioBtn.appendChild(svg);
      const span = document.createElement('span');
      span.id = 'playModelAudioBtnText';
      span.textContent = label;
      this.dom.playModelAudioBtn.appendChild(span);
      this.dom.playModelAudioBtnText = span;
    }

    // Synchronize teleprompter legend tip with selected voice
    const tipVoiceLabels = {
      af_heart: 'USA Female (Heart)',
      am_michael: 'USA Male (Michael)',
      bf_isabella: 'UK Female (Isabella)',
      bm_fable: 'UK Male (Fable)'
    };
    const tipVoice = tipVoiceLabels[voiceId] || 'selected voice';
    if (this.dom.speakingVoiceTipName) {
      this.dom.speakingVoiceTipName.textContent = tipVoice;
    } else if (this.dom.speakingVoiceTip) {
      this.dom.speakingVoiceTip.textContent = `Tip: Click any word to hear its ${tipVoice} pronunciation!`;
    }
  }



  setTargetLevel(level, force = false) {
    if (!force && level === this.targetLevel) {
      return;
    }
    if (!force && this.hasEssayContent()) {
      if (!confirm("You have an essay in progress. Switching target standards between C1 and C2 will reconfigure your word count target and compulsory vocabulary. Are you sure you want to switch standards?")) {
        return;
      }
    }
    this.targetLevel = level;
    try {
      localStorage.setItem('fluentedge_target_level', level);
    } catch (e) {}

    const isC2 = level === 'C2';

    if (this.dom.modeC1Btn && this.dom.modeC2Btn) {
      this.dom.modeC1Btn.classList.toggle('active', !isC2);
      this.dom.modeC1Btn.setAttribute('aria-checked', !isC2 ? 'true' : 'false');
      this.dom.modeC2Btn.classList.toggle('active', isC2);
      this.dom.modeC2Btn.setAttribute('aria-checked', isC2 ? 'true' : 'false');
    }

    if (isC2) {
      document.body.classList.add('theme-c2');
    } else {
      document.body.classList.remove('theme-c2');
    }

    if (this.dom.brandCrest) {
      this.dom.brandCrest.textContent = level;
      this.dom.brandCrest.title = isC2
        ? "FluentEdge — Current Standard: C2 Proficiency"
        : "FluentEdge — Current Standard: C1 Advanced";
    }

    if (this.dom.step1LexisHint) {
      this.dom.step1LexisHint.textContent = isC2
        ? "C2 Standards, Criteria & Workflow"
        : "C1 Standards, Criteria & Workflow";
    }
    if (this.dom.step2WordCountHint) {
      this.dom.step2WordCountHint.textContent = isC2
        ? "280-320 Words & Syntactic Complexity"
        : "220-260 Words & Syntactic Complexity";
    }
    if (this.dom.targetWordCountHint) {
      this.dom.targetWordCountHint.textContent = isC2
        ? "(280-320 target)"
        : "(220-260 target)";
    }

    if (this.currentTopic) {
      if (this.currentTopic.isTechTopic) {
        this.currentTopic.type = isC2 ? 'C2 Tech Executive Strategic Brief' : 'C1 Professional Tech Proposal & Architecture Review';
      } else {
        this.currentTopic.type = isC2 ? 'C2 Proficiency Discursive Essay' : 'C1/C2 Academic Essay';
      }
      this.currentTopic.cefrTarget = isC2 ? 'C2' : 'C1 / C2';
      this.currentTopic.recommendedTime = isC2 ? '50 minutes' : '45 minutes';
      if (this.dom.topicType) this.dom.topicType.textContent = this.currentTopic.type;
      if (this.dom.topicTime) this.dom.topicTime.textContent = this.currentTopic.recommendedTime;
    }

    this.updateEducationalRequirementsCard();

    if (this.communicationLab) {
      this.communicationLab.setTargetLevel(level);
    }

    if (this.dom.essayInput) {
      this.refreshRandomVocabulary(true);
      this.handleEditorInput();
    }
  }

  updateEducationalRequirementsCard() {
    const isC2 = this.targetLevel === 'C2';

    if (this.dom.reqsLevelIndicator) {
      this.dom.reqsLevelIndicator.textContent = isC2 ? 'CEFR C2 STANDARD' : 'CEFR C1 STANDARD';
    }
    if (this.dom.reqsLevelTagline) {
      this.dom.reqsLevelTagline.textContent = isC2
        ? 'Mastery Level Academic Benchmark'
        : 'Effective Operational Proficiency Standard';
    }
    if (this.dom.reqsHeaderCallout) {
      this.dom.reqsHeaderCallout.textContent = isC2
        ? 'The pinnacle of linguistic proficiency: effortless spontaneous expression, conceptual nuance, dialectical argumentation, and authoritative academic rhythm.'
        : 'Academic writing standard: demonstrate clear, smoothly flowing discourse with sophisticated lexical variety, cohesive transitions, and complex syntactic control.';
    }
    if (this.dom.reqsWordMetric) {
      this.dom.reqsWordMetric.textContent = isC2 ? '280 – 320 words (±5 leniency [275–325])' : '220 – 260 words (±5 leniency [215–265])';
    }
    if (this.dom.reqsWordDesc) {
      this.dom.reqsWordDesc.textContent = isC2
        ? 'Obligatory 4–5 paragraphs (1 paragraph more demanding than C1). Complex dialectical framing: thesis, counter-argument refutation, conceptual nuance, and authoritative synthesis.'
        : 'Obligatory 3–4 paragraphs. Concise, balanced synthesis structured across clear paragraphs: direct thesis formulation, analytical body arguments, and clear concluding deduction.';
    }
    if (this.dom.targetWordCountHint) {
      this.dom.targetWordCountHint.textContent = isC2 ? '(280–320 ±5 target)' : '(220–260 ±5 target)';
    }
    if (this.dom.targetParaCountHint) {
      this.dom.targetParaCountHint.textContent = isC2 ? '(4–5 target)' : '(3–4 target)';
    }
    if (this.dom.reqsLexisMetric) {
      this.dom.reqsLexisMetric.textContent = '10 / 10 Obligatory Words';
    }
    if (this.dom.reqsLexisDesc) {
      this.dom.reqsLexisDesc.textContent = isC2
        ? 'Incorporate all 10 allocated C2 words demonstrating mastery of subtle semantic shades, idiomatic academic collocations, and perfect morphological adaptation.'
        : 'Incorporate all 10 allocated C1 words (3 verbs, 3 nouns, 2 adj, 2 adv) into natural, unforced collocation. Every item is locked with zero grammatical distortion.';
    }
    if (this.dom.reqsSyntaxMetric) {
      this.dom.reqsSyntaxMetric.textContent = isC2 ? 'Minimum 6 Structures Required' : 'Minimum 4 Structures Required';
    }
    if (this.dom.reqsSyntaxDesc) {
      this.dom.reqsSyntaxDesc.textContent = isC2
        ? 'Demonstrate elevated syntactic mastery: Mandative Subjunctives, Nominative Absolute Clauses, Mixed Unreal Conditionals, Prepositional Relatives, and Inverted Concessions.'
        : 'Incorporate diverse advanced patterns: Negative Inversions, Cleft Sentences, Passive Reporting Clauses, Inverted Conditionals without "if", and Concession markers.';
    }
    if (this.dom.reqsPassMetric) {
      this.dom.reqsPassMetric.textContent = isC2 ? '≥ 85% Overall Score Required' : '≥ 75% Overall Score Required';
    }
    if (this.dom.reqsPassDesc) {
      this.dom.reqsPassDesc.textContent = isC2
        ? 'Authoritative scholarly voice with sophisticated epistemic stance (hedging), elegant parallelism, varied clause cadences, and seamless conceptual coherence.'
        : 'Strict formal academic register. Objective third-person stance, seamless transitional cohesion, zero informal contractions or colloquial shortcuts.';
    }
  }

  setStage(stageNum) {
    if (stageNum === 3) {
      const text = this.dom.essayInput ? this.dom.essayInput.value.trim() : "";
      if (!text) {
        this.setStage(2);
        return;
      }
    }

    if (this.currentStage === 3 && stageNum !== 3) {
      this.speechEngine.stopListening();
      this.speechEngine.stopSpeakingModel();
    }
    if (this.currentStage === 4 && stageNum !== 4 && this.communicationLab) {
      this.communicationLab.cleanupActiveMedia();
    }

    this.currentStage = stageNum;
    if (stageNum >= 1 && stageNum <= 3) {
      this.lastEssayStage = stageNum;
    }

    document.body.classList.toggle('stage-4-active', stageNum === 4);
    if (this.dom.phaseStepper) {
      this.dom.phaseStepper.style.display = stageNum === 4 ? 'none' : '';
    }
    if (this.dom.commLabHeaderBtn) {
      const isComm = stageNum === 4;
      this.dom.commLabHeaderBtn.classList.toggle('active', isComm);
      this.dom.commLabHeaderBtn.setAttribute('aria-pressed', isComm ? 'true' : 'false');
      this.dom.commLabHeaderBtn.title = isComm
        ? 'Return to Essay & Speaking Studio'
        : 'Open Communication Lab — Interactive Real-World Training (Alt+4)';
    }

    // Toggle Stage views
    if (this.dom.stage1Panel) {
      this.dom.stage1Panel.style.display = stageNum === 1 ? 'block' : 'none';
      this.dom.stage1Panel.classList.toggle('active-stage', stageNum === 1);
    }
    if (this.dom.stage2Panel) {
      this.dom.stage2Panel.style.display = stageNum === 2 ? 'block' : 'none';
      this.dom.stage2Panel.classList.toggle('active-stage', stageNum === 2);
    }
    if (this.dom.speakingStudio) {
      this.dom.speakingStudio.style.display = stageNum === 3 ? 'block' : 'none';
      this.dom.speakingStudio.classList.toggle('active-stage', stageNum === 3);
    }
    if (this.dom.communicationLabPanel) {
      this.dom.communicationLabPanel.style.display = stageNum === 4 ? 'block' : 'none';
      this.dom.communicationLabPanel.classList.toggle('active-stage', stageNum === 4);
    }

    // Update Stepper indicators
    if (this.dom.stepIndicator1) {
      this.dom.stepIndicator1.classList.toggle('active', stageNum === 1);
      this.dom.stepIndicator1.classList.toggle('completed', stageNum > 1 && stageNum <= 3);
    }
    if (this.dom.stepIndicator2) {
      this.dom.stepIndicator2.classList.toggle('active', stageNum === 2);
      this.dom.stepIndicator2.classList.toggle('completed', stageNum > 2 && stageNum <= 3);
    }
    if (this.dom.stepIndicator3) {
      this.dom.stepIndicator3.classList.toggle('active', stageNum === 3);
      if (stageNum === 3 && this.dom.step3LockIcon) {
        this.dom.step3LockIcon.innerHTML = "3";
      }
    }

    // Stage-specific actions
    if (stageNum === 1) {
      this.updateEducationalRequirementsCard();
    } else if (stageNum === 2) {
      if (!this.hasDrawnTopic && (!this.currentTopic || this.currentTopic.mainSubject?.id !== 'social-media-daily' || this.currentTopic.subTheme1?.id !== 'personal-growth')) {
        this.currentTopic = getDefaultStartingTopic(this.targetLevel);
        this.loadTopic(this.currentTopic);
      }
      this.handleEditorInput();
    } else if (stageNum === 3) {
      if (this.dom.chromeOriginNotice) {
        this.dom.chromeOriginNotice.style.display = window.location.protocol === 'file:' ? 'block' : 'none';
      }
      const text = this.dom.essayInput ? this.dom.essayInput.value.trim() : "";
      if (text) {
        this.speechEngine.setTargetText(text);
        this.renderTeleprompterTokens(this.speechEngine.targetTokens);
      }
    } else if (stageNum === 4 && this.communicationLab) {
      this.communicationLab.render();
    }

    window.scrollTo(0, 0);
  }

  refreshRandomVocabulary(force = false) {
    if (force || !this.activeVocabulary || this.activeVocabulary.length === 0) {
      this.activeVocabulary = getRandomVocabularySet(this.targetLevel);
    }
    this.renderVocabularyChips();
    if (this.dom.essayInput) {
      this.handleEditorInput();
    }
  }

  // ==========================================
  // ==========================================
  // TOPIC & VOCABULARY ENGINE (Tree Architecture)
  // ==========================================

  loadTopic(topic = null) {
    if (topic && typeof topic === 'object') {
      this.currentTopic = topic;
    } else if (!this.currentTopic) {
      this.currentTopic = generateRandomTreeTopic(this.targetLevel, null, Math.random, this.topicDifficulty);
    }
    const current = this.currentTopic;

    if (this.dom.topicCategory) this.dom.topicCategory.textContent = current.category;
    if (this.dom.topicType) this.dom.topicType.textContent = current.type;
    if (this.dom.topicTime) this.dom.topicTime.textContent = current.recommendedTime;
    if (this.dom.topicTitle) this.dom.topicTitle.textContent = current.title;

    // Topic Complexity Tier Badge
    if (this.dom.topicComplexityBadge) {
      const compLabel = current.complexityLabel || (current.complexity === 1 ? 'Easy' : (current.complexity === 2 ? 'Medium' : 'Hard'));
      const compClass = current.complexity === 1 ? 'tier-easy' : (current.complexity === 2 ? 'tier-medium' : 'tier-hard');
      this.dom.topicComplexityBadge.textContent = compLabel;
      this.dom.topicComplexityBadge.className = `topic-complexity-badge ${compClass}`;
      this.dom.topicComplexityBadge.title = `Topic Complexity: ${compLabel} Tier`;
    }

    // Obligatory Focus vs Tech Workplace Focus Badge
    if (this.dom.topicTreeBadge) {
      if (current.isTechTopic) {
        this.dom.topicTreeBadge.classList.add('tech-mode');
        this.dom.topicTreeBadge.title = 'Professional tech workplace focus generated from engineering curriculum';
        if (this.dom.topicTreeBadgeText) this.dom.topicTreeBadgeText.textContent = 'Tech Workplace Focus';
      } else {
        this.dom.topicTreeBadge.classList.remove('tech-mode');
        this.dom.topicTreeBadge.title = 'Obligatory academic focus generated from subject-subtheme tree';
        if (this.dom.topicTreeBadgeText) this.dom.topicTreeBadgeText.textContent = 'Obligatory Focus';
      }
    }

    // Tree nodes: Root Subject, Sub-theme 1, Sub-theme 2
    if (this.dom.topicMainSubjectText) {
      this.dom.topicMainSubjectText.textContent = current.mainSubject?.name || 'Academic Core';
      this.dom.topicMainSubjectText.title = `Domain: ${current.category || ''}`;
    }
    if (this.dom.topicSubTheme1Text) {
      this.dom.topicSubTheme1Text.textContent = current.subTheme1?.shortName || current.subTheme1?.name || 'Theme 1';
      this.dom.topicSubTheme1Text.title = current.subTheme1?.name || '';
    }
    if (this.dom.topicSubTheme2Text) {
      this.dom.topicSubTheme2Text.textContent = current.subTheme2?.shortName || current.subTheme2?.name || 'Theme 2';
      this.dom.topicSubTheme2Text.title = current.subTheme2?.name || '';
    }
    if (this.dom.topicDirective) {
      this.dom.topicDirective.textContent = current.directive || `Write an academic essay examining the implications of this subject for contemporary society.`;
    }

    if (this.dom.writingTopicPill) {
      this.dom.writingTopicPill.textContent = current.title;
      this.dom.writingTopicPill.title = current.title;
    }

    // Draw 10 random target vocabulary items (3 Verbs, 3 Nouns, 2 Adj, 2 Adv)
    this.refreshRandomVocabulary(true);

    // Reset editor analysis for new topic
    this.handleEditorInput();
  }

  setTopicDifficulty(difficulty, reroll = true) {
    this.topicDifficulty = difficulty || 'all';
    try {
      localStorage.setItem('fluentedge_topic_difficulty', this.topicDifficulty);
    } catch (e) {}

    const labels = {
      'all': 'All',
      '1': 'Easy',
      '2': 'Medium',
      '3': 'Hard'
    };
    const dotClasses = {
      'all': 'dot-all',
      '1': 'dot-easy',
      '2': 'dot-medium',
      '3': 'dot-hard'
    };

    if (this.dom.topicDifficultyValue) {
      this.dom.topicDifficultyValue.textContent = labels[this.topicDifficulty] || 'All';
    }
    if (this.dom.diffIndicatorDot) {
      this.dom.diffIndicatorDot.className = `diff-indicator-dot ${dotClasses[this.topicDifficulty] || 'dot-all'}`;
    }
    if (this.dom.topicDifficultyDropdown) {
      const options = this.dom.topicDifficultyDropdown.querySelectorAll('.difficulty-option');
      options.forEach(opt => {
        const isActive = opt.dataset.difficulty === this.topicDifficulty;
        opt.classList.toggle('active', isActive);
        opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    if (reroll) {
      if (this.currentTopic?.isTechTopic) {
        this.rerollTechTopic();
      } else {
        this.rerollTopic();
      }
    }
  }

  rerollTopic() {
    this.hasDrawnTopic = true;
    const currentSubjectId = this.currentTopic?.mainSubject?.id || null;
    const newTopic = generateRandomTreeTopic(this.targetLevel, currentSubjectId, Math.random, this.topicDifficulty);
    this.currentTopic = newTopic;
    if (this.dom.essayInput) this.dom.essayInput.value = "";
    this.loadTopic(newTopic);
  }

  rerollTechTopic() {
    this.hasDrawnTopic = true;
    const currentSubjectId = this.currentTopic?.mainSubject?.id || null;
    const newTopic = generateRandomTechTreeTopic(this.targetLevel, currentSubjectId, Math.random, this.topicDifficulty);
    this.currentTopic = newTopic;
    if (this.dom.essayInput) this.dom.essayInput.value = "";
    this.loadTopic(newTopic);
  }

  renderVocabularyChips() {
    if (!this.activeVocabulary || this.activeVocabulary.length === 0) {
      this.activeVocabulary = getRandomVocabularySet(this.targetLevel);
    }
    const text = this.dom.essayInput ? (this.dom.essayInput.value || "") : "";

    // Stage 1 Vocab Grid
    if (this.dom.vocabGrid) {
      this.dom.vocabGrid.innerHTML = this.activeVocabulary.map((v) => {
        const usage = checkTargetWordUsage(v, text);
        const headword = v.headword || v.word;
        const posClass = `pos-${(v.pos || 'noun').toLowerCase()}`;
        const definition = v.definition || '';
        return `
          <div class="vocab-chip ${usage.used ? 'used' : ''}" data-word="${headword}">
            <div class="vocab-chip-top">
              <div class="vocab-word-title">
                <span class="vocab-word-text">${headword}</span>
              </div>
              <div class="vocab-chip-actions">
                <span class="vocab-used-check">✓</span>
                <button class="vocab-audio-btn" data-speak="${headword}" title="Listen to pronunciation of ${headword}" aria-label="Listen to pronunciation of ${headword}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                </button>
                <button class="vocab-reroll-btn" data-reroll-word="${headword}" data-pos="${v.pos}" title="Reroll this ${v.pos} for another ${v.pos}" aria-label="Reroll this ${v.pos}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <polyline points="23 4 23 10 17 10"></polyline>
                    <polyline points="1 20 1 14 7 14"></polyline>
                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                  </svg>
                </button>
              </div>
            </div>
            ${definition ? `<div class="vocab-definition">${definition}</div>` : ''}
            <div class="vocab-pills-row">
              <span class="vocab-pos-pill ${posClass}">${v.pos}</span>
              <span class="vocab-cefr-pill">${v.cefr}</span>
            </div>
          </div>
        `;
      }).join('');

      // Attach individual word TTS audio listeners with instant visual feedback & caching
      this.dom.vocabGrid.querySelectorAll('.vocab-audio-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const word = btn.getAttribute('data-speak');
          btn.classList.add('loading');
          // Phase 1: Use hybrid speakVocabWord() pipeline
          // (tactile click → static asset → Worker synthesis → IDB cache)
          this.speechEngine.speakVocabWord(
            word,
            0.85,
            () => { btn.classList.remove('loading'); btn.classList.add('playing'); },
            () => { btn.classList.remove('loading', 'playing'); }
          );
        });
      });

      // Attach individual word reroll listeners (strictly preserving Part of Speech)
      this.dom.vocabGrid.querySelectorAll('.vocab-reroll-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const word = btn.getAttribute('data-reroll-word');
          this.rerollSingleWord(word);
        });
      });
    }

    // Stage 2 Compact Chips Strip
    if (this.dom.stage2VocabChips) {
      this.dom.stage2VocabChips.innerHTML = this.activeVocabulary.map((v) => {
        const usage = checkTargetWordUsage(v, text);
        const headword = v.headword || v.word;
        const posClass = `pos-${(v.pos || 'noun').toLowerCase()}`;
        const definition = v.definition || '';
        const tooltip = definition ? `${headword} (${v.pos}): ${definition}` : headword;
        return `
          <div class="stage2-mini-chip ${usage.used ? 'used' : ''}" data-word="${headword}" data-tooltip="${tooltip}">
            <span class="stage2-mini-word">${headword}</span>
            <span class="stage2-mini-pos ${posClass}">${v.pos}</span>
            <span class="stage2-mini-check" style="${usage.used ? '' : 'display: none;'}">✓</span>
            <button class="stage2-mini-audio-btn" data-speak="${headword}" title="Listen to pronunciation of ${headword}" aria-label="Listen to pronunciation of ${headword}">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
            </button>
            <button class="stage2-mini-reroll-btn" data-reroll-word="${headword}" data-pos="${v.pos}" title="Reroll this ${v.pos}" aria-label="Reroll this ${v.pos}">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polyline points="23 4 23 10 17 10"></polyline>
                <polyline points="1 20 1 14 7 14"></polyline>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
              </svg>
            </button>
          </div>
        `;
      }).join('');

      this.dom.stage2VocabChips.querySelectorAll('.stage2-mini-audio-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const word = btn.getAttribute('data-speak');
          btn.classList.add('loading');
          // Phase 1: Use hybrid speakVocabWord() pipeline
          this.speechEngine.speakVocabWord(
            word,
            0.85,
            () => { btn.classList.remove('loading'); btn.classList.add('playing'); },
            () => { btn.classList.remove('loading', 'playing'); }
          );
        });
      });

      this.dom.stage2VocabChips.querySelectorAll('.stage2-mini-reroll-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const word = btn.getAttribute('data-reroll-word');
          this.rerollSingleWord(word);
        });
      });
    }
  }

  /**
   * Reroll an individual compulsory target word while strictly preserving its Part of Speech (POS).
   * Verbs reroll to verbs, nouns to nouns, adjectives to adjectives, adverbs to adverbs.
   * Excludes already active target words to ensure zero duplicates.
   */
  rerollSingleWord(targetHeadword) {
    if (!this.activeVocabulary || this.activeVocabulary.length === 0) return;

    const normTarget = (targetHeadword || '').toLowerCase().trim();
    const index = this.activeVocabulary.findIndex(v => {
      const hw = (v.headword || v.word || '').toLowerCase().trim();
      return hw === normTarget;
    });

    if (index === -1) return;

    const currentItem = this.activeVocabulary[index];
    const pos = (currentItem.pos || 'noun').toLowerCase();
    const currentHeadwords = this.activeVocabulary.map(v => v.headword || v.word);

    const replacement = getRandomSingleVocabularyWord(pos, currentHeadwords, this.targetLevel);
    if (!replacement) return;

    // Check if user has already written the old word in their current draft
    const essayText = this.dom.essayInput ? (this.dom.essayInput.value || "") : "";
    const oldUsage = checkTargetWordUsage(currentItem, essayText);

    // Swap the item in activeVocabulary
    this.activeVocabulary[index] = replacement;

    // Re-render chips and recompute metrics immediately
    this.renderVocabularyChips();
    if (this.dom.essayInput) {
      this.handleEditorInput();
    }

    // Visual micro-animation on the newly rolled chip
    if (this.dom.vocabGrid) {
      const newChip = this.dom.vocabGrid.querySelector(`[data-word="${replacement.headword}"]`);
      if (newChip) {
        newChip.classList.add('chip-rerolled-flash');
        setTimeout(() => newChip.classList.remove('chip-rerolled-flash'), 500);
      }
    }
  }

  // ==========================================
  // WRITING STUDIO & REAL-TIME C1 RADAR
  // ==========================================

  handleEditorInput() {
    const text = this.dom.essayInput ? this.dom.essayInput.value : "";
    const metrics = analyzeQuickMetrics(text, this.activeVocabulary, this.targetLevel);

    // Live word and paragraph count
    this.dom.liveWordCount.textContent = metrics.wordCount;
    this.dom.liveParaCount.textContent = metrics.paragraphCount;

    // Word count & paragraph color indicators
    this.dom.liveWordCount.className = "metric-live-val";
    this.dom.liveParaCount.className = "metric-live-val";
    const isC2 = this.targetLevel === 'C2';

    if (metrics.wordsMet) {
      this.dom.liveWordCount.classList.add("optimal");
    } else if (metrics.wordCount > 0) {
      this.dom.liveWordCount.classList.add("warning");
    }

    if (metrics.paragraphsMet) {
      this.dom.liveParaCount.classList.add("optimal");
    } else if (metrics.paragraphCount > 0) {
      this.dom.liveParaCount.classList.add("warning");
    }

    // Length and paragraph guidance badge
    if (metrics.wordsMet && metrics.paragraphsMet) {
      this.dom.lengthGuidanceBadge.textContent = `✓ Length & Structure Met (${metrics.wordCount} words, ${metrics.paragraphCount} paras)`;
      this.dom.lengthGuidanceBadge.className = "radar-badge active";
    } else if (metrics.wordCount > 0 && !metrics.wordsMet) {
      if (metrics.wordCount < metrics.allowedMinWords) {
        this.dom.lengthGuidanceBadge.textContent = `Need ${metrics.allowedMinWords - metrics.wordCount} more words (${metrics.allowedMinWords}–${metrics.allowedMaxWords} allowed)`;
      } else {
        this.dom.lengthGuidanceBadge.textContent = `Word limit exceeded (${metrics.wordCount} / ${metrics.allowedMaxWords} words max)`;
      }
      this.dom.lengthGuidanceBadge.className = "radar-badge";
    } else if (metrics.paragraphCount > 0 && !metrics.paragraphsMet) {
      if (metrics.paragraphCount < metrics.minParagraphs) {
        this.dom.lengthGuidanceBadge.textContent = `Need ${metrics.minParagraphs - metrics.paragraphCount} more paragraph(s) (${metrics.minParagraphs}–${metrics.maxParagraphs} allowed)`;
      } else {
        this.dom.lengthGuidanceBadge.textContent = `Paragraph limit exceeded (${metrics.paragraphCount} / ${metrics.maxParagraphs} paras max)`;
      }
      this.dom.lengthGuidanceBadge.className = "radar-badge";
    } else {
      this.dom.lengthGuidanceBadge.textContent = "Awaiting input";
      this.dom.lengthGuidanceBadge.className = "radar-badge";
    }

    // Update target vocabulary chips & counter in both Stage 1 and Stage 2
    this.dom.vocabUsedCounter.textContent = `${metrics.targetWordsUsed}/${metrics.targetWordsTotal}`;
    if (this.dom.stage2VocabCountDisplay) {
      this.dom.stage2VocabCountDisplay.textContent = `${metrics.targetWordsUsed}/${metrics.targetWordsTotal}`;
    }

    metrics.vocabStatus.forEach(status => {
      // Stage 1 chips
      if (this.dom.vocabGrid) {
        const chip = this.dom.vocabGrid.querySelector(`[data-word="${status.word}"]`);
        if (chip) {
          chip.classList.toggle('used', status.used);
        }
      }
      // Stage 2 compact chips
      if (this.dom.stage2VocabChips) {
        const chip2 = this.dom.stage2VocabChips.querySelector(`[data-word="${status.word}"]`);
        if (chip2) {
          chip2.classList.toggle('used', status.used);
          const check = chip2.querySelector('.stage2-mini-check');
          if (check) check.style.display = status.used ? 'inline-flex' : 'none';
        }
      }
    });

    // Real-time grammar radar with obligatory minimum structure threshold (4 for C1, 6 for C2)
    const minRequiredStructures = metrics.minRequiredStructures;
    const detectedStructuresCount = metrics.detectedGrammar.length;
    const structuresMet = detectedStructuresCount >= minRequiredStructures;
    const levelLabel = isC2 ? 'C2' : 'C1';

    if (this.dom.radarCountDisplay) {
      if (detectedStructuresCount === 0) {
        this.dom.radarCountDisplay.textContent = `0/${minRequiredStructures} Structures Required (${levelLabel})`;
        this.dom.radarCountDisplay.className = 'radar-count-badge zero';
      } else if (!structuresMet) {
        const needed = minRequiredStructures - detectedStructuresCount;
        this.dom.radarCountDisplay.textContent = `${detectedStructuresCount}/${minRequiredStructures} Structures Required (Need ${needed} more)`;
        this.dom.radarCountDisplay.className = 'radar-count-badge in-progress';
      } else {
        if (detectedStructuresCount === minRequiredStructures) {
          this.dom.radarCountDisplay.textContent = `✓ ${detectedStructuresCount}/${minRequiredStructures} Structures Met (${levelLabel} Requirement Fulfilled)`;
        } else {
          const extra = detectedStructuresCount - minRequiredStructures;
          this.dom.radarCountDisplay.textContent = `✓ ${detectedStructuresCount}/${minRequiredStructures} Structures Met (Minimum Achieved +${extra} Extra)`;
        }
        this.dom.radarCountDisplay.className = 'radar-count-badge fulfilled';
      }
    }

    if (this.dom.radarBadgesRow) {
      const checklist = Array.isArray(metrics.syntaxChecklist) ? metrics.syntaxChecklist : [];
      const c1Items = checklist.filter(item => item.level === 'C1');
      const c2Items = checklist.filter(item => item.level === 'C2');
      const bonusC2Matched = c2Items.filter(item => item.matched);

      const renderStructBox = (item, showLevelTag = false) => `
        <div class="radar-struct-box ${item.matched ? 'matched' : 'pending'}"
             data-structure="${item.id}"
             title="${item.description}">
          <div class="radar-box-top">
            <span class="radar-struct-name">${item.name}</span>
            ${item.matched
              ? '<span class="radar-box-status" aria-label="Completed">✓</span>'
              : (showLevelTag ? `<span class="radar-struct-lvl lvl-${item.level.toLowerCase()}">${item.level}</span>` : '')}
          </div>
          <div class="radar-box-example">${item.example || item.description}</div>
        </div>
      `;

      if (isC2) {
        this.dom.radarBadgesRow.innerHTML = `
          <div class="radar-checklist-group">
            <span class="radar-group-label is-c2">C2 Mastery Targets (10)</span>
            <div class="radar-struct-grid">
              ${c2Items.map(item => renderStructBox(item, true)).join('')}
            </div>
          </div>
          <div class="radar-checklist-group">
            <span class="radar-group-label is-c1">C1 Core Structures (10)</span>
            <div class="radar-struct-grid">
              ${c1Items.map(item => renderStructBox(item, true)).join('')}
            </div>
          </div>
        `;
      } else {
        this.dom.radarBadgesRow.innerHTML = `
          <div class="radar-checklist-group">
            <span class="radar-group-label is-c1">C1 Core Structures (10 · Use any ${minRequiredStructures}+)</span>
            <div class="radar-struct-grid">
              ${c1Items.map(item => renderStructBox(item, false)).join('')}
            </div>
          </div>
          ${bonusC2Matched.length > 0 ? `
            <div class="radar-checklist-group">
              <span class="radar-group-label is-c2">Bonus C2 Structures Detected</span>
              <div class="radar-struct-grid">
                ${bonusC2Matched.map(item => renderStructBox(item, true)).join('')}
              </div>
            </div>
          ` : ''}
        `;
      }
    }

    // Evaluate Topic Adherence against Obligatory Tree (Root Subject + 2 Sub-themes)
    const topicAdherence = checkTopicAdherence(text, this.currentTopic);
    if (this.dom.topicMainSubjectNode) {
      this.dom.topicMainSubjectNode.classList.toggle('fulfilled', topicAdherence.subjectOk);
      if (topicAdherence.subjectOk) {
        this.dom.topicMainSubjectNode.title = `Root Subject Addressed (${topicAdherence.subjectFound.join(', ')})`;
      } else {
        this.dom.topicMainSubjectNode.title = `Root Subject: Need at least ${topicAdherence.subjectNeeded} mentions/concepts (found ${topicAdherence.subjectFound.length})`;
      }
    }
    if (this.dom.topicSubTheme1Node) {
      this.dom.topicSubTheme1Node.classList.toggle('fulfilled', topicAdherence.theme1Ok);
      if (topicAdherence.theme1Ok) {
        this.dom.topicSubTheme1Node.title = `Sub-theme 1 Addressed (${topicAdherence.theme1Found.join(', ')})`;
      } else {
        this.dom.topicSubTheme1Node.title = `Sub-theme 1: Need at least ${topicAdherence.theme1Needed} mention/concept (found ${topicAdherence.theme1Found.length})`;
      }
    }
    if (this.dom.topicSubTheme2Node) {
      this.dom.topicSubTheme2Node.classList.toggle('fulfilled', topicAdherence.theme2Ok);
      if (topicAdherence.theme2Ok) {
        this.dom.topicSubTheme2Node.title = `Sub-theme 2 Addressed (${topicAdherence.theme2Found.join(', ')})`;
      } else {
        this.dom.topicSubTheme2Node.title = `Sub-theme 2: Need at least ${topicAdherence.theme2Needed} mention/concept (found ${topicAdherence.theme2Found.length})`;
      }
    }

    // Update Evaluate Essay Button state based on compulsory lexis, syntax, topic adherence, words, AND paragraphs
    const allLexisFulfilled = metrics.targetWordsTotal > 0 && metrics.targetWordsUsed >= metrics.targetWordsTotal;
    const allSyntaxFulfilled = structuresMet;
    const allTopicFulfilled = topicAdherence.passes;
    const allWordsFulfilled = metrics.wordsMet;
    const allParasFulfilled = metrics.paragraphsMet;
    const allReady = allLexisFulfilled && allSyntaxFulfilled && allTopicFulfilled && allWordsFulfilled && allParasFulfilled;

    if (this.dom.evaluateEssayBtn) {
      if (allReady) {
        this.dom.evaluateEssayBtn.classList.remove('btn-locked-lexis');
        this.dom.evaluateEssayBtn.classList.add('btn-lexis-ready');
        this.dom.evaluateEssayBtn.setAttribute('aria-disabled', 'false');
        this.dom.evaluateEssayBtn.title = `All requirements fulfilled! Compulsory lexis, syntactic complexity, topic adherence, word count (${metrics.wordCount}), and paragraph structure (${metrics.paragraphCount}) satisfied. Click or press Ctrl+Enter to evaluate.`;
        this.dom.evaluateEssayBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          Evaluate Text (All Requirements Met)
          <kbd class="hotkey-badge">Ctrl+↵</kbd>
        `;
      } else {
        this.dom.evaluateEssayBtn.classList.remove('btn-lexis-ready');
        this.dom.evaluateEssayBtn.classList.add('btn-locked-lexis');
        this.dom.evaluateEssayBtn.setAttribute('aria-disabled', 'true');

        const parts = [];
        if (!allWordsFulfilled) parts.push(`${metrics.wordCount}/${metrics.allowedMinWords}-${metrics.allowedMaxWords}w`);
        if (!allParasFulfilled) parts.push(`${metrics.paragraphCount}/${metrics.minParagraphs}-${metrics.maxParagraphs}p`);
        if (!allLexisFulfilled) parts.push(`${metrics.targetWordsUsed}/${metrics.targetWordsTotal} Lexis`);
        if (!allSyntaxFulfilled) parts.push(`${detectedStructuresCount}/${minRequiredStructures} Syntax`);
        if (!allTopicFulfilled) parts.push('Topic Focus');

        const statusSummary = parts.join(' • ') || 'Requirements Incomplete';

        this.dom.evaluateEssayBtn.title = `Complete all obligatory gates (words: ${metrics.allowedMinWords}–${metrics.allowedMaxWords}, paragraphs: ${metrics.minParagraphs}–${metrics.maxParagraphs}, compulsory lexis, syntax radar, topic focus) to unlock evaluation.`;
        this.dom.evaluateEssayBtn.innerHTML = `
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          Evaluate Text (${statusSummary})
          <kbd class="hotkey-badge">Ctrl+↵</kbd>
        `;
      }
    }
  }

  highlightMissingVocabChips(missingNames) {
    if (!missingNames || missingNames.length === 0 || !this.dom.vocabGrid) return;

    missingNames.forEach(name => {
      const chip = this.dom.vocabGrid.querySelector(`[data-word="${name}"]`);
      if (chip) {
        chip.classList.remove('chip-missing-pulse');
        void chip.offsetWidth; // Force reflow to re-trigger CSS animation
        chip.classList.add('chip-missing-pulse');
        setTimeout(() => {
          chip.classList.remove('chip-missing-pulse');
        }, 1200);
      }
    });

    const vocabSection = document.querySelector('.vocabulary-section');
    if (vocabSection && window.innerWidth <= 1024) {
      vocabSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  hasEssayContent() {
    return Boolean(this.dom.essayInput && this.dom.essayInput.value.trim().length > 0);
  }

  clearEssay() {
    if (this.hasEssayContent()) {
      if (!confirm("Are you sure you want to clear your essay draft? This action cannot be undone.")) {
        return;
      }
    }
    this.dom.essayInput.value = "";
    this.handleEditorInput();
  }

  // ==========================================
  // FLUENTEDGE C1/C2 WRITING ASSESSMENT & GATEKEEPER
  // ==========================================

  showRequirementAlert({
    isTextEmpty,
    isWordsInvalid,
    isParasInvalid,
    wordCount,
    paragraphCount,
    targetMin = 220,
    targetMax = 260,
    allowedMinWords = 215,
    allowedMaxWords = 265,
    minParagraphs = 3,
    maxParagraphs = 4,
    wordsMet = false,
    paragraphsMet = false,
    targetWordsUsed,
    targetWordsTotal,
    missingLexis,
    detectedStructures = [],
    detectedStructuresCount = 0,
    minRequiredStructures = 4,
    isMissingStructures = false,
    topicAdherence = null
  }) {
    if (!this.dom.reqAlertBackdrop || !this.dom.reqAlertBody) return;

    this.pendingMissingLexis = missingLexis ? missingLexis.map(m => m.word) : [];

    let itemsHtml = '';

    // 1. Obligatory Word Count Requirement Item (with ±5 leniency)
    if (isTextEmpty) {
      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Essay Draft Required</span>
              <span style="font-size: 11px; color: #f87171; font-weight: 700;">0 Words Written</span>
            </div>
            <div class="req-item-subtitle">
              Your essay editor is currently empty. Please write your response to the topic prompt before submitting for evaluation.
            </div>
          </div>
        </div>
      `;
    } else if (wordCount < allowedMinWords) {
      const wordsNeeded = allowedMinWords - wordCount;
      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Obligatory Word Count (Under Minimum)</span>
              <span style="font-size: 11px; color: #f87171; font-weight: 700;">${wordCount} / ${allowedMinWords} Words Minimum</span>
            </div>
            <div class="req-item-subtitle">
              Your draft contains ${wordCount} words. The obligatory ${this.targetLevel} standard is ${targetMin}–${targetMax} words with ±5 words leniency (${allowedMinWords}–${allowedMaxWords} words allowed). You need ${wordsNeeded} more word${wordsNeeded === 1 ? '' : 's'}.
            </div>
          </div>
        </div>
      `;
    } else if (wordCount > allowedMaxWords) {
      const wordsExcess = wordCount - allowedMaxWords;
      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Obligatory Word Count (Exceeds Maximum)</span>
              <span style="font-size: 11px; color: #f87171; font-weight: 700;">${wordCount} / ${allowedMaxWords} Words Maximum</span>
            </div>
            <div class="req-item-subtitle">
              Your draft contains ${wordCount} words, exceeding the obligatory ${this.targetLevel} ceiling of ${allowedMaxWords} words (${targetMin}–${targetMax} words with ±5 leniency). Please condense your essay by ${wordsExcess} word${wordsExcess === 1 ? '' : 's'}.
            </div>
          </div>
        </div>
      `;
    } else {
      itemsHtml += `
        <div class="req-item item-met">
          <div class="req-item-icon">✓</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Obligatory Word Count Satisfied</span>
              <span style="font-size: 11px; color: #34d399; font-weight: 700;">${wordCount} Words (${allowedMinWords}–${allowedMaxWords} Range)</span>
            </div>
            <div class="req-item-subtitle">
              Draft satisfies the obligatory ${this.targetLevel} length requirement (${targetMin}–${targetMax} target with ±5 leniency).
            </div>
          </div>
        </div>
      `;
    }

    // 2. Obligatory Paragraph Architecture Requirement Item
    if (paragraphCount < minParagraphs) {
      const parasNeeded = minParagraphs - paragraphCount;
      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Paragraph Architecture (Under Minimum)</span>
              <span style="font-size: 11px; color: #f87171; font-weight: 700;">${paragraphCount} / ${minParagraphs} Paragraphs Minimum</span>
            </div>
            <div class="req-item-subtitle">
              Your essay has ${paragraphCount} paragraph(s). ${this.targetLevel === 'C2' ? 'C2 Proficiency requires strictly 4 to 5 paragraphs (1 paragraph more demanding than C1: Introduction, 2 Opposing/Analytical Arguments, and Synthesis).' : 'C1 Advanced requires strictly 3 to 4 paragraphs (Introduction, Body Paragraphs, and Conclusion).'} You need at least ${parasNeeded} more paragraph${parasNeeded === 1 ? '' : 's'}. Separate paragraphs with a blank line.
            </div>
          </div>
        </div>
      `;
    } else if (paragraphCount > maxParagraphs) {
      const parasExcess = paragraphCount - maxParagraphs;
      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Paragraph Architecture (Exceeds Maximum)</span>
              <span style="font-size: 11px; color: #f87171; font-weight: 700;">${paragraphCount} / ${maxParagraphs} Paragraphs Maximum</span>
            </div>
            <div class="req-item-subtitle">
              Your essay has ${paragraphCount} paragraphs, exceeding the obligatory maximum of ${maxParagraphs} paragraphs for ${this.targetLevel}. Avoid excessive structural fragmentation; consolidate your discourse into ${minParagraphs}–${maxParagraphs} cohesive paragraphs.
            </div>
          </div>
        </div>
      `;
    } else {
      itemsHtml += `
        <div class="req-item item-met">
          <div class="req-item-icon">✓</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Paragraph Architecture Satisfied</span>
              <span style="font-size: 11px; color: #34d399; font-weight: 700;">${paragraphCount} Paragraphs (${minParagraphs}–${maxParagraphs} Required)</span>
            </div>
            <div class="req-item-subtitle">
              Draft satisfies the obligatory ${this.targetLevel} paragraph architecture (${minParagraphs}–${maxParagraphs} paragraphs).
            </div>
          </div>
        </div>
      `;
    }

    // 2. Compulsory Target Lexis Requirement Item
    if (missingLexis && missingLexis.length > 0) {
      const missingChipsHtml = missingLexis.map(item => {
        const tooltip = item.definition ? `${item.word}: ${item.definition}` : `Missing compulsory word: ${item.word}`;
        return `
        <span class="req-missing-chip" title="${tooltip}">
          ${item.pos ? `<span class="pos-tag pos-${(item.pos || '').toLowerCase()}">${item.pos}</span>` : ''}
          ${item.word}
        </span>
      `;
      }).join('');

      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Compulsory Target Lexis</span>
              <span style="font-size: 11px; color: #fbbf24; font-weight: 700;">${targetWordsUsed} / ${targetWordsTotal} Used (${missingLexis.length} Missing)</span>
            </div>
            <div class="req-item-subtitle">
              You must incorporate all ${targetWordsTotal} compulsory target words (verbs, nouns, adjectives, adverbs) before evaluation can proceed.
            </div>
            <div class="req-missing-chips-box">
              <div class="req-chips-label">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                Missing Words to Incorporate:
              </div>
              <div class="req-chips-flex">
                ${missingChipsHtml}
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      itemsHtml += `
        <div class="req-item item-met">
          <div class="req-item-icon">✓</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Compulsory Target Lexis Satisfied</span>
              <span style="font-size: 11px; color: #34d399; font-weight: 700;">${targetWordsTotal} / ${targetWordsTotal} Used</span>
            </div>
            <div class="req-item-subtitle">
              All ${targetWordsTotal} compulsory target words have been successfully incorporated into your draft.
            </div>
          </div>
        </div>
      `;
    }

    // 3. Syntactic Complexity Requirement Item (Obligatory minimum structures: 4 for C1, 6 for C2)
    if (isMissingStructures) {
      const structuresNeeded = minRequiredStructures - detectedStructuresCount;
      const detectedChipsHtml = (detectedStructures && detectedStructures.length > 0)
        ? detectedStructures.map(g => `<span class="req-structure-chip detected">✓ ${g.name}</span>`).join('')
        : '<span style="font-size: 12px; color: #94a3b8; font-style: italic;">No advanced structures detected yet.</span>';

      const suggestedPatterns = [
        { name: "Inverted Conditional", example: 'Were governments to act... / Had society recognized...' },
        { name: "Negative Inversion", example: 'Seldom has... / Under no circumstances should...' },
        { name: "Cleft / Focus Structure", example: 'What remains of paramount concern is...' },
        { name: "Passive Reporting Clause", example: 'It is widely contended that...' },
        { name: "Advanced Concession Marker", example: 'Notwithstanding the..., / Albeit arduous,...' },
        { name: "Mandative Subjunctive", example: 'It is imperative that authorities remain...' },
        { name: "Correlative Comparative", example: 'The more interconnected platforms become, the greater...' }
      ];

      const detectedNames = new Set((detectedStructures || []).map(g => g.name));
      const unfulfilledSuggestions = suggestedPatterns.filter(p => !detectedNames.has(p.name)).slice(0, 3);

      const suggestionsHtml = unfulfilledSuggestions.map(p => `
        <div style="font-size: 11.5px; color: #cbd5e1; margin-bottom: 4px;">
          <strong style="color: #93c5fd;">• ${p.name}:</strong> <span style="color: #94a3b8; font-style: italic;">e.g. "${p.example}"</span>
        </div>
      `).join('');

      itemsHtml += `
        <div class="req-item item-missing">
          <div class="req-item-icon">✕</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Syntactic Complexity (${this.targetLevel} Requirement)</span>
              <span style="font-size: 11px; color: #fbbf24; font-weight: 700;">${detectedStructuresCount} / ${minRequiredStructures} Met (${structuresNeeded} More Needed)</span>
            </div>
            <div class="req-item-subtitle">
              ${this.targetLevel === 'C2' ? 'C2 Proficiency' : 'C1 Advanced'} standards demand at least ${minRequiredStructures} distinct complex syntactic structures to demonstrate grammatical control (currently ${detectedStructuresCount} detected).
            </div>
            <div class="req-missing-chips-box">
              <div class="req-chips-label">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Structures Detected So Far:
              </div>
              <div class="req-chips-flex" style="margin-bottom: 10px;">
                ${detectedChipsHtml}
              </div>
              <div class="req-chips-label" style="color: #93c5fd; margin-top: 8px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                Recommended Structures to Incorporate:
              </div>
              <div>
                ${suggestionsHtml}
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      itemsHtml += `
        <div class="req-item item-met">
          <div class="req-item-icon">✓</div>
          <div class="req-item-content">
            <div class="req-item-title">
              <span>Syntactic Complexity Satisfied</span>
              <span style="font-size: 11px; color: #34d399; font-weight: 700;">${detectedStructuresCount} / ${minRequiredStructures} Structures Met</span>
            </div>
            <div class="req-item-subtitle">
              Minimum ${this.targetLevel} syntactic complexity requirement achieved (${detectedStructuresCount} advanced pattern${detectedStructuresCount === 1 ? '' : 's'} detected).
            </div>
          </div>
        </div>
      `;
    }

    // 4. Obligatory Topic Focus Requirement Item
    if (topicAdherence) {
      if (!topicAdherence.passes) {
        const sStatus = topicAdherence.subjectOk
          ? `<span style="color: #34d399; font-weight: 600;">✓ Met (${topicAdherence.subjectFound.length} terms)</span>`
          : `<span style="color: #fbbf24; font-weight: 600;">✕ Incomplete (${topicAdherence.subjectFound.length}/${topicAdherence.subjectNeeded} needed)</span>`;

        const t1Status = topicAdherence.theme1Ok
          ? `<span style="color: #34d399; font-weight: 600;">✓ Met (${topicAdherence.theme1Found.length} terms)</span>`
          : `<span style="color: #fbbf24; font-weight: 600;">✕ Incomplete (${topicAdherence.theme1Found.length}/${topicAdherence.theme1Needed} needed)</span>`;

        const t2Status = topicAdherence.theme2Ok
          ? `<span style="color: #34d399; font-weight: 600;">✓ Met (${topicAdherence.theme2Found.length} terms)</span>`
          : `<span style="color: #fbbf24; font-weight: 600;">✕ Incomplete (${topicAdherence.theme2Found.length}/${topicAdherence.theme2Needed} needed)</span>`;

        itemsHtml += `
          <div class="req-item item-missing">
            <div class="req-item-icon">✕</div>
            <div class="req-item-content">
              <div class="req-item-title">
                <span>Obligatory Topic Focus</span>
                <span style="font-size: 11px; color: #fbbf24; font-weight: 700;">Content Adherence Required</span>
              </div>
              <div class="req-item-subtitle">
                ${topicAdherence.feedback}
              </div>
              <div class="req-missing-chips-box">
                <div class="req-chips-label">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  Required Focus Tree Status:
                </div>
                <div style="font-size: 11.5px; color: #cbd5e1; display: flex; flex-direction: column; gap: 4px; margin-top: 4px;">
                  <div><strong style="color: #fbbf24;">• Root Subject:</strong> ${topicAdherence.subjectName} — ${sStatus}</div>
                  <div><strong style="color: #93c5fd;">• Sub-theme 1:</strong> ${topicAdherence.theme1Name} — ${t1Status}</div>
                  <div><strong style="color: #c084fc;">• Sub-theme 2:</strong> ${topicAdherence.theme2Name} — ${t2Status}</div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        itemsHtml += `
          <div class="req-item item-met">
            <div class="req-item-icon">✓</div>
            <div class="req-item-content">
              <div class="req-item-title">
                <span>Obligatory Topic Focus Satisfied</span>
                <span style="font-size: 11px; color: #34d399; font-weight: 700;">Topic Addressed</span>
              </div>
              <div class="req-item-subtitle">
                Draft engages directly with root subject <em>${topicAdherence.subjectName}</em> across required sub-themes (<em>${topicAdherence.theme1Name}</em> &amp; <em>${topicAdherence.theme2Name}</em>).
              </div>
            </div>
          </div>
        `;
      }
    }

    this.dom.reqAlertBody.innerHTML = itemsHtml;

    // Show modal front and center
    this.dom.reqAlertBackdrop.style.display = 'flex';
    void this.dom.reqAlertBackdrop.offsetWidth; // Force reflow
    this.dom.reqAlertBackdrop.classList.add('open');
    if (this.dom.reqAlertActionBtn) {
      this.dom.reqAlertActionBtn.focus();
    }
  }

  closeRequirementAlert() {
    if (!this.dom.reqAlertBackdrop) return;
    this.dom.reqAlertBackdrop.classList.remove('open');
    setTimeout(() => {
      this.dom.reqAlertBackdrop.style.display = 'none';
      if (this.dom.essayInput) {
        this.dom.essayInput.focus();
      }
      if (this.pendingMissingLexis && this.pendingMissingLexis.length > 0) {
        this.highlightMissingVocabChips(this.pendingMissingLexis);
        this.pendingMissingLexis = null;
      }
    }, 250);
  }

  triggerEvaluation() {
    const text = this.dom.essayInput.value.trim();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const metrics = analyzeQuickMetrics(text, this.activeVocabulary, this.targetLevel);
    const missingVocab = metrics.vocabStatus.filter(v => !v.used);
    const missingLexis = missingVocab.map(v => ({
      word: v.headword || v.word,
      pos: v.pos || '',
      definition: v.definition || ''
    }));

    const isTextEmpty = !text || words.length === 0;
    const isWordsInvalid = !isTextEmpty && !metrics.wordsMet;
    const isParasInvalid = !isTextEmpty && !metrics.paragraphsMet;
    const isMissingLexis = missingLexis.length > 0;
    const detectedStructuresCount = metrics.detectedGrammar.length;
    const minRequiredStructures = metrics.minRequiredStructures;
    const isMissingStructures = detectedStructuresCount < minRequiredStructures;

    const adherence = checkTopicAdherence(text, this.currentTopic);
    const isTopicMissing = !isTextEmpty && !adherence.passes;

    // Front-and-Center Alert when requirements are not met yet
    if (isTextEmpty || isWordsInvalid || isParasInvalid || isMissingLexis || isMissingStructures || isTopicMissing) {
      this.showRequirementAlert({
        isTextEmpty,
        isWordsInvalid,
        isParasInvalid,
        wordCount: words.length,
        paragraphCount: metrics.paragraphCount,
        targetMin: metrics.targetMin,
        targetMax: metrics.targetMax,
        allowedMinWords: metrics.allowedMinWords,
        allowedMaxWords: metrics.allowedMaxWords,
        minParagraphs: metrics.minParagraphs,
        maxParagraphs: metrics.maxParagraphs,
        wordsMet: metrics.wordsMet,
        paragraphsMet: metrics.paragraphsMet,
        targetWordsUsed: metrics.targetWordsUsed,
        targetWordsTotal: metrics.targetWordsTotal,
        missingLexis,
        detectedStructures: metrics.detectedGrammar,
        detectedStructuresCount,
        minRequiredStructures,
        isMissingStructures,
        topicAdherence: adherence
      });
      return;
    }

    // Confirmation before moving forward to evaluation and assessment modal
    if (!confirm(`Are you ready to submit your essay for evaluation? All ${metrics.targetWordsTotal} compulsory target words, ${detectedStructuresCount} complex syntactic structures, the obligatory topic focus, word count (${words.length} words in ${metrics.allowedMinWords}–${metrics.allowedMaxWords}), and paragraph structure (${metrics.paragraphCount} in ${metrics.minParagraphs}–${metrics.maxParagraphs}) have been fulfilled. Your draft will be assessed against the CEFR scales.`)) {
      return;
    }

    const evalResult = evaluateEssay(text, this.currentTopic, this.targetLevel, this.activeVocabulary);
    this.lastEvaluationResult = evalResult;
    this.meetsC1Threshold = evalResult.meetsThreshold;

    const isC2 = this.targetLevel === 'C2';

    // Render results into modal
    this.dom.evalScoreTotal.textContent = evalResult.rawTotal;
    this.dom.evalPercentage.textContent = `${evalResult.percentage}%`;
    this.dom.evalVerdictTitle.textContent = evalResult.cefr.band;
    this.dom.evalVerdictTitle.className = `cefr-verdict-title ${evalResult.meetsThreshold ? 'pass' : 'revise'}`;
    this.dom.evalVerdictDesc.textContent = evalResult.cefr.summary;

    // Scales breakdown
    const renderScale = (scoreEl, feedbackEl, scale) => {
      scoreEl.textContent = `${scale.score} / ${scale.max}`;
      feedbackEl.innerHTML = scale.feedback.map(fb => `<li>${fb}</li>`).join('');
    };

    renderScale(this.dom.scaleContentScore, this.dom.scaleContentFeedback, evalResult.scales.content);
    renderScale(this.dom.scaleCommScore, this.dom.scaleCommFeedback, evalResult.scales.communicative);
    renderScale(this.dom.scaleOrgScore, this.dom.scaleOrgFeedback, evalResult.scales.organisation);
    renderScale(this.dom.scaleLangScore, this.dom.scaleLangFeedback, evalResult.scales.language);

    // Gatekeeper Banner
    if (evalResult.meetsThreshold) {
      this.dom.gatekeeperBanner.className = "gatekeeper-banner unlocked";
      this.dom.gatekeeperHeading.textContent = isC2
        ? "✓ C2 Proficiency Confirmed (Mastery)"
        : "✓ C1 Standard Confirmed";
      this.dom.gatekeeperSubtext.textContent = isC2
        ? "Your text demonstrates the 280+ word discursive architecture, lexical sophistication, and complex syntax required for C2 Proficiency. Proceed to read your text aloud for pronunciation evaluation."
        : "Your text demonstrates the syntactic complexity and vocabulary breadth required for C1–C2 mastery. Proceed to read your text aloud for pronunciation evaluation.";
      this.dom.gatekeeperActionBtn.className = "btn btn-emerald";
      this.dom.gatekeeperActionBtn.textContent = "Proceed to Phase 3: Speaking →";
      
      // Update step indicator
      this.dom.stepIndicator2.classList.add('completed');
      this.dom.stepIndicator3.classList.add('active');
      this.dom.step3LockIcon.innerHTML = "3";
    } else {
      this.dom.gatekeeperBanner.className = "gatekeeper-banner locked";
      this.dom.gatekeeperHeading.textContent = `${this.targetLevel} Threshold Not Reached (Revision Recommended)`;
      this.dom.gatekeeperSubtext.textContent = isC2
        ? `Your draft scored ${evalResult.percentage}%. C2 Proficiency requires a score ≥ 85%, at least 6 target vocabulary words, and multiple advanced syntactic structures. We recommend revising your text using the feedback notes above, or you may choose to practice speaking in Practice Mode.`
        : `Your draft scored below C1 requirements (${evalResult.percentage}%). We recommend revising your text using the feedback notes above, or you may choose to practice speaking in Practice Mode.`;
      this.dom.gatekeeperActionBtn.className = "btn btn-secondary";
      this.dom.gatekeeperActionBtn.textContent = "Practice Speaking Anyway (Override)";
    }

    // Open Modal
    this.dom.evalModalBackdrop.classList.add('open');

  }

  closeEvaluationModal() {
    this.dom.evalModalBackdrop.classList.remove('open');
  }

  handleGatekeeperAction() {
    this.closeEvaluationModal();
    this.proceedToSpeakingPhase();
  }

  // ==========================================
  // PHASE 3: SPEAKING & PRONUNCIATION STUDIO
  // ==========================================

  proceedToSpeakingPhase() {
    const text = this.dom.essayInput.value.trim();
    if (!text) return;

    // Strict Guard: Compulsory Target Lexis must be completely fulfilled
    const metrics = analyzeQuickMetrics(text, this.activeVocabulary, this.targetLevel);
    if (metrics.targetWordsTotal > 0 && metrics.targetWordsUsed < metrics.targetWordsTotal) {
      return;
    }

    this.setStage(3);

    // Reset Speaking metrics
    this.dom.liveSpeakingWpm.textContent = '0';
    this.dom.liveSpeakingAcc.textContent = '0%';
    this.dom.liveSpeakingTime.textContent = '00:00';
    this.dom.speakingReportPanel.style.display = 'none';
  }

  renderTeleprompterTokens(tokens) {
    this.dom.teleprompterText.innerHTML = tokens.map(token => `
      <span class="teleprompter-word ${token.status}" data-index="${token.index}">
        ${token.text}
      </span>
    `).join(' ');

    // Cache spans to avoid expensive querySelectorAll tree traversals during fast live speech
    this._teleprompterSpans = Array.from(this.dom.teleprompterText.querySelectorAll('.teleprompter-word'));

    // Add click to speak word
    this._teleprompterSpans.forEach(el => {
      el.addEventListener('click', () => {
        const wordText = el.textContent.trim();
        this.speechEngine.speakText(wordText, 0.85);
      });
    });
  }

  updateTeleprompterDisplay(tokens) {
    if (!this._teleprompterSpans || this._teleprompterSpans.length !== tokens.length) {
      this._teleprompterSpans = Array.from(this.dom.teleprompterText.querySelectorAll('.teleprompter-word'));
    }
    const spans = this._teleprompterSpans;
    const len = Math.min(tokens.length, spans.length);
    const activeIdx = this.speechEngine ? this.speechEngine.currentWordIndex : -1;

    for (let i = 0; i < len; i++) {
      const isFocus = (i === activeIdx && tokens[i].status === 'pending');
      const targetClass = isFocus 
        ? 'teleprompter-word pending active-focus' 
        : `teleprompter-word ${tokens[i].status}`;

      if (spans[i].className !== targetClass) {
        spans[i].className = targetClass;
      }
    }
  }

  returnToWriting() {
    this.speechEngine.stopListening();
    this.speechEngine.stopSpeakingModel();
    this.setStage(2);
  }

  retrySpeakingSession() {
    const text = this.dom.essayInput ? this.dom.essayInput.value.trim() : "";
    if (!text) return;
    this.speechEngine.stopListening();
    this.speechEngine.stopSpeakingModel();
    this.speechEngine.setTargetText(text);
    this.renderTeleprompterTokens(this.speechEngine.targetTokens);
    this.dom.speakingReportPanel.style.display = 'none';
    this.dom.liveSpeakingWpm.textContent = '0';
    this.dom.liveSpeakingAcc.textContent = '0%';
    this.dom.liveSpeakingTime.textContent = '00:00';
    this.startSpeakingSession();
  }

  async startSpeakingSession() {
    const text = this.dom.essayInput ? this.dom.essayInput.value.trim() : "";
    if (!text) return;

    // If all tokens were already completed, reset before starting again
    if (this.speechEngine.targetTokens.length > 0 && 
        this.speechEngine.currentWordIndex >= this.speechEngine.targetTokens.length) {
      this.speechEngine.setTargetText(text);
      this.renderTeleprompterTokens(this.speechEngine.targetTokens);
      this.dom.speakingReportPanel.style.display = 'none';
      this.dom.liveSpeakingWpm.textContent = '0';
      this.dom.liveSpeakingAcc.textContent = '0%';
      this.dom.liveSpeakingTime.textContent = '00:00';
    }

    await this.speechEngine.startListening(this.dom.visualizerCanvas);
  }

  async stopSpeakingSession() {
    if (this._isEvaluatingSpeech) return;
    this._isEvaluatingSpeech = true;

    // Show sleek analysis state on stop speaking button
    if (this.dom.stopSpeakingBtn) {
      this.dom.stopSpeakingBtn.style.display = 'inline-flex';
      this.dom.stopSpeakingBtn.disabled = true;
      this.dom.stopSpeakingBtn.innerHTML = `
        <svg class="spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle><path d="M12 2a10 10 0 0 1 10 10"></path></svg>
        <span>Whisper AI Evaluating...</span>
      `;
    }
    if (this.dom.startSpeakingBtn) this.dom.startSpeakingBtn.style.display = 'none';
    if (this.dom.retrySpeakingBtn) this.dom.retrySpeakingBtn.style.display = 'none';

    try {
      await this.speechEngine.stopListening();
      const report = await this.speechEngine.generateFinalAssessment();
      if (report && report.tokens) {
        this.updateTeleprompterDisplay(report.tokens);
      }
      this.renderSpeakingReport(report);
    } catch (e) {
      console.warn("Evaluation report fallback:", e);
      const report = this.speechEngine.getFinalSpeakingAssessment();
      this.renderSpeakingReport(report);
    } finally {
      this._isEvaluatingSpeech = false;
      if (this.dom.stopSpeakingBtn) {
        this.dom.stopSpeakingBtn.disabled = false;
        this.dom.stopSpeakingBtn.style.display = 'none';
        this.dom.stopSpeakingBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="6" y="6" width="12" height="12"></rect>
          </svg>
          Finish &amp; Evaluate Speech
        `;
      }
      if (this.dom.startSpeakingBtn) this.dom.startSpeakingBtn.style.display = 'inline-flex';
      if (this.dom.retrySpeakingBtn) this.dom.retrySpeakingBtn.style.display = 'inline-flex';
    }
  }

  renderSpeakingReport(report) {
    this.dom.speakingReportPanel.style.display = 'block';
    setTimeout(() => {
      this.dom.speakingReportPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
    const isWhisper = !!report.isWhisperGroundTruth;

    // Detailed Diagnostic Data
    const deviated = report.deviatedWords || [];
    const omitted = report.omittedWords || [];
    const mastered = report.matchedPolysyllabic || [];
    const wpm = report.wpm || 0;
    const accuracy = report.pronunciationAccuracy || 0;
    const coverage = report.readRatio || 0;

    // Cadence Evaluation Diagnosis
    let cadenceVerdict = 'Within Optimal Range';
    let cadenceAdvice = '';

    if (wpm < 110) {
      cadenceVerdict = 'Hesitant / Staccato Cadence';
      cadenceAdvice = `Your pace of <strong>${wpm} WPM</strong> is below the C1/C2 target of 130–160 WPM. You are likely pausing between individual words rather than speaking in connected thought-groups. Group 4–6 words per breath unit and link word endings into vowels.`;
    } else if (wpm >= 110 && wpm < 130) {
      cadenceVerdict = 'Deliberate / Controlled Cadence';
      cadenceAdvice = `Your pace of <strong>${wpm} WPM</strong> is steady and intelligible, but slightly measured. To reach full native fluency (135–155 WPM), increase your momentum through introductory phrases and unstressed grammatical words.`;
    } else if (wpm >= 130 && wpm <= 165) {
      cadenceVerdict = 'Optimal C1/C2 Native Cadence';
      cadenceAdvice = `Outstanding speech rate at <strong>${wpm} WPM</strong>! Your tempo matches native academic discourse. Maintain natural micro-pauses at punctuation (0.4s at commas, 0.6s at periods) to let complex arguments breathe.`;
    } else {
      cadenceVerdict = 'Rushed / Accelerated Tempo';
      cadenceAdvice = `Your speaking rate of <strong>${wpm} WPM</strong> exceeds the 165 WPM threshold. Speaking too quickly leads to dropped consonant clusters and flattened sentence melody. Consciously slow down to give rhetorical weight to key terms.`;
    }

    // Pronunciation Diagnosis
    let pronAdvice = '';
    if (accuracy >= 88) {
      pronAdvice = `Superb articulatory precision (<strong>${accuracy}%</strong>). Polysyllabic academic vocabulary was delivered with crisp phoneme clarity and correct lexical stress patterns.`;
    } else if (accuracy >= 76) {
      pronAdvice = `Strong intelligibility (<strong>${accuracy}%</strong>). Minor accent inflection or consonant softening detected on multi-syllable terms, but your discourse remains fully intelligible to native examiners.`;
    } else if (accuracy >= 62) {
      pronAdvice = `Moderate phonological control (<strong>${accuracy}%</strong>). Noticeable accent interference, dropped consonants, or vowel reduction errors on complex lexis. Targeted articulation practice on the flagged words below is recommended.`;
    } else {
      pronAdvice = `Substantial articulatory revision required (<strong>${accuracy}%</strong>). Multiple words were mispronounced or skipped. Listen to each word's audio using the model player before re-recording.`;
    }

    // Discourse Management Diagnosis
    let discourseAdvice = '';
    if (coverage >= 95) {
      discourseAdvice = `Complete textual delivery (<strong>${coverage}%</strong> coverage). You maintained consistent vocal projection and breath control from the opening clause to the conclusion.`;
    } else if (coverage >= 80) {
      discourseAdvice = `Good coverage (<strong>${coverage}%</strong>), though some phrases were skipped or clipped near line transitions. Strive for complete endurance through the entire passage.`;
    } else {
      discourseAdvice = `Incomplete presentation (<strong>${coverage}%</strong> coverage). You stopped reading before reaching the final paragraph. Complete all sentences to achieve a valid C1/C2 speaking evaluation.`;
    }

    this.dom.speakingReportPanel.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">
        <div>
          <h3 style="margin: 0 0 4px 0;">C1–C2 Speaking Practice Assessment Report</h3>
          ${isWhisper ? `
            <div class="whisper-ground-truth-tag" title="Decoded on-device using Whisper ONNX with millisecond word timestamps">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              <span>Whisper AI Ground Truth (Exact Word Timestamps)</span>
            </div>
          ` : `
            <div style="font-size: 11.5px; color: var(--text-muted);">Real-Time Speech Stream Evaluation</div>
          `}
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <span class="cefr-pill ${report.meetsC1Speaking ? 'badge-c1' : 'badge-b2'}">${report.speakingBand}</span>
          <span class="cefr-pill badge-c1">${report.overallPercentage || accuracy}% Overall</span>
        </div>
      </div>

      <!-- Core Performance Metrics Overview -->
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px;">
        <div class="scale-card" style="text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.5px;">Pronunciation Precision</div>
          <div style="font-size: 32px; font-weight: 800; color: var(--gold-light); font-family: var(--font-serif);">${accuracy}%</div>
          <div style="font-size: 12px; color: var(--emerald);">${report.matchedCount} / ${report.totalWords} words recognized</div>
        </div>

        <div class="scale-card" style="text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.5px;">Speech Cadence & Tempo</div>
          <div style="font-size: 32px; font-weight: 800; color: var(--blue-accent); font-family: var(--font-serif);">${wpm} <span style="font-size: 14px;">WPM</span></div>
          <div style="font-size: 12px; color: var(--text-secondary);">${isWhisper ? `Phonation: ${report.activeSpeechDuration || report.elapsedSeconds}s (pure speech)` : 'C1/C2 Target: 130–160 WPM'}</div>
        </div>

        <div class="scale-card" style="text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.5px;">Discourse Coverage</div>
          <div style="font-size: 32px; font-weight: 800; color: var(--text-primary); font-family: var(--font-mono);">${coverage}%</div>
          <div style="font-size: 12px; color: var(--text-secondary);">${this.formatSeconds(report.elapsedSeconds)} total time</div>
        </div>
      </div>

      <!-- Qualitative Assessment Scales -->
      <div class="scales-grid" style="grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px;">
        <div class="scale-card">
          <div class="scale-card-header">
            <span class="scale-name">Phonemic Precision</span>
            <span class="scale-score-pill">${report.scores.pronunciation.score} / 5</span>
          </div>
          <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0 0 8px 0;">${pronAdvice}</p>
          <ul class="scale-feedback-list">
            ${report.scores.pronunciation.feedback.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>

        <div class="scale-card">
          <div class="scale-card-header">
            <span class="scale-name">Cadence & Rhythm</span>
            <span class="scale-score-pill">${report.scores.fluency.score} / 5</span>
          </div>
          <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0 0 8px 0;">${cadenceAdvice}</p>
          <ul class="scale-feedback-list">
            ${report.scores.fluency.feedback.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>

        <div class="scale-card">
          <div class="scale-card-header">
            <span class="scale-name">Discourse Stamina</span>
            <span class="scale-score-pill">${report.scores.discourse.score} / 5</span>
          </div>
          <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 0 0 8px 0;">${discourseAdvice}</p>
          <ul class="scale-feedback-list">
            ${report.scores.discourse.feedback.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Specific Word-Level Pronunciation Diagnostics -->
      <div class="speaking-diagnostic-section">
        ${deviated.length > 0 ? `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 10px;">
            <div class="diagnostic-title" style="margin-bottom: 0;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              <span>Words Needing Pronunciation Refinement (${deviated.length} detected)</span>
            </div>
            <button type="button" class="btn btn-emerald btn-sm start-word-drill-btn" id="startFullWordDrillBtn" title="Launch interactive repeat-after-me drill for all flagged words">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
              <span>Start Word Practice Drill (${deviated.length} words)</span>
            </button>
          </div>
          <div class="diagnostic-desc">
            These words exhibited minor phoneme deviations, slurred endings, or vowel reduction irregularities. Click the microphone icon to practice with real-time feedback, or the speaker icon for model pronunciation:
          </div>
          <div class="word-diagnostic-grid">
            ${deviated.map(w => {
              const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
              const isMastered = this.masteredPracticeWords.has(clean);
              return `
              <div class="diagnostic-word-pill deviation ${isMastered ? 'mastered-in-drill' : ''}" data-word-pill="${clean}">
                <span>${isMastered ? '✓ ' : ''}${w}</span>
                <button type="button" class="diagnostic-word-btn" data-word="${clean}" title="Hear '${w}' model pronunciation">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                </button>
                <button type="button" class="diagnostic-word-practice-btn" data-word="${w}" title="Practice pronouncing '${w}' in repeat-after-me drill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                </button>
              </div>
            `}).join('')}
          </div>
        ` : `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 10px;">
            <div class="diagnostic-title" style="color: var(--emerald); margin-bottom: 0;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>Zero Significant Phonetic Deviations</span>
            </div>
            ${mastered.length > 0 ? `
              <button type="button" class="btn btn-secondary btn-sm start-word-drill-btn" id="startFullWordDrillBtn" title="Practice key polysyllabic lexis in repeat-after-me drill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                <span>Practice Polysyllabic Lexis (${mastered.length} words)</span>
              </button>
            ` : ''}
          </div>
          <div class="diagnostic-desc" style="color: var(--emerald);">
            Phenomenal articulation! All attempted words met high phonetic confidence thresholds without noticeable slurring or mispronunciations.
          </div>
        `}

        ${omitted.length > 0 ? `
          <div class="diagnostic-title" style="margin-top: 18px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
            <span>Skipped or Rushed Clauses (${omitted.length} terms)</span>
          </div>
          <div class="diagnostic-desc">
            These terms were bypassed during speech stream capture. When reading aloud, maintain steady horizontal eye-tracking:
          </div>
          <div class="word-diagnostic-grid">
            ${omitted.map(w => {
              const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
              const isMastered = this.masteredPracticeWords.has(clean);
              return `
              <div class="diagnostic-word-pill omitted ${isMastered ? 'mastered-in-drill' : ''}" data-word-pill="${clean}">
                <span>${isMastered ? '✓ ' : ''}${w}</span>
                <button type="button" class="diagnostic-word-btn" data-word="${clean}" title="Hear '${w}' model pronunciation">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                </button>
                <button type="button" class="diagnostic-word-practice-btn" data-word="${w}" title="Practice pronouncing '${w}' in repeat-after-me drill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                </button>
              </div>
            `}).join('')}
          </div>
        ` : ''}

        ${mastered.length > 0 ? `
          <div class="diagnostic-title" style="margin-top: 18px; color: var(--emerald);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span>High-Precision Advanced Lexis (${mastered.length} polysyllabic terms)</span>
          </div>
          <div class="word-diagnostic-grid">
            ${mastered.map(w => {
              const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
              const isMastered = this.masteredPracticeWords.has(clean);
              return `
              <div class="diagnostic-word-pill mastered ${isMastered ? 'mastered-in-drill' : ''}" data-word-pill="${clean}">
                <span>✓ ${w}</span>
                <button type="button" class="diagnostic-word-btn" data-word="${clean}" title="Hear '${w}' model pronunciation">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                </button>
                <button type="button" class="diagnostic-word-practice-btn" data-word="${w}" title="Practice pronouncing '${w}' in repeat-after-me drill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v1a7 7 0 0 1-14 0v-1"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                </button>
              </div>
            `}).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Actionable Improvement Roadmap: What You Must Do to Improve -->
      <div class="actionable-roadmap-card">
        <div class="roadmap-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span>What You Must Do to Improve (Pedagogical Action Plan)</span>
        </div>

        <div class="action-step-item">
          <div class="action-step-badge">1</div>
          <div class="action-step-content">
            <div class="action-step-title">Calibrate Speech Cadence to the 130–160 WPM Target Window</div>
            <div class="action-step-text">
              ${wpm < 120 
                ? `Your current cadence is <span class="action-step-highlight">${wpm} WPM</span>. You need to accelerate by approximately <strong>${135 - wpm} WPM</strong>. Practice <em>Syntactic Chunking</em>: instead of treating words as separate units, bind 4–5 words together in a single melodic breath group (e.g. <em>[It is widely contended that] [statutory oversight must be enacted]</em>).`
                : wpm > 165
                ? `Your current cadence is <span class="action-step-highlight">${wpm} WPM</span>. You are rushing through dense academic discourse. Slow down by <strong>${wpm - 150} WPM</strong> to avoid swallowing unstressed syllables. Deliberately take a 0.4s micro-pause at commas and a 0.6s pause at sentence terminals.`
                : `Your current cadence of <span class="action-step-highlight">${wpm} WPM</span> is in the gold-standard C1/C2 range. Focus on <em>Rhetorical Modulation</em>: decelerate slightly when delivering the primary thesis, and use a crisp, brisk tempo through parenthetical clauses.`
              }
            </div>
          </div>
        </div>

        <div class="action-step-item">
          <div class="action-step-badge">2</div>
          <div class="action-step-content">
            <div class="action-step-title">Master Connected Speech & Catenation (Consonant-to-Vowel Linking)</div>
            <div class="action-step-text">
              English is a stress-timed language characterized by smooth liaison. When a word ends with a consonant and the next begins with a vowel, link them seamlessly (e.g. pronounce <em>"proves it"</em> as <em>"pro-ve-zit"</em>, and <em>"an unprecedented"</em> as <em>"a-nun-precedented"</em>). This prevents the choppy, halting rhythm that drops speaking scores from Band 5 to Band 3.
            </div>
          </div>
        </div>

        <div class="action-step-item">
          <div class="action-step-badge">3</div>
          <div class="action-step-content">
            <div class="action-step-title">Enforce Tonic Syllable Stress & Vowel Reduction on C1/C2 Lexis</div>
            <div class="action-step-text">
              ${deviated.length > 0
                ? `Review the <strong>${deviated.length} flagged word(s)</strong> above. Click each speaker icon to listen to the model voice. Notice which syllable carries the primary stress (e.g., <em>al-go-RITH-mic</em>, not <em>AL-go-rith-mic</em>). Elongate the vowel in the stressed syllable and reduce unstressed vowels to a neutral schwa (/ə/).`
                : `Ensure you maintain strong vocal projection through word-final consonant clusters (/-ts/, /-kts/, /-nds/ in words like <em>aspects, protects, grounds</em>). Do not let your vocal volume trail off at the end of long compound sentences.`
              }
            </div>
          </div>
        </div>

        <div class="action-step-item">
          <div class="action-step-badge">4</div>
          <div class="action-step-content">
            <div class="action-step-title">Immediate Acoustic Shadowing & Re-Recording Drill</div>
            <div class="action-step-text">
              While your acoustic feedback and word timestamps are fresh in working memory, click <strong>Record Another Attempt</strong> below. Read through the text once more, focusing specifically on smooth chunk transitions and clear final consonants.
            </div>
          </div>
        </div>
      </div>

      ${isWhisper && report.whisperTranscribedText ? `
        <div class="whisper-transcript-box" style="margin-top: 20px;">
          <div class="whisper-transcript-header">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>Whisper Captured Audio Transcript</span>
          </div>
          <p class="whisper-transcript-text">"${report.whisperTranscribedText}"</p>
        </div>
      ` : ''}

      <div style="margin-top: 24px; text-align: center;">
        <button id="reportRetrySpeakingBtn" class="btn btn-secondary" style="padding: 12px 24px; font-size: 14px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"></path></svg>
          Record Another Attempt (Apply Improvements)
        </button>
      </div>
    `;

    // Bind audio playback listeners on all diagnostic word pills
    this.dom.speakingReportPanel.querySelectorAll('.diagnostic-word-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const word = btn.getAttribute('data-word');
        if (word) {
          this.speechEngine.speakVocabWord(word, 0.85);
        }
      });
    });

    // Bind individual word practice drill buttons on word pills
    this.dom.speakingReportPanel.querySelectorAll('.diagnostic-word-practice-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const word = btn.getAttribute('data-word');
        if (word) {
          const queue = deviated.length > 0 ? deviated : [word];
          this.openWordPracticeDrill(queue, word);
        }
      });
    });

    // Bind primary "Start Word Practice Drill" action button
    document.getElementById('startFullWordDrillBtn')?.addEventListener('click', () => {
      const targetWords = deviated.length > 0 ? deviated : (mastered.length > 0 ? mastered : []);
      if (targetWords.length > 0) {
        this.openWordPracticeDrill(targetWords);
      }
    });

    // Bind retry button in report
    document.getElementById('reportRetrySpeakingBtn')?.addEventListener('click', () => {
      this.retrySpeakingSession();
    });
  }

  playModelAudio() {
    const text = this.dom.essayInput.value.trim();
    if (!text) return;
    this.speechEngine.speakText(text, 0.92, () => {
      this.dom.playModelAudioBtn.style.display = 'inline-flex';
      this.dom.stopModelAudioBtn.style.display = 'none';
    });
  }

  stopModelAudio() {
    this.speechEngine.stopSpeakingModel();
    this.dom.playModelAudioBtn.style.display = 'inline-flex';
    this.dom.stopModelAudioBtn.style.display = 'none';
  }

  // ==========================================
  // INDIVIDUAL WORD PRACTICE (REPEAT-AFTER-ME DRILL)
  // ==========================================

  openWordPracticeDrill(wordList = [], initialWord = null) {
    if (!wordList || wordList.length === 0) return;

    // Filter unique words and preserve order
    const uniqueWords = Array.from(new Set(wordList.map(w => w.trim()).filter(Boolean)));
    if (uniqueWords.length === 0) return;

    this.practiceQueue = uniqueWords;

    // Find initial word index if provided
    let targetIdx = 0;
    if (initialWord) {
      const cleanInit = initialWord.toLowerCase().replace(/[^a-z0-9]/g, '');
      const foundIdx = this.practiceQueue.findIndex(w => w.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanInit);
      if (foundIdx !== -1) targetIdx = foundIdx;
    }
    this.practiceCurrentIndex = targetIdx;

    if (!this.dom.wordPracticeModalBackdrop) return;

    this.dom.wordPracticeModalBackdrop.style.display = 'flex';
    requestAnimationFrame(() => {
      this.dom.wordPracticeModalBackdrop.classList.add('open');
    });

    this.renderCurrentWordPractice();
  }

  renderCurrentWordPractice() {
    if (!this.practiceQueue || this.practiceQueue.length === 0) return;

    const currentWord = this.practiceQueue[this.practiceCurrentIndex] || '';
    const cleanWord = currentWord.toLowerCase().trim().replace(/[^a-z]/g, '');

    // Stepper & summary
    if (this.dom.wordPracticeStepPill) {
      this.dom.wordPracticeStepPill.textContent = `Word ${this.practiceCurrentIndex + 1} of ${this.practiceQueue.length}`;
    }
    this.updatePracticeMasteredSummary();

    // Target word & syllable breakdown
    if (this.dom.wordPracticeTargetWord) {
      this.dom.wordPracticeTargetWord.textContent = currentWord;
    }

    const phonetics = this.speechEngine.getWordSyllableAndStress(cleanWord);
    if (this.dom.wordPracticeSyllables) {
      this.dom.wordPracticeSyllables.innerHTML = phonetics.formattedHtml || phonetics.formattedText || currentWord;
    }

    // Definition & part of speech
    const { pos, definition, cefr } = this.findWordDefinitionAndPos(cleanWord);
    if (this.dom.wordPracticePosBadge) {
      this.dom.wordPracticePosBadge.textContent = `${pos || 'lexis'} · ${cefr || this.targetLevel}`;
    }
    if (this.dom.wordPracticeDefText) {
      this.dom.wordPracticeDefText.textContent = definition || `C1/C2 advanced lexis: calibrate your articulation and tonic stress against the native model.`;
    }

    // Voice tag
    if (this.dom.wordPracticeVoiceTag) {
      const voiceInfo = this.speechEngine.getVoiceInfo ? this.speechEngine.getVoiceInfo() : null;
      const voiceName = voiceInfo ? voiceInfo.name : 'RP Native Model';
      this.dom.wordPracticeVoiceTag.textContent = `${voiceName}`;
    }

    // Reset Model Audio playing button
    if (this.dom.wordPracticePlayModelBtn) {
      this.dom.wordPracticePlayModelBtn.classList.remove('playing');
    }
    if (this.dom.wordPracticeModelBtnLabel) {
      this.dom.wordPracticeModelBtnLabel.textContent = 'Listen to Native Model';
    }

    // Reset Microphone Recording State
    this.resetWordPracticeMicState();

    // Check if word is already mastered
    const isMastered = this.masteredPracticeWords.has(cleanWord);

    if (this.dom.wordPracticeScoreBadge) {
      this.dom.wordPracticeScoreBadge.className = isMastered 
        ? 'word-practice-score-badge status-mastered' 
        : 'word-practice-score-badge status-awaiting';
      this.dom.wordPracticeScoreBadge.textContent = isMastered ? '✓ Mastered' : 'Awaiting Attempt';
    }

    if (this.dom.wordPracticeScorePct) {
      this.dom.wordPracticeScorePct.textContent = isMastered ? '100%' : '--%';
    }

    if (this.dom.wordPracticeMeterFill) {
      this.dom.wordPracticeMeterFill.className = isMastered 
        ? 'word-practice-meter-fill meter-mastered' 
        : 'word-practice-meter-fill';
      this.dom.wordPracticeMeterFill.style.width = isMastered ? '100%' : '0%';
    }

    if (this.dom.wordPracticeTargetDisplay) {
      this.dom.wordPracticeTargetDisplay.textContent = currentWord;
    }
    if (this.dom.wordPracticeSpokenDisplay) {
      this.dom.wordPracticeSpokenDisplay.textContent = isMastered ? `"${cleanWord}"` : '—';
    }

    if (this.dom.wordPracticeFeedbackText) {
      this.dom.wordPracticeFeedbackText.textContent = isMastered
        ? `Target RP standard achieved! Tap microphone to practice again or proceed to next word.`
        : `Click 'Listen to Native Model' to absorb the syllable stress rhythm, then tap the microphone.`;
    }

    // Navigation buttons state
    if (this.dom.wordPracticePrevBtn) {
      this.dom.wordPracticePrevBtn.disabled = (this.practiceCurrentIndex === 0);
    }
    if (this.dom.wordPracticeNextBtn) {
      const isLast = (this.practiceCurrentIndex === this.practiceQueue.length - 1);
      this.dom.wordPracticeNextBtn.innerHTML = isLast 
        ? `<span>Finish Drill ✓</span>` 
        : `<span>Next Word →</span>`;
    }
  }

  playCurrentPracticeModelAudio() {
    if (!this.practiceQueue || this.practiceQueue.length === 0) return;
    const currentWord = this.practiceQueue[this.practiceCurrentIndex];
    if (!currentWord) return;

    if (this.dom.wordPracticePlayModelBtn) {
      this.dom.wordPracticePlayModelBtn.classList.add('playing');
    }
    if (this.dom.wordPracticeModelBtnLabel) {
      this.dom.wordPracticeModelBtnLabel.textContent = 'Model Playing...';
    }

    this.speechEngine.speakVocabWord(
      currentWord,
      this.practiceSpeed || 0.85,
      () => {},
      () => {
        if (this.dom.wordPracticePlayModelBtn) {
          this.dom.wordPracticePlayModelBtn.classList.remove('playing');
        }
        if (this.dom.wordPracticeModelBtnLabel) {
          this.dom.wordPracticeModelBtnLabel.textContent = 'Listen to Native Model';
        }
      }
    );
  }

  setPracticeSpeed(speed) {
    this.practiceSpeed = speed;
    if (this.dom.wordPracticeSpeedSlowBtn && this.dom.wordPracticeSpeedNormalBtn) {
      if (speed <= 0.75) {
        this.dom.wordPracticeSpeedSlowBtn.classList.add('active');
        this.dom.wordPracticeSpeedNormalBtn.classList.remove('active');
      } else {
        this.dom.wordPracticeSpeedSlowBtn.classList.remove('active');
        this.dom.wordPracticeSpeedNormalBtn.classList.add('active');
      }
    }
  }

  toggleWordPracticeRecording() {
    if (this.isPracticingWord) {
      this.stopWordPracticeRecording();
    } else {
      this.startWordPracticeRecording();
    }
  }

  startWordPracticeRecording() {
    if (!this.practiceQueue || this.practiceQueue.length === 0) return;
    const currentWord = this.practiceQueue[this.practiceCurrentIndex];
    if (!currentWord) return;

    // Stop model playback if running
    this.speechEngine.stopSpeakingModel();
    if (this.dom.wordPracticePlayModelBtn) {
      this.dom.wordPracticePlayModelBtn.classList.remove('playing');
    }
    if (this.dom.wordPracticeModelBtnLabel) {
      this.dom.wordPracticeModelBtnLabel.textContent = 'Listen to Native Model';
    }

    this.isPracticingWord = true;

    if (this.dom.wordPracticeMicBtn) {
      this.dom.wordPracticeMicBtn.classList.add('listening');
    }
    if (this.dom.wordPracticeMicStatusLabel) {
      this.dom.wordPracticeMicStatusLabel.textContent = 'Listening... Speak the word now';
    }
    if (this.dom.wordPracticeMicStatusHint) {
      this.dom.wordPracticeMicStatusHint.textContent = `Say "${currentWord}" clearly into your microphone`;
    }
    if (this.dom.wordPracticeSpokenDisplay) {
      this.dom.wordPracticeSpokenDisplay.textContent = 'Listening...';
    }

    this.currentWordPracticeController = this.speechEngine.evaluateSingleWordPronunciation(currentWord, {
      onListening: () => {
        if (this.dom.wordPracticeMicBtn) this.dom.wordPracticeMicBtn.classList.add('listening');
      },
      onInterim: (interim) => {
        if (this.dom.wordPracticeSpokenDisplay && interim) {
          this.dom.wordPracticeSpokenDisplay.textContent = `"${interim}..."`;
        }
      },
      onResult: (result) => {
        this.handleWordPracticeResult(result);
      },
      onError: (errMsg) => {
        this.handleWordPracticeError(errMsg);
      },
      onEnd: () => {
        this.resetWordPracticeMicState();
      }
    });
  }

  stopWordPracticeRecording() {
    if (this.currentWordPracticeController) {
      this.currentWordPracticeController.stop();
      this.currentWordPracticeController = null;
    }
    this.resetWordPracticeMicState();
  }

  resetWordPracticeMicState() {
    this.isPracticingWord = false;
    if (this.dom.wordPracticeMicBtn) {
      this.dom.wordPracticeMicBtn.classList.remove('listening');
    }
    if (this.dom.wordPracticeMicStatusLabel) {
      this.dom.wordPracticeMicStatusLabel.textContent = 'Tap to Speak (Repeat After Me)';
    }
    if (this.dom.wordPracticeMicStatusHint) {
      if (window.location.protocol === 'file:') {
        this.dom.wordPracticeMicStatusHint.innerHTML = `Listen to the model above, then pronounce the word clearly.<br><span style="color:#fbbf24; font-size:11px;">⚠️ On <code>file://</code>, Chrome asks permission on every tap. Open <a href="http://localhost:8080/" style="color:#6ee7b7; text-decoration:underline;">localhost:8080</a> to allow permanently.</span>`;
      } else {
        this.dom.wordPracticeMicStatusHint.textContent = 'Listen to the model above, then pronounce the word clearly into your microphone';
      }
    }
  }

  handleWordPracticeResult(result) {
    this.resetWordPracticeMicState();
    if (!result) return;

    const { similarityPct, isMastered, status, feedback, spokenWord, targetWord } = result;

    if (this.dom.wordPracticeScorePct) {
      this.dom.wordPracticeScorePct.textContent = `${similarityPct}%`;
    }

    if (this.dom.wordPracticeMeterFill) {
      this.dom.wordPracticeMeterFill.style.width = `${similarityPct}%`;
      this.dom.wordPracticeMeterFill.className = `word-practice-meter-fill meter-${status}`;
    }

    if (this.dom.wordPracticeScoreBadge) {
      this.dom.wordPracticeScoreBadge.className = `word-practice-score-badge status-${status}`;
      this.dom.wordPracticeScoreBadge.textContent = isMastered 
        ? '✓ Mastered' 
        : status === 'close' 
        ? 'Minor Deviation' 
        : 'Phonetic Revision Needed';
    }

    if (this.dom.wordPracticeSpokenDisplay) {
      this.dom.wordPracticeSpokenDisplay.textContent = `"${spokenWord || 'unclear'}"`;
    }

    if (this.dom.wordPracticeFeedbackText) {
      this.dom.wordPracticeFeedbackText.textContent = feedback;
    }

    if (isMastered) {
      const clean = targetWord.toLowerCase().replace(/[^a-z0-9]/g, '');
      this.masteredPracticeWords.add(clean);
      this.updatePracticeMasteredSummary();
      this.updateReportPillMastered(clean);
    }
  }

  handleWordPracticeError(errMsg) {
    this.resetWordPracticeMicState();
    if (this.dom.wordPracticeFeedbackText) {
      this.dom.wordPracticeFeedbackText.textContent = errMsg;
    }
    if (this.dom.wordPracticeSpokenDisplay) {
      this.dom.wordPracticeSpokenDisplay.textContent = '—';
    }
  }

  updatePracticeMasteredSummary() {
    if (!this.dom.wordPracticeMasteredSummary || !this.practiceQueue) return;
    const masteredCount = this.countMasteredInQueue();
    this.dom.wordPracticeMasteredSummary.textContent = `${masteredCount} of ${this.practiceQueue.length} Mastered`;
  }

  countMasteredInQueue() {
    if (!this.practiceQueue) return 0;
    return this.practiceQueue.filter(w => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
      return this.masteredPracticeWords.has(clean);
    }).length;
  }

  updateReportPillMastered(cleanWord) {
    if (!this.dom.speakingReportPanel) return;
    const pill = this.dom.speakingReportPanel.querySelector(`[data-word-pill="${cleanWord}"]`);
    if (pill) {
      pill.classList.add('mastered-in-drill');
      const span = pill.querySelector('span');
      if (span && !span.textContent.startsWith('✓')) {
        span.textContent = `✓ ${span.textContent.trim()}`;
      }
    }
  }

  nextWordPractice() {
    this.stopWordPracticeRecording();
    this.speechEngine.stopSpeakingModel();

    if (this.practiceCurrentIndex < this.practiceQueue.length - 1) {
      this.practiceCurrentIndex++;
      this.renderCurrentWordPractice();
    } else {
      // Completed drill queue
      this.closeWordPracticeModal();
    }
  }

  prevWordPractice() {
    this.stopWordPracticeRecording();
    this.speechEngine.stopSpeakingModel();

    if (this.practiceCurrentIndex > 0) {
      this.practiceCurrentIndex--;
      this.renderCurrentWordPractice();
    }
  }

  closeWordPracticeModal() {
    this.stopWordPracticeRecording();
    this.speechEngine.stopSpeakingModel();

    if (!this.dom.wordPracticeModalBackdrop) return;
    this.dom.wordPracticeModalBackdrop.classList.remove('open');
    setTimeout(() => {
      this.dom.wordPracticeModalBackdrop.style.display = 'none';
    }, 250);
  }

  findWordDefinitionAndPos(cleanWord) {
    // 1. Search in active vocabulary
    if (this.activeVocabulary && this.activeVocabulary.length > 0) {
      const foundActive = this.activeVocabulary.find(v => {
        const h = (v.headword || v.word || '').toLowerCase().replace(/[^a-z]/g, '');
        return h === cleanWord;
      });
      if (foundActive) {
        return {
          pos: foundActive.pos || '',
          definition: foundActive.definition || '',
          cefr: foundActive.cefr || this.targetLevel
        };
      }
    }

    // 2. Search in global vocabulary lexicon
    if (typeof VOCABULARY_LEXICON !== 'undefined' && Array.isArray(VOCABULARY_LEXICON)) {
      const foundLex = VOCABULARY_LEXICON.find(v => (v.headword || '').toLowerCase() === cleanWord);
      if (foundLex) {
        return {
          pos: foundLex.pos || '',
          definition: foundLex.definition || '',
          cefr: foundLex.cefr || 'C1'
        };
      }
    }

    return { pos: 'advanced lexis', definition: '', cefr: this.targetLevel };
  }

  formatSeconds(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // ==========================================
  // AI ESSAY PROMPT GENERATOR
  // ==========================================

  getAiEssayPrompt() {
    return generateAiEssayPrompt(this.currentTopic, this.activeVocabulary, this.targetLevel);
  }

  async copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        // Fallback to execCommand below
      }
    }
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    let successful = false;
    try {
      successful = document.execCommand('copy');
    } catch (err) {
      successful = false;
    }
    document.body.removeChild(textArea);
    return successful;
  }

  async handleQuickCopyAiPrompt(fromAlert = false) {
    const promptText = this.getAiEssayPrompt();
    const success = await this.copyTextToClipboard(promptText);

    if (success) {
      // Animate toolbar button
      if (this.dom.copyAiPromptBtn && this.dom.copyAiPromptBtnText) {
        this.dom.copyAiPromptBtn.classList.add('copied');
        const origText = this.dom.copyAiPromptBtnText.textContent;
        this.dom.copyAiPromptBtnText.textContent = "✓ Prompt Copied!";
        setTimeout(() => {
          this.dom.copyAiPromptBtn.classList.remove('copied');
          this.dom.copyAiPromptBtnText.textContent = origText;
        }, 2600);
      }

      // Animate alert button if triggered from requirement alert
      if (fromAlert && this.dom.reqAlertCopyAiBtnText) {
        this.dom.reqAlertCopyAiBtnText.textContent = "✓ Copied to Clipboard!";
      }
    } else {
      // Fallback: open modal so user can view/copy manually
      this.openAiPromptModal();
    }
  }

  openAiPromptModal() {
    if (!this.dom.aiPromptModalBackdrop) return;

    const isC2 = this.targetLevel === 'C2';
    const promptText = this.getAiEssayPrompt();

    // Badges
    if (this.dom.aiPromptLevelBadge) {
      this.dom.aiPromptLevelBadge.textContent = isC2 ? "C2 PROFICIENCY PROMPT" : "C1 ADVANCED PROMPT";
    }
    if (this.dom.aiPromptWordTargetBadge) {
      this.dom.aiPromptWordTargetBadge.textContent = isC2 ? "280–320 Words Target" : "220–260 Words Target";
    }
    if (this.dom.aiPromptFocusBadge) {
      if (this.currentTopic) {
        const root = this.currentTopic.rootSubject || (this.currentTopic.mainSubject ? this.currentTopic.mainSubject.name : '') || this.currentTopic.category || '';
        const s1 = this.currentTopic.subTheme1 ? (this.currentTopic.subTheme1.name || this.currentTopic.subTheme1) : '';
        const s2 = this.currentTopic.subTheme2 ? (this.currentTopic.subTheme2.name || this.currentTopic.subTheme2) : '';
        const focusText = (s1 && s2) ? `${root} • ${s1} & ${s2}` : root;
        if (focusText) {
          this.dom.aiPromptFocusBadge.textContent = `🎯 ${focusText}`;
          this.dom.aiPromptFocusBadge.title = `Obligatory Topic Focus: ${focusText}`;
          this.dom.aiPromptFocusBadge.style.display = 'inline-flex';
        } else {
          this.dom.aiPromptFocusBadge.style.display = 'none';
        }
      } else {
        this.dom.aiPromptFocusBadge.style.display = 'none';
      }
    }
    if (this.dom.aiPromptVocabCount) {
      this.dom.aiPromptVocabCount.textContent = `${this.activeVocabulary.length} items`;
    }

    // Render 10 mini vocabulary chips
    if (this.dom.aiPromptVocabChips) {
      this.dom.aiPromptVocabChips.innerHTML = this.activeVocabulary.map(v => {
        const word = v.headword || v.word || '';
        const pos = v.pos || 'lex';
        const posClass = `pos-${pos.toLowerCase()}`;
        const def = v.definition || '';
        const tooltip = def ? `${word} (${pos}) — ${def}` : word;
        return `
          <div class="ai-mini-chip" title="${tooltip}">
            <span class="ai-mini-pos ${posClass}">${pos}</span>
            <span>${word}</span>
          </div>
        `;
      }).join('');
    }

    // Populate textarea
    if (this.dom.aiPromptTextarea) {
      this.dom.aiPromptTextarea.value = promptText;
    }

    // Reset copy button labels
    if (this.dom.modalCopyBtnText) {
      this.dom.modalCopyBtnText.textContent = "Copy Prompt";
    }
    if (this.dom.primaryCopyBtnLabel) {
      this.dom.primaryCopyBtnLabel.textContent = "Copy Prompt to Clipboard";
    }

    // Open modal
    this.dom.aiPromptModalBackdrop.style.display = 'flex';
    void this.dom.aiPromptModalBackdrop.offsetWidth;
    this.dom.aiPromptModalBackdrop.classList.add('open');

    if (this.dom.primaryCopyAiPromptBtn) {
      this.dom.primaryCopyAiPromptBtn.focus();
    }
  }

  closeAiPromptModal() {
    if (!this.dom.aiPromptModalBackdrop) return;
    this.dom.aiPromptModalBackdrop.classList.remove('open');
    setTimeout(() => {
      this.dom.aiPromptModalBackdrop.style.display = 'none';
      if (this.dom.essayInput) {
        this.dom.essayInput.focus();
      }
    }, 250);
  }

  async handleModalCopyAiPrompt() {
    const promptText = this.dom.aiPromptTextarea ? this.dom.aiPromptTextarea.value : this.getAiEssayPrompt();
    const success = await this.copyTextToClipboard(promptText);

    if (success) {
      if (this.dom.modalCopyBtnText) {
        this.dom.modalCopyBtnText.textContent = "✓ Copied!";
      }
      if (this.dom.primaryCopyBtnLabel) {
        this.dom.primaryCopyBtnLabel.textContent = "✓ Prompt Copied to Clipboard!";
      }
      if (this.dom.primaryCopyAiPromptBtn) {
        this.dom.primaryCopyAiPromptBtn.classList.add('copied');
      }

      setTimeout(() => {
        if (this.dom.modalCopyBtnText) this.dom.modalCopyBtnText.textContent = "Copy Prompt";
        if (this.dom.primaryCopyBtnLabel) this.dom.primaryCopyBtnLabel.textContent = "Copy Prompt to Clipboard";
        if (this.dom.primaryCopyAiPromptBtn) this.dom.primaryCopyAiPromptBtn.classList.remove('copied');
      }, 3000);
    } else {
      if (this.dom.aiPromptTextarea) {
        this.dom.aiPromptTextarea.select();
      }
    }
  }
}



  // Bootstrap Application on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    window.app = new FluentEdgeApp();
  });
})();