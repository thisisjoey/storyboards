#!/usr/bin/env bash
# Rebuild versions.json for one client (or all clients) after adding, deleting or
# renaming version folders by hand.
#
# Usage:  scripts/rebuild-index.sh [client-folder]

set -euo pipefail
source "$(dirname "$0")/_lib.sh"

rebuild_one() {
  local dir="${1%/}" name
  name=$(client_name_of "$dir")
  [ -n "$name" ] || name="$(basename "$dir")"
  rebuild_versions "$dir" "$name"
  echo "Rebuilt $(basename "$dir")/versions.json"
}

if [ -n "${1:-}" ]; then
  rebuild_one "$REPO_ROOT/${1%/}"
else
  for dir in "$REPO_ROOT"/*/; do
    case "$(basename "$dir")" in _template|scripts) continue ;; esac
    [ -f "$dir/index.html" ] && rebuild_one "$dir"
  done
fi
