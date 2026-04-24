'use client';

import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: '#101010',
    },
    secondary: {
      main: '#f4f5f6',
    },
    background: {
      default: '#f6f7f8',
      paper: '#ffffff',
    },
    text: {
      primary: '#111111',
      secondary: '#4f5661',
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: 'var(--font-inter), system-ui, sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.06em',
    },
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.05em',
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.04em',
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
    },
  },
});

export default function ThemeRegistry({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
