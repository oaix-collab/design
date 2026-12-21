// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import type {Preview} from '@storybook/react-vite';
import {oaixTheme} from './theme';
import '../src/styles.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    // The documentation pages.
    docs: {theme: oaixTheme},
  },
};

export default preview;
