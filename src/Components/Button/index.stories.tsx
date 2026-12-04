import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '.'

const meta = {
  title: 'Components/Button',
  component: Button,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'padded',
  },
  args: {
    label: '次へ進む',
  },
} satisfies Meta<typeof Button>

export default meta
export type Story = StoryObj<typeof meta>
export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Neutral: Story = { args: { variant: 'neutral' } }
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = { args: { isLoading: true } }
