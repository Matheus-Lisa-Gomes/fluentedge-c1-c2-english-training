/**
 * FluentEdge Communication Lab — Stage 4 UI Controller
 *
 * Orchestrates the 6-component dashboard, exercise selector, multi-turn
 * session workspace (Practice & Challenge modes), speech dictation + text
 * fallback, evidence-linked assessment report, and progress analytics view.
 */

import { COMM_DISCUSSIONS } from '../data/communication/discussions.js';
import { COMM_PROFESSIONAL } from '../data/communication/professional.js';
import { COMM_EXPLANATIONS } from '../data/communication/explanations.js';
import { COMM_SPONTANEOUS } from '../data/communication/spontaneous.js';
import { COMM_PERSUASION } from '../data/communication/persuasion.js';
import { COMM_CRITERIA_META } from './communication-evaluator.js';
import { CommunicationSession } from './communication-session.js';
import { CommunicationProgressTracker } from './communication-progress.js';

export const COMM_COMPONENTS = [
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

export class CommunicationLabController {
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

