import React from 'react';
import type { Preview } from '@storybook/react';
import '../src/pages/globals.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    (Story) => (
      <div style={{ minWidth: '375px' }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
