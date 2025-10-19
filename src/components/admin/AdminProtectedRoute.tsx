'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from '@/hooks/useAuth';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
}

export default function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const { user, loading, initialized } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Tylko jeśli autoryzacja jest już zainicjalizowana i użytkownik nie jest zalogowany
    if (initialized && !loading && !user) {
      // Zapisz aktualną ścieżkę w localStorage, aby móc przekierować po logowaniu
      if (typeof window !== 'undefined') {
        localStorage.setItem('redirectAfterLogin', pathname);
      }
      
      // Przekieruj na stronę logowania
      router.push('/admin');
    }
  }, [user, loading, initialized, router, pathname]);

  // Pokazuj loader podczas sprawdzania autoryzacji
  if (loading || !initialized) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 2
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="body1" color="text.secondary">
          Sprawdzanie autoryzacji...
        </Typography>
      </Box>
    );
  }

  // Jeśli użytkownik nie jest zalogowany, nie renderuj nic
  // (przekierowanie nastąpi w useEffect)
  if (!user) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 2
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="body1" color="text.secondary">
          Przekierowywanie na stronę logowania...
        </Typography>
      </Box>
    );
  }

  // Jeśli użytkownik jest zalogowany, renderuj chronione treści
  return <>{children}</>;
}
