/**
 * FluentEdge: C1–C2 English Training - Main Application Controller
 */

import { TOPICS, MAIN_SUBJECTS, SUB_THEMES, generateRandomTreeTopic, generateTopicFromTree, getDefaultStartingTopic, checkTopicAdherence, generateRandomTechTreeTopic, TECH_MAIN_SUBJECTS, TECH_SUB_THEMES } from './data/topics.js';
import { getRandomVocabularySet, getRandomSingleVocabularyWord, VOCABULARY_LEXICON } from './data/vocabulary.js';
import { analyzeQuickMetrics, evaluateEssay, checkTargetWordUsage, generateAiEssayPrompt, SYNTACTIC_PATTERNS } from './modules/evaluator.js';
import { SpeechEngine } from './modules/speech.js';
import { CommunicationLabController } from './modules/communication.js';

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
      wordPracticeMasteredSummary: document.getElementById('wordPracticeMasteredSummary'),

      // Syntax Structure Detail Modal
      syntaxDetailModalBackdrop: document.getElementById('syntaxDetailModalBackdrop'),
      syntaxDetailCloseBtn: document.getElementById('syntaxDetailCloseBtn'),
      syntaxDetailLevelBadge: document.getElementById('syntaxDetailLevelBadge'),
      syntaxDetailStatusBadge: document.getElementById('syntaxDetailStatusBadge'),
      syntaxDetailTitle: document.getElementById('syntaxDetailTitle'),
      syntaxDetailFormula: document.getElementById('syntaxDetailFormula'),
      syntaxDetailMatchedBox: document.getElementById('syntaxDetailMatchedBox'),
      syntaxDetailMatchedQuote: document.getElementById('syntaxDetailMatchedQuote'),
      syntaxDetailExplanation: document.getElementById('syntaxDetailExplanation'),
      syntaxDetailExamples: document.getElementById('syntaxDetailExamples'),
      syntaxDetailPitfalls: document.getElementById('syntaxDetailPitfalls'),
      syntaxDetailDetectorTip: document.getElementById('syntaxDetailDetectorTip'),
      syntaxDetailPrevBtn: document.getElementById('syntaxDetailPrevBtn'),
      syntaxDetailNextBtn: document.getElementById('syntaxDetailNextBtn'),
      syntaxDetailDoneBtn: document.getElementById('syntaxDetailDoneBtn')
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

    // Syntax Radar card clicks (delegated) & Detail Modal controls
    if (this.dom.radarBadgesRow) {
      this.dom.radarBadgesRow.addEventListener('click', (e) => {
        const box = e.target.closest ? e.target.closest('.radar-struct-box') : null;
        if (!box) return;
        const key = box.getAttribute('data-structure');
        if (key) this.openSyntaxDetailModal(key);
      });
    }
    if (this.dom.syntaxDetailCloseBtn) {
      this.dom.syntaxDetailCloseBtn.addEventListener('click', () => this.closeSyntaxDetailModal());
    }
    if (this.dom.syntaxDetailDoneBtn) {
      this.dom.syntaxDetailDoneBtn.addEventListener('click', () => this.closeSyntaxDetailModal());
    }
    if (this.dom.syntaxDetailModalBackdrop) {
      this.dom.syntaxDetailModalBackdrop.addEventListener('click', (e) => {
        if (e.target === this.dom.syntaxDetailModalBackdrop) this.closeSyntaxDetailModal();
      });
    }
    if (this.dom.syntaxDetailPrevBtn) {
      this.dom.syntaxDetailPrevBtn.addEventListener('click', () => this.stepSyntaxDetailModal(-1));
    }
    if (this.dom.syntaxDetailNextBtn) {
      this.dom.syntaxDetailNextBtn.addEventListener('click', () => this.stepSyntaxDetailModal(1));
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

      const syntaxDetailOpen = this.dom.syntaxDetailModalBackdrop && (
        this.dom.syntaxDetailModalBackdrop.classList.contains('open') ||
        this.dom.syntaxDetailModalBackdrop.style.display === 'flex'
      );

      if (syntaxDetailOpen && e.key === 'Escape') {
        e.preventDefault();
        this.closeSyntaxDetailModal();
        return;
      }

      const modalOpen = (this.dom.evalModalBackdrop.classList.contains('visible') ||
                        this.dom.evalModalBackdrop.style.display === 'flex' ||
                        this.dom.evalModalBackdrop.classList.contains('open')) ||
                        Boolean(reqAlertOpen) ||
                        Boolean(aiPromptOpen) ||
                        Boolean(wordPracticeOpen) ||
                        Boolean(syntaxDetailOpen);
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
        <button type="button" class="radar-struct-box ${item.matched ? 'matched' : 'pending'}"
             data-structure="${item.id}"
             aria-label="Inspect ${item.name} grammar guide"
             title="Click for full grammar guide — ${item.description}">
          <div class="radar-box-top">
            <span class="radar-struct-name">${item.name}</span>
            ${item.matched
              ? '<span class="radar-box-status" aria-label="Completed">✓</span>'
              : (showLevelTag ? `<span class="radar-struct-lvl lvl-${item.level.toLowerCase()}">${item.level}</span>` : '')}
          </div>
          <div class="radar-box-example">${item.example || item.description}</div>
        </button>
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

  // ==========================================
  // SYNTAX STRUCTURE DETAILED GUIDE MODAL
  // ==========================================

  getVisibleSyntaxKeys() {
    const keys = Object.keys(SYNTACTIC_PATTERNS);
    if (this.targetLevel === 'C2') {
      const c2 = keys.filter(k => SYNTACTIC_PATTERNS[k].level === 'C2');
      const c1 = keys.filter(k => SYNTACTIC_PATTERNS[k].level === 'C1');
      return [...c2, ...c1];
    }
    return keys;
  }

  openSyntaxDetailModal(structureKey) {
    const struct = SYNTACTIC_PATTERNS[structureKey];
    if (!struct || !this.dom.syntaxDetailModalBackdrop) return;

    this._activeSyntaxKey = structureKey;
    const text = this.dom.essayInput ? this.dom.essayInput.value : '';
    const match = text ? text.match(struct.regex) : null;
    const isMatched = Boolean(match);

    if (this.dom.syntaxDetailLevelBadge) {
      this.dom.syntaxDetailLevelBadge.textContent = struct.level === 'C2' ? 'C2 MASTERY' : 'C1 CORE';
      this.dom.syntaxDetailLevelBadge.className = `syntax-detail-lvl-pill ${struct.level === 'C2' ? 'is-c2' : 'is-c1'}`;
    }
    if (this.dom.syntaxDetailStatusBadge) {
      this.dom.syntaxDetailStatusBadge.textContent = isMatched ? '✓ Detected in Your Draft' : 'Not Yet Used';
      this.dom.syntaxDetailStatusBadge.className = `syntax-detail-status-pill ${isMatched ? 'is-matched' : 'is-pending'}`;
    }
    if (this.dom.syntaxDetailTitle) {
      this.dom.syntaxDetailTitle.textContent = struct.name;
    }
    if (this.dom.syntaxDetailFormula) {
      this.dom.syntaxDetailFormula.textContent = struct.formula || struct.example || struct.description;
    }
    if (this.dom.syntaxDetailMatchedBox && this.dom.syntaxDetailMatchedQuote) {
      if (isMatched && match[0]) {
        this.dom.syntaxDetailMatchedQuote.textContent = `“${match[0].trim()}”`;
        this.dom.syntaxDetailMatchedBox.style.display = 'block';
      } else {
        this.dom.syntaxDetailMatchedBox.style.display = 'none';
      }
    }
    if (this.dom.syntaxDetailExplanation) {
      this.dom.syntaxDetailExplanation.textContent = struct.explanation || struct.description;
    }
    if (this.dom.syntaxDetailExamples) {
      const list = Array.isArray(struct.examples) && struct.examples.length > 0
        ? struct.examples
        : [struct.example || struct.description];
      this.dom.syntaxDetailExamples.innerHTML = list.map(ex => `<li>${ex}</li>`).join('');
    }
    if (this.dom.syntaxDetailPitfalls) {
      this.dom.syntaxDetailPitfalls.textContent = struct.commonPitfalls || 'Ensure natural academic collocation and strict clause punctuation.';
    }
    if (this.dom.syntaxDetailDetectorTip) {
      this.dom.syntaxDetailDetectorTip.textContent = struct.detectorTriggers || struct.description;
    }

    this.dom.syntaxDetailModalBackdrop.style.display = 'flex';
    void this.dom.syntaxDetailModalBackdrop.offsetWidth;
    this.dom.syntaxDetailModalBackdrop.classList.add('open');

    if (this.dom.syntaxDetailCloseBtn) {
      this.dom.syntaxDetailCloseBtn.focus();
    }
  }

  stepSyntaxDetailModal(delta) {
    const ordered = this.getVisibleSyntaxKeys();
    if (ordered.length === 0) return;
    const idx = ordered.indexOf(this._activeSyntaxKey);
    const nextIdx = idx === -1 ? 0 : (idx + delta + ordered.length) % ordered.length;
    this.openSyntaxDetailModal(ordered[nextIdx]);
  }

  closeSyntaxDetailModal() {
    if (!this.dom.syntaxDetailModalBackdrop) return;
    this.dom.syntaxDetailModalBackdrop.classList.remove('open');
    setTimeout(() => {
      this.dom.syntaxDetailModalBackdrop.style.display = 'none';
      if (this.dom.essayInput) {
        this.dom.essayInput.focus();
      }
    }, 220);
  }
}

// Bootstrap Application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new FluentEdgeApp();
});
