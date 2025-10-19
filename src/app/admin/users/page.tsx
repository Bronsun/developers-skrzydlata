'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { supabase } from '@/lib/supabase';
import { usePermissions } from '@/hooks/usePermissions';
import UserManagement from '@/components/admin/UserManagement';

function UserManagementPage() {
  const router = useRouter();
  const { permissions, loading: permissionsLoading } = usePermissions();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (!user) {
        router.push('/admin');
        return;
      }
    } catch (error) {
      console.error('Auth error:', error);
      router.push('/admin');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.push('/admin/dashboard');
  };

  if (loading || permissionsLoading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>Ładowanie...</Typography>
        </Box>
      </Container>
    );
  }

  if (!permissions.canManageUsers) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            variant="outlined"
          >
            Powrót
          </Button>
          <Typography variant="h4" component="h1">
            Zarządzanie użytkownikami
          </Typography>
        </Box>

        <Alert severity="error">
          Nie masz uprawnień do zarządzania użytkownikami. Tylko administratorzy mogą zarządzać użytkownikami.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          variant="outlined"
        >
          Powrót
        </Button>
        <Typography variant="h4" component="h1">
          Zarządzanie użytkownikami
        </Typography>
      </Box>

      <UserManagement />
    </Container>
  );
}

export default UserManagementPage;
