import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": process.env.STORY
    ? [`../src/Components/${process.env.STORY}/*.stories.tsx`]
    : [
        "../src/**/*.mdx",
        "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
      ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite"
});