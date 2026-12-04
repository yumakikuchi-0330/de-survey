import { Box, ButtonBase, Stack, Typography } from '@mui/material'

type StepperProps = {
  currentStep: number;
  totalSteps: number;
  onStepClick?: (step: number) => void
};

const toTwoDigits = (num: number) => String(num).padStart(2, '0')
const DONE_COLOR = 'primary.main'
const TODO_COLOR = '#E2E4DE'
export function Stepper({ currentStep, totalSteps, onStepClick }: StepperProps) {
  const steps = Array.from({ length: totalSteps }, (_, index) => index + 1)
    const getBarColor = (step: number) => {
    if (step <= currentStep) {
      return DONE_COLOR
    }
    return TODO_COLOR
  }
  return (
    <Box>
      <Stack direction="row" sx={{ justifyContent: 'space-between', mb:1 }}>
        <Typography color="primary" sx={{ fontSize: 14, fontWeight: 500, letterSpacing: '1px' }}>
            STEP {toTwoDigits(currentStep)} / {toTwoDigits(totalSteps)}
        </Typography>
      </Stack>
      <Stack direction="row" spacing={1}>
        {steps.map((step) => (
          <ButtonBase
            key={step}
            onClick={() => onStepClick?.(step)}
            disabled={!onStepClick}
            aria-label={`ステップ${step}`}
            aria-current={step === currentStep ? 'step' : undefined}
            sx={{
              flex: 1,
              height: 8,
              borderRadius: 9999,
              bgcolor: getBarColor(step),
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default Stepper;
