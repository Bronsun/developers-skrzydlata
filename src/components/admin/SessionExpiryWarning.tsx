'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  LinearProgress
} from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';
import { useAuth } from '@/hooks/useAuth';

interface SessionExpiryWarningProps {
  warningThreshold?: number; // Ile minut przed wygaśnięciem pokazać ostrzeżenie (domyślnie 5 min)
}

export default function SessionExpiryWarning({ 
  warningThreshold = 5 * 60 * 1000 // 5 minut w milisekundach
}: SessionExpiryWarningProps) {
  const [showWarning, setShowWarning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const { user, sessionTimeRemaining, updateLastActivity, signOut } = useAuth();

  useEffect(() => {
    if (!user) return;

    const checkSessionWarning = () => {
      const remaining = sessionTimeRemaining();
      setTimeRemaining(remaining);

      // Pokaż ostrzeżenie jeśli sesja wygaśnie w ciągu threshold czasu
      if (remaining <= warningThreshold && remaining > 0) {
        setShowWarning(true);
      } else {
        setShowWarning(false);
      }

      // Automatyczne wylogowanie jeśli czas minął
      if (remaining <= 0) {
        setShowWarning(false);
        signOut();
      }
    };

    // Sprawdzaj co sekundę gdy użytkownik jest zalogowany
    const interval = setInterval(checkSessionWarning, 1000);

    return () => clearInterval(interval);
  }, [user, sessionTimeRemaining, warningThreshold, updateLastActivity, signOut]);

  const handleExtendSession = () => {
    updateLastActivity();
    setShowWarning(false);
  };

  const handleLogout = () => {
    setShowWarning(false);
    signOut();
  };

  const formatTime = (milliseconds: number): string => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressValue = (timeRemaining / warningThreshold) * 100;

  if (!showWarning || !user) return null;

  return (
    <Dialog
      open={showWarning}
      onClose={() => {}} // Nie pozwalaj na zamknięcie przez kliknięcie poza dialogiem
      maxWidth="sm"
      fullWidth
      disableEscapeKeyDown
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <WarningIcon color="warning" />
        Ostrzeżenie o wygaśnięciu sesji
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body1" gutterBottom>
            Twoja sesja wygaśnie za:
          </Typography>
          
          <Typography 
            variant="h4" 
            color="warning.main" 
            align="center" 
            sx={{ mb: 2, fontFamily: 'monospace' }}
          >
            {formatTime(timeRemaining)}
          </Typography>
          
          <LinearProgress
            variant="determinate"
            value={progressValue}
            color="warning"
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>
        
        <Typography variant="body2" color="text.secondary">
          Czy chcesz przedłużyć sesję? Jeśli nie podejmiesz działania, 
          zostaniesz automatycznie wylogowany.
        </Typography>
      </DialogContent>
      
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button 
          onClick={handleLogout}
          color="inherit"
          variant="outlined"
        >
          Wyloguj się teraz
        </Button>
        <Button 
          onClick={handleExtendSession}
          color="primary"
          variant="contained"
          autoFocus
        >
          Przedłuż sesję
        </Button>
      </DialogActions>
    </Dialog>
  );
}
