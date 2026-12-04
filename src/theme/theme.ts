import { createTheme } from '@mui/material/styles'

//  MUI にない色「neutral」を使えるように型に追加する
declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary']
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary']
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true
  }
}

export const theme = createTheme({
  palette: {
    primary: {
      main: '#456A42',
      dark: '#37563A',
      contrastText: '#FFFFFF',
    },
    neutral: {
      main: '#EEF0EB',
      dark: '#E2E5DE',
      contrastText: '#333333',
    },
    action: {
      disabled: '#A5A8A2',
      disabledBackground: '#E2E4DE',
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true, // 影をなくす
      },
      styleOverrides: {
        root: {
          minHeight: 56,
          borderRadius: 9999,
          fontSize: 16,
          textTransform: 'none', // 英字を大文字にしない
        },
        outlined: {
          borderColor: '#7A7A7A',
          backgroundColor: '#FFFFFF',
        },
      },
    },
  },
})
