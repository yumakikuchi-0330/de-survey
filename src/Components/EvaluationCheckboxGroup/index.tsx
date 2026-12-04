import { Checkbox, FormControlLabel, FormGroup } from '@mui/material'
import { Controller } from 'react-hook-form'
import type { Control, FieldValues, Path } from 'react-hook-form'
import { CHECKBOX_SELECTED_BG } from '../../constants/colors'

type Option = {
  value: string
  label: string
}

type EvaluationCheckboxGroupProps<T extends FieldValues> = {
  name: Path<T>
  control: Control<T>
  options: Option[]
}

const getOptionStyle = (isSelected: boolean) => {
  if (isSelected) {
    return { bgcolor: CHECKBOX_SELECTED_BG, borderColor: 'primary.main' }
  }
  return { bgcolor: 'transparent', borderColor: 'transparent' }
}

const getSelectedValues = (value: string[] | undefined | null) => {
  if (value === undefined || value === null) {
    return []
  }
  return value
}

// チェックのON/OFFに応じて、選択中の値配列を作り直す（並び順は options の順に揃える）
const toggleValue = (selected: string[], target: string, checked: boolean) => {
  if (checked) {
    return [...selected, target] // 末尾に追加
  }
  return selected.filter((value) => value !== target) // 外したものを除く
}

export function EvaluationCheckboxGroup<T extends FieldValues>({
  name,
  control,
  options,
}: EvaluationCheckboxGroupProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectedValues = getSelectedValues(field.value)
        return (
          <FormGroup sx={{ gap: 1 }}>
            {options.map((option) => {
              const isSelected = selectedValues.includes(option.value)
              return (
                <FormControlLabel
                  key={option.value}
                  label={option.label}
                  control={
                    <Checkbox
                      name={field.name}
                      value={option.value}
                      checked={isSelected}
                      onChange={(event) =>
                        field.onChange(
                          toggleValue(selectedValues, option.value, event.target.checked),
                        )
                      }
                      onBlur={field.onBlur}
                    />
                  }
                  sx={{
                    m: 0,
                    minHeight: 48,
                    px: 1,
                    border: '1px solid',
                    borderRadius: 2,
                    ...getOptionStyle(isSelected),
                  }}
                />
              )
            })}
          </FormGroup>
        )
      }}
    />
  )
}

export default EvaluationCheckboxGroup
