#!/usr/bin/env bash
# Copyright (c) 2026 OAIX Collab contributors
# SPDX-License-Identifier: MIT
#
# A file under public/v<number>/ is never changed or removed once it is on
# main: READMEs across the organization load it by URL. This fails when the
# working tree changes or removes one.
#
#   scripts/check-assets.sh [base ref]    default: origin/main
set -euo pipefail

base="${1:-origin/main}"

if ! git rev-parse --verify --quiet "$base" >/dev/null; then
  echo "No $base to compare with. Nothing is published yet, so nothing can break."
  exit 0
fi

failed=0
while IFS=$'\t' read -r status file; do
  [[ -z "$status" ]] && continue
  if [[ "$status" != A ]]; then
    echo "FAIL: $file is published and must not be changed or removed (git status $status). Add a new file, or a new version folder."
    failed=1
  fi
done < <(git diff --name-status --no-renames "$base" -- 'public/v[0-9]*/')

if [[ "$failed" -ne 0 ]]; then
  exit 1
fi
echo "Published images are unchanged."
