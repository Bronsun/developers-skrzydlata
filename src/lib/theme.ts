'use client';

import { createTheme } from '@mui/material/styles';
import { CompanyInfo } from '@/types';

export function getTheme(companyInfo?: Partial<CompanyInfo>) {
  // Premium, modern, light palette
  const palette = {
    primary: { main: '#102331ff' }, // deep blue
    secondary: { main: '#456882' }, // lighter blue
    background: {
      default: '#F2F3F6', // lightest
      paper: '#FFFFFF',
    },
    info: { main: '#2955a5ff' }, // beige accent
    text: {
      primary: '#1B3C53',
      secondary: '#456882',
    },
    divider: '#456882',
    mode: 'light' as 'light',
  };

  return createTheme({
    palette,
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 600,
        color: palette.primary.main,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 600,
        color: palette.primary.main,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 600,
        color: palette.primary.main,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 600,
        color: palette.primary.main,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 600,
        color: palette.primary.main,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600,
        color: palette.primary.main,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily: 'Roboto, Arial, sans-serif',
            backgroundColor: palette.background.default,
            color: palette.text.primary,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
            boxShadow: 'none',
            fontWeight: 500,
            paddingLeft: 24,
            paddingRight: 24,
            paddingTop: 10,
            paddingBottom: 10,
          },
          containedPrimary: {
            color: '#fff',
            backgroundColor: palette.primary.main,
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#456882',
              boxShadow: 'none',
              opacity: 0.95,
            },
          },
          containedSecondary: {
            color: '#fff',
            backgroundColor: palette.secondary.main,
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#D2C1B6',
              color: palette.primary.main,
              boxShadow: 'none',
            },
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            color: palette.secondary.main,
            textDecoration: 'none',
            borderRadius: 8,
            padding: '2px 4px',
            '&:hover': {
              textDecoration: 'underline',
              background: '#F9F3EF',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
          
            background: '#fff',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
            background: '#fff',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
          },
          colorPrimary: {
            backgroundColor: palette.primary.main,
            color: '#fff',
            boxShadow: 'none',
          },
          colorSecondary: {
            backgroundColor: palette.secondary.main,
            color: '#fff',
            boxShadow: 'none',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            borderRadius: "0px 0px 8px 8px",
            fontSize: '1rem',
            fontWeight: 700,
            
            background: '#f1f2f5ff',
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                border: `1.5px solid ${palette.primary.main}`,
                borderColor: 'primary.main',
              },
              '&:hover fieldset': {
                borderColor: 'rgba(9, 9, 9, 1)',  
              },
              '&.Mui-focused fieldset': {
                borderColor: '#013d76ff',
              },
            },
          },
        },
      },
      MuiInputBase: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            background: '#ffffffff', // Lekko niebieskawy zamiast żółtawego
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 16,
            boxShadow: 'none',
            background: '#fff',
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            background: '#F0F4F8',
            color: palette.primary.main,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            background: '#F9F3EF',
            color: palette.primary.main,
            boxShadow: 'none',
          },
        },
      },
      MuiTableContainer: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
            background: '#fff',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            background: '#fff',
          },
        },
      },
      MuiSelect: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            background: '#f1f2f5ff',
            '& .MuiOutlinedInput-notchedOutline': {
              border: `1.5px solid ${palette.primary.main}`,
              borderRadius: 8,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(9, 9, 9, 1)',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#013d76ff',
            },
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 8,
            
            border: `2px solid ${palette.primary.main}`,
            marginTop: 4,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            margin: '2px 8px',
            '&:hover': {
              backgroundColor: '#F0F4F8',
            },
            '&.Mui-selected': {
              backgroundColor: palette.primary.main,
              color: '#fff',
              '&:hover': {
                backgroundColor: '#456882',
              },
            },
          },
        },
      },
    },
  });
}
