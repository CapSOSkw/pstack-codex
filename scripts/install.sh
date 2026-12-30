#!/usr/bin/env bash
set -euo pipefail
repo_root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
host=${1:-codex}
case "$host" in
  codex|agy) ;;
  *) echo 'Usage: scripts/install.sh [codex|agy]' >&2; exit 2 ;;
esac
command -v "$host" >/dev/null || { echo "$host CLI is required." >&2; exit 1; }
if [[ -n "$(find "$repo_root/plugins/pstack" -name node_modules -print -quit)" ]]; then
  echo 'Move test-only node_modules outside plugins/pstack before installing; it must not enter the plugin cache.' >&2
  exit 1
fi
"$repo_root/scripts/validate.sh"
if [[ "$host" == agy ]]; then
  agy plugin validate "$repo_root/plugins/pstack" --strict
  agy plugin install "$repo_root/plugins/pstack"
  printf '%s\n' 'Start a new AGY session and invoke /pstack:poteto-mode or /pstack:next.'
  exit 0
fi
codex plugin marketplace add "$repo_root"
codex plugin add pstack@capsoskw-pstack
# shellcheck disable=SC2016
printf '%s\n' 'Installed. Start a new Codex task and invoke $pstack:poteto-mode. Model setup is optional via $pstack:setup-pstack.'
