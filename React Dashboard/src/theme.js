import { createTheme, alpha } from '@mui/material/styles';

export const glassSurface = {
  background: 'linear-gradient(155deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.50) 100%)',
  backdropFilter: 'blur(26px) saturate(185%)',
  WebkitBackdropFilter: 'blur(26px) saturate(185%)',
  border: '1px solid rgba(255, 255, 255, 0.78)',
  boxShadow:
    '0 10px 30px -6px rgba(15, 23, 42, 0.07), 0 2px 6px -1px rgba(15, 23, 42, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.94), inset 0 -1px 0 0 rgba(255, 255, 255, 0.28)',
};

export const glassPillWell = {
  background: 'rgba(15, 23, 42, 0.045)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  border: '1px solid rgba(255, 255, 255, 0.55)',
  boxShadow: 'inset 0 1px 2px rgba(15, 23, 42, 0.06)',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1d4ed8', // Deep Sapphire
      light: '#3b82f6',
      dark: '#1e3a8a',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#0f766e', // Deep Ocean Teal
      light: '#14b8a6',
      dark: '#115e59',
      contrastText: '#ffffff',
    },
    background: {
      default: 'transparent',
      paper: 'rgba(255, 255, 255, 0.62)',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
    },
    divider: 'rgba(15, 23, 42, 0.08)',
    success: {
      main: '#0f766e',
    },
    info: {
      main: '#1d4ed8',
    },
    warning: {
      main: '#b45309',
    },
    error: {
      main: '#be123c',
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h4: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h5: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.025em',
    },
    h6: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    button: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: 'transparent',
          color: '#0f172a',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          ...glassSurface,
          borderRadius: '24px',
          backgroundImage: 'none',
          transition:
            'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 0.28s ease',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: '9999px',
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 18px',
          fontSize: '0.875rem',
          transition: 'all 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
          '&:active': {
            transform: 'scale(0.975)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(180deg, rgba(37, 99, 235, 0.92) 0%, rgba(29, 78, 216, 0.98) 100%)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.35)',
          boxShadow:
            '0 6px 18px -4px rgba(29, 78, 216, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.42)',
          color: '#ffffff',
          '&:hover': {
            background: 'linear-gradient(180deg, rgba(29, 78, 216, 0.96) 0%, rgba(30, 58, 138, 1) 100%)',
            boxShadow:
              '0 10px 22px -4px rgba(29, 78, 216, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.48)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.56) 100%)',
          backdropFilter: 'blur(14px) saturate(160%)',
          WebkitBackdropFilter: 'blur(14px) saturate(160%)',
          border: '1px solid rgba(255, 255, 255, 0.85)',
          boxShadow:
            '0 2px 10px -2px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
          color: '#0f172a',
          '&:hover': {
            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.78) 100%)',
            borderColor: '#ffffff',
            boxShadow:
              '0 6px 16px -3px rgba(15, 23, 42, 0.09), inset 0 1px 0 #ffffff',
            transform: 'translateY(-1px)',
          },
        },
        text: {
          color: '#334155',
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.55)',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: '9999px',
          transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
          '&:active': {
            transform: 'scale(0.94)',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '14px',
          background: 'rgba(255, 255, 255, 0.58)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 1px 3px rgba(15, 23, 42, 0.04)',
          transition: 'all 0.2s ease',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(15, 23, 42, 0.09)',
          },
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.78)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(15, 23, 42, 0.18)',
          },
          '&.Mui-focused': {
            background: 'rgba(255, 255, 255, 0.9)',
            boxShadow: `0 0 0 3px ${alpha('#1d4ed8', 0.12)}, inset 0 1px 0 #ffffff`,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#1d4ed8',
            borderWidth: '1px',
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: '18px',
          marginTop: '8px',
          background: 'rgba(255, 255, 255, 0.84)',
          backdropFilter: 'blur(28px) saturate(190%)',
          WebkitBackdropFilter: 'blur(28px) saturate(190%)',
          border: '1px solid rgba(255, 255, 255, 0.92)',
          boxShadow: '0 18px 40px -10px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          margin: '2px 6px',
          padding: '8px 12px',
          fontSize: '0.875rem',
          '&:hover': {
            backgroundColor: 'rgba(29, 78, 216, 0.07)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(29, 78, 216, 0.11)',
            color: '#1d4ed8',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: 'rgba(29, 78, 216, 0.15)',
            },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
          padding: '14px 16px',
          fontSize: '0.875rem',
        },
        head: {
          fontWeight: 600,
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#64748b',
          background: 'rgba(15, 23, 42, 0.025)',
          borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.18s ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.55)',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
        },
      },
    },
  },
});

export default theme;
