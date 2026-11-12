# Build script to regenerate js/bundle.js from modular source files

$vocabContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/vocabulary.js", [System.Text.Encoding]::UTF8)
$topicsContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/topics.js", [System.Text.Encoding]::UTF8)
$evaluatorContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/modules/evaluator.js", [System.Text.Encoding]::UTF8)
$speechContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/modules/speech.js", [System.Text.Encoding]::UTF8)

# Stage 4: Communication Lab data & modules
$commDiscussionsContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/communication/discussions.js", [System.Text.Encoding]::UTF8)
$commProfessionalContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/communication/professional.js", [System.Text.Encoding]::UTF8)
$commExplanationsContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/communication/explanations.js", [System.Text.Encoding]::UTF8)
$commSpontaneousContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/communication/spontaneous.js", [System.Text.Encoding]::UTF8)
$commPersuasionContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/data/communication/persuasion.js", [System.Text.Encoding]::UTF8)
$commEvaluatorContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/modules/communication-evaluator.js", [System.Text.Encoding]::UTF8)
$commSessionContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/modules/communication-session.js", [System.Text.Encoding]::UTF8)
$commProgressContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/modules/communication-progress.js", [System.Text.Encoding]::UTF8)
$commUiContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/modules/communication.js", [System.Text.Encoding]::UTF8)

$appContent = [System.IO.File]::ReadAllText("$PSScriptRoot/js/app.js", [System.Text.Encoding]::UTF8)

# Phase 1: The Kokoro Web Worker (js/workers/kokoro-worker.js) is kept as a
# SEPARATE file and is NOT inlined into bundle.js. Web Workers must be loaded
# from a real URL and cannot be eval'd from a blob in all browsers.
# The worker file is served directly by the HTTP server at ./js/workers/kokoro-worker.js
# When running from file://, the Worker will fail gracefully and fall back to
# the legacy main-thread Kokoro path already present in bundle.js.

# 1. Vocabulary Lexicon
$vocabClean = $vocabContent -replace '(?m)^\s*export\s+const\s+', 'const '
$vocabClean = $vocabClean -replace '(?m)^\s*export\s+function\s+', 'function '

# 2. Topics
$topicsClean = $topicsContent -replace '(?m)^\s*export\s+const\s+', 'const '
$topicsClean = $topicsClean -replace '(?m)^\s*export\s+function\s+', 'function '

# 3. Evaluator
$evaluatorClean = $evaluatorContent -replace '(?m)^\s*import\s+[^;]+;\s*\r?\n', ''
$evaluatorClean = $evaluatorClean -replace '(?m)^\s*export\s+const\s+', 'const '
$evaluatorClean = $evaluatorClean -replace '(?m)^\s*export\s+function\s+', 'function '

# 4. Speech
$speechClean = $speechContent -replace '(?m)^\s*export\s+class\s+', 'class '
$speechClean = $speechClean -replace '(?m)^\s*export\s+function\s+', 'function '
$speechClean = $speechClean -replace '(?m)^\s*export\s*\{[^}]+\};\s*\r?\n', ''

function Strip-ModuleSyntax($content) {
  $clean = $content -replace '(?m)^\s*import\s+[^;]+;\s*\r?\n', ''
  $clean = $clean -replace '(?m)^\s*export\s+const\s+', 'const '
  $clean = $clean -replace '(?m)^\s*export\s+let\s+', 'let '
  $clean = $clean -replace '(?m)^\s*export\s+function\s+', 'function '
  $clean = $clean -replace '(?m)^\s*export\s+class\s+', 'class '
  $clean = $clean -replace '(?m)^\s*export\s*\{[^}]+\};\s*\r?\n', ''
  return $clean
}

# 4b. Communication Lab Modules & Scenarios
$commDiscussionsClean = Strip-ModuleSyntax $commDiscussionsContent
$commProfessionalClean = Strip-ModuleSyntax $commProfessionalContent
$commExplanationsClean = Strip-ModuleSyntax $commExplanationsContent
$commSpontaneousClean = Strip-ModuleSyntax $commSpontaneousContent
$commPersuasionClean = Strip-ModuleSyntax $commPersuasionContent
$commEvaluatorClean = Strip-ModuleSyntax $commEvaluatorContent
$commSessionClean = Strip-ModuleSyntax $commSessionContent
$commProgressClean = Strip-ModuleSyntax $commProgressContent
$commUiClean = Strip-ModuleSyntax $commUiContent

# 5. App
$appClean = Strip-ModuleSyntax $appContent
$appClean = $appClean -replace '(?s)// Bootstrap Application on DOM ready.*$', ''

$bundle = @"
/**
 * FluentEdge: C1–C2 English Training - Standalone Unified Bundle
 * Works directly on file:// as well as localhost http://
 */

(function() {
  'use strict';

  // ==========================================
  // 1. VOCABULARY LEXICON (2,100+ C1/C2 WORDS)
  // ==========================================
$vocabClean

  // ==========================================
  // 2. TOPICS & CEFR DATA
  // ==========================================
$topicsClean

  // ==========================================
  // 3. C1/C2 EVALUATOR ENGINE
  // ==========================================
$evaluatorClean

  // ==========================================
  // 4. SPEECH & PRONUNCIATION ENGINE
  // ==========================================
$speechClean

  // ==========================================
  // 5. COMMUNICATION LAB (STAGE 4)
  // ==========================================
$commDiscussionsClean

$commProfessionalClean

$commExplanationsClean

$commSpontaneousClean

$commPersuasionClean

$commEvaluatorClean

$commSessionClean

$commProgressClean

$commUiClean

  // ==========================================
  // 6. MAIN APP LOGIC
  // ==========================================
$appClean

  // Bootstrap Application on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    window.app = new FluentEdgeApp();
  });
})();
"@

[System.IO.File]::WriteAllText("$PSScriptRoot/js/bundle.js", $bundle, [System.Text.Encoding]::UTF8)
Write-Host "bundle.js successfully built! Total size: $([System.IO.FileInfo]::new("$PSScriptRoot/js/bundle.js").Length) bytes." -ForegroundColor Green
