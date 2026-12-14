#!/usr/bin/env bash
# Local Claude Code development loop for MENTIS. Run from the repo root on your own machine:
#   MAX_ITER=5 tools/loop.sh
# Each iteration: claude -p with LOOP.md → independent gates (build, content audit, source audit if
# content changed, browser tests, upgrade test if index.html changed) → push to mentis-next only if
# everything is green. A red iteration is parked on a loop-failed-* branch and reset; two red
# iterations in a row, a STOP result, or MAX_ITER ends the loop. It never merges and never touches main.
#
# Requirements: Claude Code CLI (`claude`), Node 22+, git, `npm i --no-save playwright@1 && npx playwright install chromium`.
# Permissions (Claude Code headless docs): -p runs in Manual mode and denies anything that would prompt.
# acceptEdits lets Claude edit files; --allowedTools adds exactly the shell commands a round needs
# (node for build/tests/audits, npx playwright, git add/commit). git push is NOT allowed: the script pushes
# only after its own gates pass. --permission-prompts none (Claude Code v2.1.259+) denies, instead of
# waiting on, anything else. Override with CLAUDE_ALLOWED / CLAUDE_EXTRA if your setup needs it.
set -uo pipefail
MAX_ITER="${MAX_ITER:-5}"
CLAUDE_ALLOWED="${CLAUDE_ALLOWED:-Bash(node *),Bash(npx playwright *),Bash(npm i --no-save playwright*),Bash(git add *),Bash(git commit *)}"
CLAUDE_EXTRA="${CLAUDE_EXTRA:-}"
BRANCH=mentis-next
LOG_DIR=".loop-logs"; mkdir -p "$LOG_DIR"
command -v claude >/dev/null || { echo "Claude Code CLI (claude) not found"; exit 1; }
[ -f LOOP.md ] && [ -f AGENTS.md ] || { echo "Run from the mentis repo root"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Working tree is not clean; commit or stash first"; exit 1; }

git fetch -q origin
if git rev-parse -q --verify "origin/$BRANCH" >/dev/null; then git checkout -q -B "$BRANCH" "origin/$BRANCH"; else git checkout -q -B "$BRANCH" origin/main; fi

gates() { # $1 = commit before the iteration
  local base="$1" ok=0 srv
  node build.cjs >/dev/null || { echo "gate: build failed"; return 1; }
  git diff --quiet HEAD -- index.html || { echo "gate: committed index.html is not the build output"; return 1; }
  node tools/validate-content.cjs | tail -3 || return 1
  if ! git diff --quiet "$base" HEAD -- biases.js modules.js SCIENTIFIC_SOURCES.md; then
    node tools/check-links.cjs | grep -v '^  ?' | tail -4 || { echo "gate: source audit failed"; return 1; }
  fi
  node serve.cjs >/dev/null 2>&1 & srv=$!; sleep 1
  MENTIS_BROWSER=chromium node test.cjs || ok=1
  if [ $ok -eq 0 ] && ! git diff --quiet "$base" HEAD -- index.html; then
    if git diff --quiet "$base" HEAD -- sw.js; then echo "gate: index.html changed but sw.js cache key did not"; ok=1; else
      rm -rf .loop-prev && mkdir .loop-prev && for f in index.html sw.js manifest.webmanifest mark.svg; do git show "$base:$f" > ".loop-prev/$f"; done
      MENTIS_PREVIOUS_DIST="$PWD/.loop-prev/" MENTIS_BROWSER=chromium node upgrade.cjs || ok=1; fi
  fi
  kill $srv 2>/dev/null; rm -rf .loop-prev; return $ok
}

fails=0
for i in $(seq 1 "$MAX_ITER"); do
  base=$(git rev-parse HEAD); ts=$(date +%Y%m%d-%H%M%S); log="$LOG_DIR/$ts.log"
  echo "== iteration $i/$MAX_ITER ($ts) =="
  claude -p "$(cat LOOP.md)" --permission-mode acceptEdits --permission-prompts none --allowedTools "$CLAUDE_ALLOWED" $CLAUDE_EXTRA >"$log" 2>&1
  result=$(grep -o 'LOOP-RESULT:.*' "$log" | tail -1)
  echo "${result:-LOOP-RESULT: (missing)}"
  if [[ "$result" == "LOOP-RESULT: STOP"* ]]; then echo "Claude stopped the loop."; git reset -q --hard "$base"; break; fi
  if [ -n "$(git status --porcelain)" ]; then git add -A && git commit -qm "loop: uncommitted changes from iteration $ts"; fi
  if [ "$(git rev-parse HEAD)" = "$base" ]; then echo "No commit produced."; fails=$((fails+1)); else
    if gates "$base"; then git -c push.negotiate=true push -q -u origin "$BRANCH" && echo "pushed $(git log --oneline -1)"; fails=0
    else git branch -q "loop-failed-$ts" && git reset -q --hard "$base"; echo "gates red → parked on loop-failed-$ts"; fails=$((fails+1)); fi
  fi
  [ $fails -ge 2 ] && { echo "Two red iterations in a row; stopping."; break; }
done
echo "Done. Open or update the PR from $BRANCH yourself; this script never merges."
