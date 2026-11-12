# FluentEdge Communication Lab — Technical Architecture

**Version:** 1.0.0  
**Stack:** HTML5, CSS3, Vanilla ES6+ JavaScript (dual `file://` IIFE bundle & Node ESM testability)

---

## 1. Architectural Principles

1. **Zero-Framework Consistency:** Integrates directly into `FluentEdgeApp` (`js/app.js`), reusing CSS design tokens (`css/style.css`), `body.theme-c2` theme switching, and the global Kokoro voice selector.
2. **Separation of Concerns:**
   - **Data** (`js/data/communication/*.js`): Pure, deterministic scenario arrays—no UI or scoring logic.
   - **Evaluation** (`js/modules/communication-evaluator.js`): Pure functions taking structured scenario + turn responses and returning structured rubric output—zero DOM or microphone dependencies.
   - **Session** (`js/modules/communication-session.js`): Pure state machine managing turn progression, hidden follow-ups, prep/response timers, and transcript accumulation.
   - **Progress** (`js/modules/communication-progress.js`): Storage-abstracted (`localStorage` with injectable store for tests) history, skill aggregation, weakness detection, and recommendations.
   - **UI Controller** (`js/modules/communication.js`): Renders the 6-card dashboard, exercise selector, active session workspace, assessment report, and progress panel.
3. **Dual Execution Compatibility (`file://` + `http://` + Node ESM):**
   - Source files use clean ES module `import`/`export` syntax so Node.js (`"type": "module"`) can import and test them directly.
   - `build_bundle.ps1` strips single-line `import`/`export` declarations and concatenates all modules in topological order into `js/bundle.js` for `<script src="js/bundle.js">` in `index.html`.
   - All top-level exported identifiers across `js/data/communication/*` and `js/modules/communication*` use unique names to prevent IIFE collisions.

---

## 2. File Layout

```text
FluentEdge-C1-C2-English-Training/
├── index.html                           # 4-stage stepper + Stage 4 #communicationLabPanel
├── build_bundle.ps1                     # Updated to bundle communication data & modules
├── css/
│   ├── style.css                        # Existing design system (.phase-stepper -> 4 cols)
│   └── communication.css                # Communication Lab cards, chat/turn UI, report & progress
├── js/
│   ├── app.js                           # Stage 4 routing, Alt+4 hotkey, C1/C2 & SpeechEngine hooks
│   ├── modules/
│   │   ├── evaluator.js                 # Reused Layer A helpers (analyzeQuickMetrics, etc.)
│   │   ├── speech.js                    # Extended with non-scripted free-form dictation mode
│   │   ├── communication-evaluator.js   # Layer A + Layer B 5-criterion rubric & evidence engine
│   │   ├── communication-session.js     # Turn sequencing, Practice/Challenge modes, timers
│   │   ├── communication-progress.js    # Persistence, trend comparison, recommendations
│   │   └── communication.js             # Stage 4 UI controller
│   └── data/
│       └── communication/
│           ├── discussions.js           # 20 Structured Discussions scenarios
│           ├── professional.js          # 15 Professional Communication scenarios
│           ├── spontaneous.js           # 20 Spontaneous Communication scenarios
│           ├── explanations.js          # 15 Explaining Complex Ideas scenarios (V1.1)
│           └── persuasion.js            # 15 Persuasion & Rhetoric scenarios (V1.1)
└── test_communication*.mjs              # Automated Node test suites
```

---

## 3. Data Contracts

### Scenario Schema
```js
{
  id: "discussion_c1_001",
  category: "structured-discussion", // | "professional-communication" | "explaining-complex-ideas" | "spontaneous-communication" | "persuasion-rhetoric"
  level: "C1",                       // "C1" | "C2"
  domain: "technology",
  title: "...",
  role: "Policy Analyst / Seminar Participant",
  context: "...",
  prompt: "...",
  objectives: ["..."],
  turns: [                           // Multi-turn interlocutor prompts (follow-ups / counterarguments)
    { id: "t1", type: "counterargument", label: "Counterargument", prompt: "..." },
    { id: "t2", type: "follow-up", label: "Follow-Up Question", prompt: "..." }
  ],
  followUps: ["..."],                // Mirror/shorthand strings for compatibility
  assessmentCriteria: ["clarity", "coherence", "argumentation", "adaptability", "interaction"],
  registerProfile: "academic",       // "academic" | "professional" | "diplomatic" | "explanatory" | "persuasive"
  audienceOptions: null,             // Used in Explaining Complex Ideas: ["general-public", "university-students", "subject-specialists"]
  expectedConcepts: ["..."],         // Domain concepts for relevance checking (not forced keywords)
  rhetoricalTargets: ["..."],        // Used in Persuasion & Rhetoric
  suggestedDuration: 180,            // Seconds (advisory)
  prepTime: 30,                      // Seconds (advisory)
  vocabularySupport: ["..."]         // Optional, never penalized if omitted
}
```

### Evaluation Result Schema (`evaluateCommunication()`)
```js
{
  rubricVersion: "1.0.0",
  scenarioId: "...",
  category: "...",
  level: "C1",
  audience: "general-public",
  mode: "practice",
  layerA: {
    linguisticMetrics: { wordCount, sentenceCount, avgSentenceLength, typeTokenRatio, academicMarkerCount, identifiedStructures, informalMatches },
    vocabularySupportUsed: [...],
    speechMetrics: null // Optional { wpm, pronunciationAccuracy, inputMode }
  },
  layerB: {
    criteria: {
      clarity:       { key, name, applicable: true, score: 4.0, max: 5, rationale, evidence: [...] },
      coherence:     { key, name, applicable: true, score: 3.5, max: 5, rationale, evidence: [...] },
      argumentation: { key, name, applicable: true, score: 4.0, max: 5, rationale, evidence: [...] },
      adaptability:  { key, name, applicable: true, score: 4.5, max: 5, rationale, evidence: [...] },
      interaction:   { key, name, applicable: true, score: 4.0, max: 5, rationale, evidence: [...] }
    },
    applicableCount: 5,
    rawTotal: 20.0,
    maxApplicable: 25,
    scaledScore25: 20.0,
    percentage: 80,
    band: { id: "highly-advanced", label: "Highly Advanced", range: "20–22", description: "..." },
    strengths: [...],
    weaknesses: [...],
    evidenceQuotes: [...],
    recommendations: { summary: "...", suggestedComponents: [...], focusCriteria: [...] }
  }
}
```

---

## 4. Speech Integration & Security Constraints

- **Dictation Reuse:** `SpeechEngine` gains a free-form dictation mode (`startFreeDictation` / `stopFreeDictation`) that reuses `ensureMediaStream()`, `startAudioVisualizer()`, and accent settings (`en-GB`/`en-US`) without touching Stage 3's scripted `targetTokens` teleprompter.
- **Graceful Degradation:** When `SpeechRecognition` is unavailable or denied, learners seamlessly compose/edit responses in the text area. Spoken transcripts are always editable before submission.
- **Privacy & API Security:** All MVP and V1.1 evaluation runs locally in-browser. No external API keys are embedded in client-side code. Audio is processed transiently via Web Speech API / local audio buffer and not transmitted to external servers. Future V2.0 LLM partner capabilities must sit behind a user-authenticated backend proxy.

