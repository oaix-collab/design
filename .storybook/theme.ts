// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import {create} from 'storybook/theming/create';

// The OAIX look for the documentation pages.
// The values are the light tokens in public/tokens.json.
export const oaixTheme = create({
  base: 'light',
  brandTitle: 'OAIX Collab design',
  brandUrl: 'https://oregonaix.com/',
  brandImage: 'v1/oaix-logo-ink.svg',
  brandTarget: '_blank',

  fontBase: 'Archivo, system-ui, sans-serif',
  fontCode: "'DM Mono', ui-monospace, monospace",

  colorPrimary: '#0b6a5f',
  colorSecondary: '#0b6a5f',

  appBg: '#f1efe9',
  appContentBg: '#faf8f5',
  appPreviewBg: '#faf8f5',
  appBorderColor: '#c9c5ba',
  appBorderRadius: 8,

  textColor: '#0a1315',
  textInverseColor: '#faf8f5',
  textMutedColor: '#3f535a',

  barBg: '#faf8f5',
  barTextColor: '#3f535a',
  barSelectedColor: '#0b6a5f',
  barHoverColor: '#0b6a5f',

  inputBg: '#ffffff',
  inputBorder: '#657a81',
  inputTextColor: '#0a1315',
  inputBorderRadius: 6,
});

// Storybook's own frame. The sidebar and the toolbar take the ink ground of
// the navbar on oregonaix.com, as the docs sites do. The page inside stays
// paper. Text on ink: #d5dadb is 13.2:1, mint is 12.9:1.
export const oaixFrameTheme = create({
  base: 'dark',
  brandTitle: 'OAIX Collab design',
  brandUrl: 'https://oregonaix.com/',
  brandImage: 'v1/oaix-logo-white.svg',
  brandTarget: '_blank',

  fontBase: 'Archivo, system-ui, sans-serif',
  fontCode: "'DM Mono', ui-monospace, monospace",

  colorPrimary: '#3df0d5',
  colorSecondary: '#3df0d5',

  appBg: '#0a1315',
  appContentBg: '#faf8f5',
  appPreviewBg: '#faf8f5',
  appBorderColor: '#2b3a3e',
  appBorderRadius: 8,

  textColor: '#d5dadb',
  textInverseColor: '#0a1315',
  textMutedColor: '#9aa8ac',

  barBg: '#0a1315',
  barTextColor: '#d5dadb',
  barSelectedColor: '#3df0d5',
  barHoverColor: '#3df0d5',

  inputBg: '#ffffff',
  inputBorder: '#657a81',
  inputTextColor: '#0a1315',
  inputBorderRadius: 6,
});
