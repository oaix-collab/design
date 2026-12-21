// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import type {StorybookConfig} from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  // addon-mcp serves a Model Context Protocol server at /mcp while Storybook
  // runs (`just storybook`). The published site is static files and cannot.
  addons: ['@storybook/addon-docs', '@storybook/addon-mcp'],
  framework: {name: '@storybook/react-vite', options: {}},
  // Everything in public/ is published as it is. public/v1/ holds the images
  // that READMEs load by URL.
  staticDirs: ['../public'],
  // Writes manifests/components.json and manifests/docs.json into the build,
  // for agents that read the published site.
  features: {componentsManifest: true},
  // The order of the pages in the sidebar. Storybook 11 reads it here, not
  // from preview.ts.
  storySorts: [{order: ['Start here', 'README template', 'Logos', 'Colours']}],
  core: {disableTelemetry: true},
  // Storybook's own preview bundle is 1.2 MB and is not ours to split. Vite's
  // size notice starts at 500 kB, so the budget is set above the bundle: the
  // build prints nothing today and speaks up if the bundle grows past it.
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    build: {...viteConfig.build, chunkSizeWarningLimit: 1300},
  }),
};

export default config;
