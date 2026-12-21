// Copyright (c) 2026 OAIX Collab contributors
// SPDX-License-Identifier: MIT
import type {Meta, StoryObj} from '@storybook/react-vite';
import {ReadmeTemplate} from '../src/ReadmeTemplate';

const meta = {
  title: 'README template',
  component: ReadmeTemplate,
  parameters: {
    docs: {
      description: {
        component:
          'The README every OAIX Collab project starts from. Type the project name below, then copy the file. Replace every piece of text in capitals before you commit it. The format is described in the handbook, under "Project README".',
      },
    },
  },
} satisfies Meta<typeof ReadmeTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The template as it is published, with nothing filled in. */
export const Template: Story = {};

/** The template with a project name and a year filled in. */
export const FilledIn: Story = {args: {projectName: 'my-project', year: 2026}};
