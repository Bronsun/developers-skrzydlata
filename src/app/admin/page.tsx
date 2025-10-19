'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  Divider,
  CircularProgress
} from '@mui/material';

import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();

  // Sprawdź czy użytkownik już jest zalogowany
  useEffect(() => {
    const checkCurrentUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
          // Użytkownik już jest zalogowany - przekieruj na dashboard
          const redirectPath = localStorage.getItem('redirectAfterLogin');
          
          if (redirectPath && redirectPath !== '/admin') {
            localStorage.removeItem('redirectAfterLogin');
            router.push(redirectPath);
          } else {
            router.push('/admin/dashboard');
          }
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkCurrentUser();
  }, [router]);

  // Pokazuj loader podczas sprawdzania autoryzacji
  if (checkingAuth) {
    return (
      <Box sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Box sx={{ textAlign: 'center', color: 'white' }}>
          <CircularProgress size={60} sx={{ color: 'white', mb: 2 }} />
          <Typography variant="body1">
            Sprawdzanie autoryzacji...
          </Typography>
        </Box>
      </Box>
    );
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        // Sprawdź czy jest zapamiętana ścieżka do przekierowania
        const redirectPath = localStorage.getItem('redirectAfterLogin');
        
        if (redirectPath && redirectPath !== '/admin') {
          // Usuń zapamiętaną ścieżkę
          localStorage.removeItem('redirectAfterLogin');
          // Przekieruj na zapamiętaną stronę
          window.location.href = redirectPath;
        } else {
          // Domyślne przekierowanie na dashboard
          window.location.href = '/admin/dashboard';
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
    
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      py: 4
    }}>
      <Container maxWidth="sm" sx={{ px: { xs: 2, sm: 3 } }}>
        <Card sx={{ 
          maxWidth: 450, 
          mx: 'auto',
          borderRadius: 4,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)'
        }}>
          <CardContent sx={{ p: 6 }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
           
              <Typography variant="h3" component="h1" gutterBottom sx={{
                fontWeight: 700,
               
              }}>
                Panel administratora
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{
                fontSize: '1.1rem',
                fontWeight: 500
              }}>
                Zaloguj się, aby zarządzać ofertami i cenami
              </Typography>
            </Box>

            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                 
                  borderRadius: 2,
                  '& .MuiAlert-message': {
                    fontSize: '1rem'
                  }
                }}
              >
                {error}
              </Alert>
            )}

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="E-mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                required
                autoComplete="email"
               
              />
              
              <TextField
                fullWidth
                label="Hasło"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                required
                autoComplete="current-password"
                sx={{ mb: 4 }}
               
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
              >
                {loading ? 'Logowanie...' : 'Zaloguj się'}
              </Button>
            </form>


          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
