import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { getTheme } from '@/lib/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
  companyInfo?: any;
}

export function ThemeProvider({ children, companyInfo }: ThemeProviderProps) {
  const theme = getTheme(companyInfo || undefined);
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
