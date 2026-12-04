import { FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { Controller } from 'react-hook-form'
import type { Control, FieldValues, Path } from 'react-hook-form'
import { RADIO_SELECTED_BG } from '../../constants/colors'

type Option = {
  value: number;
  label: string;
};

type EvaluationRadioGroupProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  options: Option[];
}

const getOptionStyle = (isSelected: boolean) => {
  if (isSelected) {
    return { bgcolor: RADIO_SELECTED_BG, borderColor: 'primary.main' }
  }
  return { bgcolor: 'transparent', borderColor: 'transparent' }
}

// まだ何も選ばれていないときは ''（空）を渡す
const getSelectedValue = (value: number | undefined | null) => {
  if (value === undefined || value === null) {
    return ''
  }
  return value
}

export function EvaluationRadioGroup<T extends FieldValues>({
  name,
  control,
  options,
}: EvaluationRadioGroupProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <RadioGroup
          name={field.name}
          value={getSelectedValue(field.value)}
          onChange={(event) => field.onChange(Number(event.target.value))}
          sx={{ gap: 1 }}
        >
          {options.map((option) => (
            <FormControlLabel
              key={option.value}
              value={option.value}
              label={option.label}
              control={<Radio />}
              sx={{
                m: 0,
                minHeight: 48,
                px: 1,
                border: '1px solid',
                borderRadius: 2,
                ...getOptionStyle(field.value === option.value),
              }}
            />
          ))}
        </RadioGroup>
      )}
    />
  )
}

export default EvaluationRadioGroup;