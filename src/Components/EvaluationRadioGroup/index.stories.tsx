import type { Meta, StoryObj } from '@storybook/react-vite'
import { useForm } from 'react-hook-form'
import { EvaluationRadioGroup } from '.'
import { EVALUATION_OPTIONS } from '../../constants/options'

function Preview({ defaultValue }: { defaultValue?: number }) {
  const { control } = useForm({ defaultValues: { answer: defaultValue } })
  return <EvaluationRadioGroup name="answer" control={control} options={EVALUATION_OPTIONS} />
}

const meta = {
  title: 'Components/EvaluationRadioGroup',
  component: Preview,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'padded',
  },
} satisfies Meta<typeof Preview>

export default meta
export type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Selected: Story = { args: { defaultValue: 1 } }