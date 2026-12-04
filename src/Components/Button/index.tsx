import MuiButton from '@mui/material/Button'

type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary' | 'neutral';
  type?: 'button' | 'submit';
  disabled?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
};

const styleMap = {
  primary: { muiVariant: 'contained', color: 'primary' },
  secondary: { muiVariant: 'outlined', color: 'primary' },
  neutral: { muiVariant: 'contained', color: 'neutral' },
} as const

export const Button = ({
  label,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  isLoading = false,
}: ButtonProps) => {
  const style = styleMap[variant]
  return (
    <MuiButton
    variant={style.muiVariant}
    color={style.color}
    type= {type}
    onClick={onClick}
    disabled={disabled || isLoading}
    loading={isLoading}
    fullWidth
    >
      { label }
      </MuiButton>
  );
};

export default Button;
