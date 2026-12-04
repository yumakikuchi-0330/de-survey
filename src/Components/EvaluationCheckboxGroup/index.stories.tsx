import type { Meta, StoryObj } from '@storybook/react-vite'
import { useForm } from 'react-hook-form'
import { EvaluationCheckboxGroup } from '.'
import { DISCLOSURE_OPTIONS } from '../../constants/options'

type FormValues = { answers: string[] }

function Preview({ defaultValue = [] }: { defaultValue?: string[] }) {
  const { control } = useForm<FormValues>({ defaultValues: { answers: defaultValue } })
  return <EvaluationCheckboxGroup name="answers" control={control} options={DISCLOSURE_OPTIONS} />
}

const meta = {
  title: 'Components/EvaluationCheckboxGroup',
  component: Preview,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Preview>

export default meta
export type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Selected: Story = {
  args: { defaultValue: ['earnings_report', 'integrated_report'] },
}
