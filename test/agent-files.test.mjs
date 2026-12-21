// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {
  SITE_URL,
  listAssets,
  listStories,
  renderLlmsTxt,
  renderLlmsFull,
  renderMcpManifest,
  writeAgentFiles,
} from '../scripts/build-agent-files.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const template = fs.readFileSync(path.join(publicDir, 'templates/README.md'), 'utf8');
const index = {
  entries: {
    'logos--docs': {id: 'logos--docs', title: 'Logos', name: 'Docs', type: 'docs'},
    'logos--ink': {id: 'logos--ink', title: 'Logos', name: 'Ink', type: 'story'},
  },
};

test('every published file is listed with a URL, a type and a purpose', () => {
  const assets = listAssets(publicDir);
  assert.deepEqual(
    assets.map((asset) => asset.path),
    ['social-card.png', 'templates/README.md', 'tokens.json', 'v1/favicon.png', 'v1/oaix-logo-ink.svg', 'v1/oaix-logo-white.svg'],
  );
  for (const asset of assets) {
    assert.equal(asset.url, `${SITE_URL}/${asset.path}`);
    assert.ok(asset.bytes > 0 && asset.mimeType && asset.description);
    assert.equal(asset.immutable, asset.path.startsWith('v1/'));
  }
});

test('a file with no description fails', () => {
  assert.throws(() => listAssets(publicDir, {}), /has no description/);
});

test('stories and pages get the URL Storybook serves them at', () => {
  assert.deepEqual(
    listStories(index).map((story) => story.url),
    [`${SITE_URL}/?path=/docs/logos--docs`, `${SITE_URL}/?path=/story/logos--ink`],
  );
});

test('llms.txt links every file, every page and every agent file', () => {
  const assets = listAssets(publicDir);
  const text = renderLlmsTxt({assets, stories: listStories(index)});
  assert.match(text, /^# OAIX Collab design\n/);
  for (const asset of assets) assert.ok(text.includes(`(${asset.url})`), asset.path);
  for (const file of ['llms-full.txt', 'assets.json', 'mcp.json', 'manifests/components.json']) {
    assert.ok(text.includes(`${SITE_URL}/${file}`), file);
  }
  assert.match(text, /not a Model Context Protocol server/);
});

test('llms-full.txt carries the template and the tokens whole', () => {
  const tokens = fs.readFileSync(path.join(publicDir, 'tokens.json'), 'utf8');
  const text = renderLlmsFull({assets: listAssets(publicDir), stories: [], readme: template, tokens});
  assert.ok(text.includes(template.trimEnd()));
  assert.ok(text.includes(tokens.trimEnd()));
});

test('mcp.json lists each file as a resource', () => {
  const manifest = JSON.parse(renderMcpManifest(listAssets(publicDir)));
  assert.equal(manifest.resources.length, 6);
  for (const resource of manifest.resources) {
    assert.ok(resource.uri.startsWith(SITE_URL) && resource.name && resource.mimeType && resource.description);
  }
});

test('the agent files are written into a build', () => {
  const build = fs.mkdtempSync(path.join(os.tmpdir(), 'design-build-'));
  fs.mkdirSync(path.join(build, 'manifests'));
  fs.writeFileSync(path.join(build, 'index.json'), JSON.stringify(index));
  fs.writeFileSync(path.join(build, 'manifests/components.json'), '{}');
  fs.writeFileSync(path.join(build, 'manifests/docs.json'), '{}');
  assert.deepEqual(writeAgentFiles(build, publicDir), ['llms.txt', 'llms-full.txt', 'assets.json', 'mcp.json']);
  assert.equal(JSON.parse(fs.readFileSync(path.join(build, 'assets.json'), 'utf8')).assets.length, 6);
});

test('a build without the Storybook manifests fails', () => {
  const build = fs.mkdtempSync(path.join(os.tmpdir(), 'design-build-'));
  fs.writeFileSync(path.join(build, 'index.json'), JSON.stringify(index));
  assert.throws(() => writeAgentFiles(build, publicDir), /missing from the build/);
});

test('the template has every section of the standard, in order, and one title', () => {
  const headings = [...template.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  assert.deepEqual(headings, [
    'Overview',
    'Install',
    'Getting Started',
    'Repository Layout',
    'Development',
    'Releasing',
    'Support',
    'License',
  ]);
  assert.equal([...template.matchAll(/^# /gm)].length, 1);
});

test('every image the template shows is a published, versioned file', () => {
  const sources = [...template.matchAll(/(?:src|srcset)="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(sources.length, 2);
  for (const source of sources) {
    assert.ok(source.startsWith(`${SITE_URL}/v1/`), `${source} loads from this site`);
    assert.ok(fs.existsSync(path.join(publicDir, source.slice(SITE_URL.length + 1))), `${source} exists`);
  }
});

test('the components and the script agree on the site URL', () => {
  const site = fs.readFileSync(path.join(root, 'src/site.ts'), 'utf8');
  assert.ok(site.includes(`export const SITE_URL = '${SITE_URL}';`));
});

test('this repository README follows its own template', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.ok(readme.includes(`${SITE_URL}/v1/oaix-logo-ink.svg`));
  assert.ok(!/src="\.?\/?(\.github|public|static)\//.test(readme), 'images load by URL, not from the repository');
});
