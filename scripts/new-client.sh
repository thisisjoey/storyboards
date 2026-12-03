#!/usr/bin/env bash
# Create a new client folder with an unguessable name and a first version (v1).
#
# Usage:  scripts/new-client.sh "Client Name" ["note for v1"]
# Example: scripts/new-client.sh "Initia Risk" "First draft"

set -euo pipefail
source "$(dirname "$0")/_lib.sh"

name="${1:-}"
note="${2:-First draft}"

if [ -z "$name" ]; then
  echo "Usage: scripts/new-client.sh \"Client Name\" [\"note for v1\"]" >&2
  exit 1
fi

base=$(printf '%s' "$name" | tr '[:upper:]' '[:lower:]' | sed -e 's/[^a-z0-9]\{1,\}/-/g' -e 's/^-//' -e 's/-$//')
[ -n "$base" ] || base="client"
suffix=$(LC_ALL=C tr -dc 'a-z0-9' < /dev/urandom | head -c 12 || true)
slug="$base-$suffix"
mkdir -p "$CLIENTS_DIR"
client_dir="$CLIENTS_DIR/$slug"

if [ -e "$client_dir" ]; then
  echo "Folder $slug already exists, run again." >&2
  exit 1
fi

mkdir -p "$client_dir"
cp "$REPO_ROOT/_template/client/index.html" "$client_dir/index.html"
cp -R "$REPO_ROOT/_template/version" "$client_dir/v1"

sed_inplace "s/^  client: \".*\",/  client: \"$(json_escape "$name" | sed 's/[&/\]/\\&/g')\",/" "$client_dir/v1/storyboard.js"
sed_inplace "s/^  version: \".*\",/  version: \"v1\",/" "$client_dir/v1/storyboard.js"
write_version_meta "$client_dir/v1" "$note"
rebuild_versions "$client_dir" "$name"

echo ""
echo "Created storyboards/$slug"
echo "  Client page:  $SITE_URL/$slug/"
echo "  Version 1:    $SITE_URL/$slug/v1/"
echo ""
echo "Next: edit storyboards/$slug/v1/storyboard.js, drop videos in storyboards/$slug/v1/assets/, then commit and push."
