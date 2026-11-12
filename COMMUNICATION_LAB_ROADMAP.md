# FluentEdge Communication Lab — Incremental Development Roadmap

---

## Execution Stages (Aligned with Master Prompt Weeks 1–8)

### Stage 1 (Week 1 + Assessment Core) — Specification, Architecture & Evaluation Engine *(Completed)*
- [x] Repository audit & integration mapping
- [x] `COMMUNICATION_LAB_SPEC.md`, `COMMUNICATION_LAB_ARCHITECTURE.md`, `COMMUNICATION_LAB_ROADMAP.md`
- [x] `js/modules/communication-evaluator.js` (Layer A reuse + Layer B 5-criterion 0–5 rubric, proportional N/A scaling, 0–25 performance bands, verbatim evidence extraction)
- [x] `test_communication_evaluator.mjs` (unit tests, proportional rescaling, evidence integrity, benchmark calibration)

### Stage 2 (Weeks 2–5 Data & Core Logic) — Session Engine, Progress Tracker & MVP Scenarios *(Completed)*
- [x] `js/modules/communication-session.js` (Practice vs Challenge mode, hidden follow-ups, prep/response timers, multi-turn response capture)
- [x] `js/modules/communication-progress.js` (Attempt persistence, skill averages, weakness tracking, baseline vs recent comparison, recommendations)
- [x] `js/data/communication/discussions.js` (20 scenarios: 10 C1 & 10 C2)
- [x] `js/data/communication/professional.js` (15 scenarios: 8 C1 & 7 C2 — meetings, negotiations, conflict, interviews, presentations, feedback)
- [x] `js/data/communication/spontaneous.js` (20 scenarios: 10 C1 & 10 C2 — unexpected follow-ups, objections, incomplete info, pivots, ambiguity)
- [x] `test_communication.mjs` & `test_communication_progress.mjs`

### Stage 3 (Weeks 2–5 UI & Integration) — Stage 4 Dashboard, Speech Dictation & App Wiring *(Completed)*
- [x] `index.html`: 4-step `.phase-stepper` + Stage 4 `#communicationLabPanel`
- [x] `css/communication.css` & `css/style.css` (4-column responsive stepper + Communication Lab UI matching C1/C2 themes)
- [x] `js/modules/speech.js`: Free-form dictation API (`startFreeDictation` / `stopFreeDictation`) reusing mic & visualizer cleanly
- [x] `js/modules/communication.js`: 6-card dashboard, exercise selector, active session UI, report view, progress view
- [x] `js/app.js` & `build_bundle.ps1`: Stage 4 routing, `Alt+4` shortcut, `setTargetLevel` sync, bundle rebuild & verification

### Stage 4 (Weeks 6–8) — Version 1.1 Components, Calibration & Release Verification *(Completed)*
- [x] `js/data/communication/explanations.js` (15 scenarios with General Public / University Students / Subject Specialists audience selection)
- [x] `js/data/communication/persuasion.js` (15 scenarios with concession, qualification, reframing, diplomatic disagreement, synthesis)
- [x] Full 85-scenario bank validation, bundle integration, `README.md` update, and full regression suite

### Future Version 2.0 (Post-Release Backlog)
- Backend-proxied conversational AI interlocutor (no browser-exposed keys)
- Dynamic adaptive follow-up generation constrained to scenario objectives
- Longitudinal analytics charts & blind unfamiliar-scenario benchmarking
