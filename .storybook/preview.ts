// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import type {Preview} from '@storybook/react-vite';
import '../src/styles.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    options: {
      storySort: {order: ['Start here', 'README template', 'Logos', 'Colours']},
    },
  },
};

export default preview;
