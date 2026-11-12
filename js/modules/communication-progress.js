/**
 * FluentEdge Communication Lab — Progress & Analytics Tracker (Stage 4)
 *
 * Persists session outcomes, computes per-criterion skill trends,
 * detects recurring weaknesses, compares baseline vs recent performance,
 * and generates personalized scenario recommendations.
 */

export const COMM_PROGRESS_STORAGE_KEY = 'fluentedge_comm_progress_v1';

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

export class CommunicationProgressTracker {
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

