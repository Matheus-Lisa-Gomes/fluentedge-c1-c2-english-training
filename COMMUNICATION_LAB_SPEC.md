# FluentEdge Communication Lab (Stage 4) — Product Specification

**Version:** 1.0.0  
**Target Learners:** CEFR C1 (Advanced) & C2 (Proficiency)  
**Integration Target:** FluentEdge Stage 4 (natural extension of Stages 1–3)

---

## 1. Purpose & Pedagogical Philosophy

FluentEdge currently develops three core competencies:
1. **Stage 1**: Academic vocabulary acquisition & phonology.
2. **Stage 2**: Structured academic essay writing & syntactic complexity.
3. **Stage 3**: Oral reading delivery, speech recognition & pronunciation cadence.

**Communication Lab (Stage 4)** introduces the fourth competency:
> **Interactive communication, spontaneous response formulation, persuasion, reasoning, and audience adaptation.**

**Guiding Principle:** *The learner must communicate to complete a realistic task, not merely display isolated knowledge of English grammar, rare lexis, or pronunciation.*

---

## 2. Learning Objectives

1. Express complex ideas clearly and precisely under realistic constraints.
2. Construct coherent, evidence-backed arguments and defend positions.
3. Respond spontaneously to unexpected follow-up questions and objections.
4. Disagree diplomatically while acknowledging opposing concerns.
5. Negotiate competing priorities and manage professional conflicts.
6. Explain complex technical, scientific, or economic concepts across different audiences without hiding behind unnecessary jargon.
7. Adapt tone, register, and structure to the communicative context.
8. Identify recurring communicative weaknesses from evidence-linked feedback and measure improvement over time.

---

## 3. Six Interconnected Components

### Component 1 — Structured Discussions (`structured-discussion`)
- **Goal:** Formulate, justify, defend, and refine positions in multi-turn academic/public debates.
- **Workflow:** Topic & context → opening question → optional prep timer → initial position → relevant counterargument → learner rebuttal → follow-up question → assessment report.
- **Target Bank:** 20 scenarios (C1 & C2).

### Component 2 — Professional Communication (`professional-communication`)
- **Goal:** Navigate workplace meetings, negotiations, conflict resolution, interviews, presentations, project risks, and constructive feedback.
- **Target Bank:** 15 scenarios (C1 & C2).

### Component 3 — Explaining Complex Ideas (`explaining-complex-ideas`)
- **Goal:** Communicate sophisticated concepts accurately to chosen audiences:
  1. **General Public** (accessible analogies, minimal jargon, clear framing).
  2. **University Students** (conceptual rigor with pedagogical scaffolding).
  3. **Subject Specialists** (domain precision, mechanisms, caveats).
- **Assessment Rule:** Does *not* reward complex vocabulary for its own sake; evaluates conceptual accuracy, appropriate simplification, and audience awareness. Supports monologue scoring (Interaction marked N/A with proportional scaling).
- **Target Bank:** 15 scenarios (C1 & C2).

### Component 4 — Spontaneous Communication (`spontaneous-communication`)
- **Goal:** Handle unexpected follow-ups, challenging objections, incomplete-information prompts, clarification requests, topic pivots, and ambiguous questions.
- **Mechanics:** Subsequent turns stay hidden until unlocked; configurable response timer (never auto-penalizes thoughtful responses); supports spoken dictation and typed responses.
- **Target Bank:** 20 scenarios (C1 & C2).

### Component 5 — Persuasion & Rhetoric (`persuasion-rhetoric`)
- **Goal:** Apply rhetorical strategies intentionally—concession, qualification, reframing, diplomatic disagreement, synthesis, and evidence-based persuasion—when defending proposals or handling emotionally charged objections.
- **Target Bank:** 15 scenarios (C1 & C2).

### Component 6 — Performance & Progress (`performance-progress`)
- **Goal:** Track communicative effectiveness over time (separate from linguistic sophistication): overall score history, per-criterion averages, recurring weaknesses, baseline-vs-recent comparison, completed scenario log, and personalized exercise recommendations.

---

## 4. Two Practice Modes

| Mode | Timer Behavior | Question Visibility | Feedback Timing | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Practice Mode** | Optional/off by default; non-penalizing | Context & turns inspectable | Immediate per-turn coaching + final report | Supported skill building |
| **Challenge Mode** | Configurable prep & response timers; advisory (non-penalizing) | Follow-ups hidden until prior turn submitted | Comprehensive assessment after final turn | Independent simulation & benchmarking |

---

## 5. Communication Assessment Engine Specification (Rubric v1.0.0)

### Two-Layer Separation
- **Layer A — Linguistic Analysis (Informational, Separate):** Reuses `analyzeQuickMetrics()` from `js/modules/evaluator.js` (word count, lexical variety, C1/C2 syntactic structures, academic markers, register slips) plus optional `SpeechEngine` voice metrics (WPM, pronunciation accuracy).
- **Layer B — Communicative Performance (Scored):** Evaluates five criteria on a `0–5` scale:
  1. `clarity` — Clarity & Precision
  2. `coherence` — Coherence & Logical Progression
  3. `argumentation` — Argumentation & Critical Reasoning
  4. `adaptability` — Audience & Register Adaptation
  5. `interaction` — Interaction & Responsiveness *(marked N/A on non-interactive monologues; total rescaled proportionally to `/25`)*

### Internal Performance Bands (0–25)
*Note: Internal Communication Lab bands only—not official CEFR exam conversions.*
- **0–9**: Developing
- **10–14**: Competent
- **15–19**: Advanced
- **20–22**: Highly Advanced
- **23–25**: Exceptional

### Feedback Integrity Rules
- Every criterion score includes verbatim evidence snippets or observed response metrics.
- The evaluator never fabricates quoted text, errors, or arguments absent from the learner's submission.
- Ideological stance neutrality: arguments are scored on reasoning, structure, and responsiveness, never on agreement with a viewpoint.

---

## 6. Release Scope

- **MVP (First Release):** Dashboard + Structured Discussions (20), Professional Communication (15), Spontaneous Communication (20), Practice & Challenge modes, Speech dictation + Text fallback, 5-criterion Assessment Engine, Basic Performance Report & Progress persistence.
- **Version 1.1:** Explaining Complex Ideas (15) with audience switching, Persuasion & Rhetoric (15) with rhetorical strategy analysis, full Component 6 Progress & Recommendations dashboard.
- **Version 2.0 (Future):** Optional backend-proxied AI conversational partner, adaptive follow-up generation, longitudinal analytics.

