import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0d6efd',
      light: '#4dabf5',
      dark: '#0a58ca',
    },
    secondary: {
      main: '#6c757d',
    },
    background: {
      default: '#f7f9fc',
      paper: '#ffffff',
    },
    text: {
        primary: '#212529',
        secondary: '#6c757d',
    }
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    button: {
        textTransform: 'none',
        fontWeight: 600,
    }
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 20px',
          boxShadow: 'none',
        },
        containedPrimary: {
            '&:hover': {
                boxShadow: '0 4px 12px rgba(13, 110, 253, 0.25)',
            }
        }
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiCard: {
        styleOverrides: {
            root: {
                borderRadius: 12,
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.05)',
                border: '1px solid #e9ecef'
            }
        }
    },
    MuiPaper: {
        styleOverrides: {
            root: {
                 borderRadius: 12,
                 boxShadow: '0 4px 24px rgba(0, 0, 0, 0.05)',
            }
        }
    }
  },
});

export default theme;