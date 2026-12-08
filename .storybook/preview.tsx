import { definePreview } from '@storybook/react-vite'
import addonDocs from '@storybook/addon-docs'
import addonA11y from '@storybook/addon-a11y'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Provider as JotaiProvider } from 'jotai'
import { theme } from '../src/theme/theme'

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  decorators: [
    (Story) => (
      <JotaiProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Story />
        </ThemeProvider>
      </JotaiProvider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})
