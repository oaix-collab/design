// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import {create} from 'storybook/theming/create';

// The OAIX look for Storybook's own frame and for its documentation pages.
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
