import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import { Provider as JotaiProvider } from 'jotai'
import { theme } from './theme/theme.ts'
import './index.css'
import App from './routes/App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <JotaiProvider>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </JotaiProvider>
  </StrictMode>,
)
