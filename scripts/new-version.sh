#!/usr/bin/env bash
# Add the next version (v2, v3, ...) to a client, starting from a copy of the latest one.
# Assets are NOT copied by default, to keep the repo small. Add --with-assets to copy them.
#
# Usage:  scripts/new-version.sh <client-folder> ["note"] [--with-assets]
# Example: scripts/new-version.sh initia-risk-k7f3x9q2 "Revised after feedback"

set -euo pipefail
source "$(dirname "$0")/_lib.sh"

client="${1:-}"
note="${2:-}"
with_assets="${3:-}"
if [ "$note" = "--with-assets" ]; then with_assets="--with-assets"; note=""; fi

client=$(client_folder_name "$client")
client_dir="$CLIENTS_DIR/$client"

if [ -z "$client" ] || [ ! -d "$client_dir" ]; then
  echo "Usage: scripts/new-version.sh <client-folder> [\"note\"] [--with-assets]" >&2
  echo "Client folders:" >&2
  ls -d "$CLIENTS_DIR"/*/ 2>/dev/null | sed "s#$CLIENTS_DIR/##; s#/\$##" | sed 's/^/  /' >&2
  exit 1
fi

last=$(latest_version_num "$client_dir")
if [ -z "$last" ]; then
  src="$REPO_ROOT/_template/version"; next=1
else
  src="$client_dir/v$last"; next=$((last + 1))
fi
dest="$client_dir/v$next"

mkdir -p "$dest"
for item in "$src"/* "$src"/.[!.]*; do
  [ -e "$item" ] || continue
  [ "$(basename "$item")" = "assets" ] && continue
  cp -R "$item" "$dest/"
done

mkdir -p "$dest/assets"
if [ "$with_assets" = "--with-assets" ] && [ -d "$src/assets" ]; then
  cp -R "$src/assets/." "$dest/assets/"
else
  : > "$dest/assets/.gitkeep"
fi

if [ -f "$dest/storyboard.js" ]; then
  sed_inplace "s/^  version: \".*\",/  version: \"v$next\",/" "$dest/storyboard.js"
fi

write_version_meta "$dest" "$note"
name=$(client_name_of "$client_dir")
[ -n "$name" ] || name="$client"
rebuild_versions "$client_dir" "$name"

echo ""
echo "Created storyboards/$client/v$next (copied from ${src#$REPO_ROOT/})"
echo "  $SITE_URL/$client/v$next/"
if [ "$with_assets" != "--with-assets" ]; then
  echo "  Assets were not copied. Reuse old ones with paths like ../v$last/assets/01.mp4, or add new files to v$next/assets/."
fi
