// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import type {Meta, StoryObj} from '@storybook/react-vite';
import {Palette} from '../src/Palette';

const meta = {
  title: 'Colours',
  component: Palette,
  parameters: {
    docs: {
      description: {
        component:
          'The colour tokens, taken from `@oaix-collab/docusaurus-theme`. The same values are published as `tokens.json`. Write against a token, not a literal colour, or the rule will not follow dark mode.',
      },
    },
  },
} satisfies Meta<typeof Palette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {args: {mode: 'light'}};

export const Dark: Story = {args: {mode: 'dark'}};
