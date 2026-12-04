import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stepper } from '.'

const meta = {
  title: 'Components/Stepper',
  component: Stepper,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'padded',
  },
  args: {
    currentStep: 1,
    totalSteps: 5,
  },
} satisfies Meta<typeof Stepper>

export default meta
export type Story = StoryObj<typeof meta>
export const Step1: Story = { args: { currentStep: 1 } }
export const Step2: Story = { args: { currentStep: 2 } }
export const Step3: Story = { args: { currentStep: 3 } }
export const Step4: Story = { args: { currentStep: 4 } }
export const Step5: Story = { args: { currentStep: 5 } }
