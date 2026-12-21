// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import type {Meta, StoryObj} from '@storybook/react-vite';
import {Logo} from '../src/Logo';

const meta = {
  title: 'Logos',
  component: Logo,
  parameters: {
    docs: {
      description: {
        component:
          'The OAIX wordmark. Load it by its URL: do not copy the file into a repository. Use `ink` on a light background and `white` on a dark one. Do not recolour, stretch or crop it.',
      },
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** For light backgrounds. */
export const Ink: Story = {args: {variant: 'ink'}};

/** For dark backgrounds. */
export const White: Story = {args: {variant: 'white'}};
