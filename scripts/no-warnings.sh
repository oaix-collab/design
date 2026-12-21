#!/usr/bin/env bash
# Copyright (c) 2026 OAIX Collab contributors
# SPDX-License-Identifier: MIT
#
# Run a command and fail if it printed a warning. A warning that is left in
# the output hides the next one, so the build and the tests print none.
#
#   bash scripts/no-warnings.sh yarn test
set -uo pipefail

log="$(mktemp)"
trap 'rm -f "$log"' EXIT

"$@" 2>&1 | tee "$log"
status="${PIPESTATUS[0]}"
if [[ "$status" -ne 0 ]]; then
  exit "$status"
fi

# Strip colour codes, then look for anything Node, Yarn, TypeScript or
# Docusaurus reports as a warning or a deprecation. Test names are skipped:
# node's test reporter starts those lines with a mark.
if sed $'s/\x1b\\[[0-9;]*m//g' "$log" | grep -vE '^[[:space:]]*(✔|✖|﹣|▶|ℹ)' \
  | grep -inE '\[WARNING\]|\bwarn(ing)?\b|deprecat|\(node:[0-9]+\)|YN00(02|60|86)' >&2; then
  echo >&2
  echo "'$*' printed the warning(s) above. Fix the cause: do not filter the line out." >&2
  exit 1
fi
echo "'$*' printed no warnings."
