/**
 * FluentEdge Communication Lab — Session State Manager (Stage 4)
 *
 * Manages multi-turn conversation state, Practice vs Challenge modes,
 * hidden follow-ups, configurable non-penalizing timers, and response capture.
 * Pure JS (no DOM dependency) for deterministic unit testing and UI reuse.
 */

import { evaluateCommunication, evaluateTurnPracticeFeedback } from './communication-evaluator.js';

export class CommunicationSession {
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

