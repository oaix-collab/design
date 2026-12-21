<div align="center">
<a href="https://oregonaix.com/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://oaix-collab.github.io/design/v1/oaix-logo-white.svg">
    <img src="https://oaix-collab.github.io/design/v1/oaix-logo-ink.svg" alt="OAIX Logo" width="140" style="margin-bottom: 0.5em;"/>
  </picture>
</a>
</div>

<div align="center">

# design

The OAIX Collab logos, colours and README template, published as a Storybook.

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

</div>

## Overview

Every OAIX Collab project shows the same logo and starts from the same README.
This repository publishes both, with the colour tokens, as a Storybook on
GitHub Pages: https://oaix-collab.github.io/design/

Use design for:

- The README template: copy it from the Storybook, or fetch it with one command
- The logos: load them by URL, so no project keeps its own copy
- The colour and font tokens, as a page and as `tokens.json`

This is the organization's one public repository. A README in a private
repository can only show an image that anyone can fetch, so the images have to
be public. Nothing private belongs here.

## Install

There is nothing to install. To start a project's README:

```bash
curl -fsSL https://oaix-collab.github.io/design/templates/README.md -o README.md
```

Then replace every piece of text in capitals.

## Getting Started

To use the logo in a page or a README, load it by its URL:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://oaix-collab.github.io/design/v1/oaix-logo-white.svg">
  <img src="https://oaix-collab.github.io/design/v1/oaix-logo-ink.svg" alt="OAIX Logo" width="140"/>
</picture>
```

A file under `v1/` is never changed or removed once it is published. A new
design gets `v2/`, and the old URLs keep working.

## For agents and language models

The published site carries files made for agents:

| Path | What it is |
| --- | --- |
| `llms.txt` | what the site holds, with a link to each file |
| `llms-full.txt` | the same, with the README template and the tokens in full |
| `assets.json` | every published file: its URL, its type, its size and its purpose |
| `mcp.json` | the files as a list of resources, shaped like an MCP `resources/list` result |
| `manifests/components.json` | Storybook's manifest of the components and their stories |
| `manifests/docs.json` | Storybook's manifest of the documentation pages |

The published site is static files. It is not a Model Context Protocol server.
`just storybook` serves one at `http://localhost:6006/mcp`, from
`@storybook/addon-mcp`.

## Repository Layout

| Path | Contents |
| --- | --- |
| `public/v1/` | The images READMEs load. Never changed once published |
| `public/templates/` | The README template |
| `public/tokens.json` | The colour and font tokens |
| `public/social-card.png` | The link preview image. Drawn by `renderSocialCardPng` in `oaix-collab/docusaurus-theme` |
| `src/` | The components the stories show |
| `stories/` | The Storybook pages |
| `scripts/` | The agent files, and the check that no published image changed |
| `test/` | Tests for the template and the agent files |

## Development

```bash
just lint       # type-check, and check that no published image changed
just unit       # the tests
just build      # the Storybook and the agent files, into dist/
just test       # every check, as CI runs them
just storybook  # serve at http://localhost:6006
```

Node 26 or later, with Yarn pinned by `packageManager`.

## Releasing

There are no versions. A merge to `main` publishes the site. Because a
published image never changes, a merge cannot break a README that exists.

## Support

- Issues: https://github.com/oaix-collab/design/issues
- Maintainer: `jamesbeedy`

## License

Copyright &copy; 2026 OAIX Collab contributors

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
