# Instructions for coding agents

This repository publishes the OAIX Collab logos, colour tokens and README
template as a Storybook on GitHub Pages: https://oaix-collab.github.io/design/

The organization's rules are in the handbook, `oaix-collab/handbook`. Read its
`AGENTS.md` first. This file adds what is particular to this repository.

## Rules you must not break

1. **This repository is public. It is the only public one.** Put nothing
   private in it: no names of people or projects, no internal links, no
   secrets. Never change its visibility.
2. **Never change or remove a file under `public/v<number>/`.** READMEs across
   the organization load those files by URL. Add a new file, or add `v2/`.
   `scripts/check-assets.sh` fails a change that breaks this. Do not weaken it.
3. **Every commit is signed, and changes reach `main` by pull request.**
4. **Every file in `public/` needs a line in `DESCRIPTIONS`** in
   `scripts/build-agent-files.mjs`. The build fails without one.

## Why the workflows differ from other repositories

A public repository cannot load an action from the private
`oaix-collab/gh-actions`. So `.github/workflows/rules.yml` checks the commit
and branch rules itself, and `.github/actions/node-setup` is a local copy of
the Node setup. Keep both in step with `gh-actions`.

## Where things are

| To | Edit |
| --- | --- |
| Change the README template | `public/templates/README.md`. The test checks its sections against the handbook's standard |
| Add an image | `public/v1/`, then `DESCRIPTIONS`, then a story in `stories/` |
| Change a token | `public/tokens.json`. Keep it equal to `src/css/custom.css` in `oaix-collab/docusaurus-theme` |
| Change what agents read | `scripts/build-agent-files.mjs` |

## Commands

Run `just test` before you say work is done, and report what it printed.
`just storybook` serves the Storybook with an MCP server at
`http://localhost:6006/mcp`. The published site has no MCP server: it is
static files.
