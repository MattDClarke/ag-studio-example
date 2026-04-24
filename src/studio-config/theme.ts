import { studioTheme } from 'ag-studio'

export const theme = studioTheme
  .withParams(
    {
      backgroundColor: '#ffffff',
      chromeBackgroundColor: '#f8f9fa',
      foregroundColor: '#181d1f',
      textColor: 'grey',
      borderColor: '#e0e0e0',
      accentColor: '#0e4491',
    },
    'custom-light',
  )
  .withParams(
    {
      backgroundColor: '#1e1e2e',
      chromeBackgroundColor: '#181825',
      foregroundColor: '#cdd6f4',
      textColor: '#cdd6f4',
      borderColor: '#45475a',
      accentColor: '#89b4fa',
    },
    'custom-dark',
  )