#!/usr/bin/env bash
# Shared helpers for the storyboard scripts. Works with macOS bash 3.2.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIENTS_DIR="$REPO_ROOT/storyboards"     # every client folder lives in here
SITE_URL="https://storyboard.hollyfilms.com/storyboards"

# Make text safe to drop inside a JSON/JS string: no backslashes, double quotes become single quotes.
json_escape() {
  printf '%s' "$1" | tr -d '\\\r\n' | tr '"' "'"
}

# Replace a line in a file without relying on GNU or BSD specific `sed -i`
sed_inplace() {
  local expr="$1" file="$2"
  sed -e "$expr" "$file" > "$file.tmp" && mv "$file.tmp" "$file"
}

write_version_meta() {
  local dir="$1" note="$2"
  printf '{"date": "%s", "note": "%s"}\n' "$(date +%Y-%m-%d)" "$(json_escape "$note")" > "$dir/version.json"
}

read_meta_field() {
  local file="$1" field="$2"
  [ -f "$file" ] || return 0
  sed -n "s/.*\"$field\": *\"\([^\"]*\)\".*/\1/p" "$file" | head -n 1
}

# Rebuild <client>/versions.json from the vN folders inside it.
rebuild_versions() {
  local client_dir="$1" client_name="$2"
  local out="$client_dir/versions.json"
  local nums first=1 n date note

  nums=$(ls -d "$client_dir"/v[0-9]* 2>/dev/null | sed 's#.*/v##' | grep -E '^[0-9]+$' | sort -n)

  {
    printf '{\n  "client": "%s",\n  "versions": [\n' "$(json_escape "$client_name")"
    for n in $nums; do
      date=$(read_meta_field "$client_dir/v$n/version.json" date)
      note=$(read_meta_field "$client_dir/v$n/version.json" note)
      [ $first -eq 1 ] || printf ',\n'
      first=0
      printf '    {"id": "v%s", "date": "%s", "note": "%s"}' "$n" "$date" "$note"
    done
    printf '\n  ]\n}\n'
  } > "$out"
}

client_name_of() {
  read_meta_field "$1/versions.json" client
}

latest_version_num() {
  ls -d "$1"/v[0-9]* 2>/dev/null | sed 's#.*/v##' | grep -E '^[0-9]+$' | sort -n | tail -n 1
}

# Accept "acme-xxx", "acme-xxx/" or "storyboards/acme-xxx" and print the bare folder name
client_folder_name() {
  local c="${1%/}"
  c="${c#storyboards/}"
  printf '%s' "$c"
}
