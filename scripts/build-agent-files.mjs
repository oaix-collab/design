#!/usr/bin/env node
// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
//
// Write the files that agents and language models read into a built Storybook:
// llms.txt, llms-full.txt, assets.json and mcp.json.
//
//   node scripts/build-agent-files.mjs <build directory>
//
// The published site is static files. It cannot answer Model Context Protocol
// calls, so mcp.json is a list of resources in the shape of a `resources/list`
// result, for a client that reads files.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const SITE_URL = 'https://oaix-collab.github.io/design';

/** What each published file is for. A file in public/ with no entry fails the build. */
export const DESCRIPTIONS = {
  'v1/oaix-logo-ink.svg': 'The OAIX wordmark in ink, for light backgrounds.',
  'v1/oaix-logo-white.svg': 'The OAIX wordmark in white, for dark backgrounds.',
  'v1/favicon.png': 'The OAIX favicon.',
  'templates/README.md': 'The README every OAIX Collab project starts from. Its images load from this site.',
  'social-card.png': 'The image a chat or a social site shows for a link to this site. 1200 by 630.',
  'tokens.json': 'The OAIX colour and font tokens, in light and in dark mode.',
};

const MIME_TYPES = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown',
  '.json': 'application/json',
  '.txt': 'text/plain',
};

const AGENT_FILES = [
  ['llms.txt', 'What this site holds, with a link to each file.'],
  ['llms-full.txt', 'The same, with the README template and the tokens in full.'],
  ['assets.json', 'Every published file: its URL, its type, its size and what it is for.'],
  ['mcp.json', 'The published files as a list of resources, in the shape of a Model Context Protocol resources/list result.'],
  ['manifests/components.json', "Storybook's manifest of the components and their stories."],
  ['manifests/docs.json', "Storybook's manifest of the documentation pages."],
];

function walk(dir, base = dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full, base);
    return entry.name.startsWith('.') ? [] : [path.relative(base, full).split(path.sep).join('/')];
  });
}

/** Every file in `publicDir`, with its public URL, type, size and purpose. */
export function listAssets(publicDir, descriptions = DESCRIPTIONS) {
  return walk(publicDir)
    .sort()
    .map((file) => {
      const description = descriptions[file];
      if (!description) {
        throw new Error(`public/${file} has no description. Add one to DESCRIPTIONS in scripts/build-agent-files.mjs.`);
      }
      const mimeType = MIME_TYPES[path.extname(file)];
      if (!mimeType) throw new Error(`public/${file} has a file type this script does not know.`);
      return {
        path: file,
        url: `${SITE_URL}/${file}`,
        mimeType,
        bytes: fs.statSync(path.join(publicDir, file)).size,
        immutable: /^v\d+\//.test(file),
        description,
      };
    });
}

/** The pages and stories in Storybook's index, with the URL of each. */
export function listStories(index) {
  return Object.values(index.entries).map((entry) => ({
    id: entry.id,
    title: entry.title,
    name: entry.name,
    type: entry.type,
    url: `${SITE_URL}/?path=/${entry.type === 'docs' ? 'docs' : 'story'}/${entry.id}`,
  }));
}

const header = [
  '# OAIX Collab design',
  '',
  '> The logos, colours and README template that every OAIX Collab project uses, published as a Storybook. Load an image by its URL. Do not copy it into a repository.',
  '',
  'A file under `v1/` is never changed or removed once it is published. This site is static files: it is not a Model Context Protocol server.',
  '',
];

export function renderLlmsTxt({assets, stories}) {
  return [
    ...header,
    '## Files',
    '',
    ...assets.map((asset) => `- [${asset.path}](${asset.url}): ${asset.description}`),
    '',
    '## Pages',
    '',
    ...stories.map((story) => `- [${story.title}: ${story.name}](${story.url})`),
    '',
    '## For agents',
    '',
    ...AGENT_FILES.map(([file, description]) => `- [${file}](${SITE_URL}/${file}): ${description}`),
    '',
  ].join('\n');
}

export function renderLlmsFull({assets, stories, readme, tokens}) {
  return [
    renderLlmsTxt({assets, stories}),
    '## The README template, in full',
    '',
    `Source: ${SITE_URL}/templates/README.md`,
    '',
    '````markdown',
    readme.trimEnd(),
    '````',
    '',
    '## The tokens, in full',
    '',
    `Source: ${SITE_URL}/tokens.json`,
    '',
    '```json',
    tokens.trimEnd(),
    '```',
    '',
  ].join('\n');
}

export function renderAssetsJson(assets) {
  return JSON.stringify({site: SITE_URL, assets}, null, 2) + '\n';
}

export function renderMcpManifest(assets) {
  return (
    JSON.stringify(
      {
        name: 'oaix-collab-design',
        description:
          'OAIX Collab logos, tokens and README template. A static list of resources, not a running Model Context Protocol server.',
        resources: assets.map((asset) => ({
          uri: asset.url,
          name: asset.path,
          description: asset.description,
          mimeType: asset.mimeType,
        })),
      },
      null,
      2,
    ) + '\n'
  );
}

/** Write the agent files into `buildDir`. Returns the names of the files written. */
export function writeAgentFiles(buildDir, publicDir) {
  const assets = listAssets(publicDir);
  const stories = listStories(JSON.parse(fs.readFileSync(path.join(buildDir, 'index.json'), 'utf8')));
  for (const [file] of AGENT_FILES.filter(([name]) => name.startsWith('manifests/'))) {
    if (!fs.existsSync(path.join(buildDir, file))) {
      throw new Error(`${file} is missing from the build. Check features.componentsManifest in .storybook/main.ts.`);
    }
  }
  const files = {
    'llms.txt': renderLlmsTxt({assets, stories}),
    'llms-full.txt': renderLlmsFull({
      assets,
      stories,
      readme: fs.readFileSync(path.join(publicDir, 'templates/README.md'), 'utf8'),
      tokens: fs.readFileSync(path.join(publicDir, 'tokens.json'), 'utf8'),
    }),
    'assets.json': renderAssetsJson(assets),
    'mcp.json': renderMcpManifest(assets),
  };
  for (const [file, content] of Object.entries(files)) fs.writeFileSync(path.join(buildDir, file), content);
  return Object.keys(files);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const buildDir = process.argv[2];
  if (!buildDir) {
    console.error('Usage: node scripts/build-agent-files.mjs <build directory>');
    process.exit(2);
  }
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const written = writeAgentFiles(path.resolve(buildDir), path.join(root, 'public'));
  console.log(`Agent files: ${written.join(', ')}`);
}
