# Copyright (c) 2026 OAIX Collab contributors
# SPDX-License-Identifier: MIT

default:
    @just --list

# Install the pinned dependencies.
install:
    yarn install --immutable

# Type-check, and check that no published image changed.
lint: install
    yarn exec tsc --noEmit
    scripts/check-assets.sh

# There is no formatter yet. The recipe exists so every project has the same commands.
fmt:
    @echo "Nothing to format."

# Run the unit tests.
unit: install
    bash scripts/no-warnings.sh yarn test

# Build the Storybook and the agent files into dist/. A warning fails the build.
build: install
    bash scripts/no-warnings.sh yarn build

# Everything CI runs.
test: lint unit build

# Serve the Storybook at http://localhost:6006, with an MCP server at /mcp.
storybook: install
    yarn storybook
