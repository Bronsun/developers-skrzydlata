import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

// Czas wygaśnięcia sesji w milisekundach (30 minut)
const SESSION_TIMEOUT = 30 * 60 * 1000;
const ACTIVITY_CHECK_INTERVAL = 60 * 1000; // Sprawdzaj co minutę

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const router = useRouter();

  // Funkcje zarządzania aktywnością
  const updateLastActivity = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('lastActivity', Date.now().toString());
    }
  };

  const getLastActivity = (): number => {
    if (typeof window !== 'undefined') {
      const lastActivity = localStorage.getItem('lastActivity');
      return lastActivity ? parseInt(lastActivity) : Date.now();
    }
    return Date.now();
  };

  const isSessionExpired = (): boolean => {
    const now = Date.now();
    const lastActivity = getLastActivity();
    return now - lastActivity > SESSION_TIMEOUT;
  };

  const handleSessionExpiry = async () => {
    console.log('Sesja wygasła - automatyczne wylogowanie');
    await supabase.auth.signOut();
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('lastActivity');
      localStorage.removeItem('redirectAfterLogin');
    }
    router.push('/admin');
  };

  // Event listeners dla aktywności użytkownika
  useEffect(() => {
    if (typeof window === 'undefined' || !user) return;

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    const handleActivity = () => {
      updateLastActivity();
    };

    // Dodaj event listeners
    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Ustaw interwał sprawdzania wygaśnięcia sesji
    const activityCheckInterval = setInterval(() => {
      if (user && isSessionExpired()) {
        handleSessionExpiry();
      }
    }, ACTIVITY_CHECK_INTERVAL);

    return () => {
      // Usuń event listeners
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      clearInterval(activityCheckInterval);
    };
  }, [user, router]);

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      try {
        // Sprawdź aktualną sesję
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error getting session:', error);
        }

        // Sprawdź czy sesja nie wygasła
        if (session && isSessionExpired()) {
          console.log('Sesja wygasła podczas inicjalizacji');
          await supabase.auth.signOut();
          if (mounted) {
            setUser(null);
            setLoading(false);
            setInitialized(true);
          }
          return;
        }

        if (mounted) {
          setUser(session?.user || null);
          setLoading(false);
          setInitialized(true);
          
          // Jeśli użytkownik jest zalogowany, zaktualizuj aktywność
          if (session?.user) {
            updateLastActivity();
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        if (mounted) {
          setUser(null);
          setLoading(false);
          setInitialized(true);
        }
      }
    };

    // Inicjalizuj autoryzację
    initializeAuth();

    // Nasłuchuj zmian autoryzacji
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (mounted) {
          setUser(session?.user || null);
          setLoading(false);
          setInitialized(true);
          
          // Zaktualizuj aktywność przy logowaniu
          if (session?.user && event === 'SIGNED_IN') {
            updateLastActivity();
          }
          
          // Wyczyść aktywność przy wylogowaniu
          if (event === 'SIGNED_OUT') {
            if (typeof window !== 'undefined') {
              localStorage.removeItem('lastActivity');
            }
          }
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const checkAuth = async () => {
    try {
      // Sprawdź czy sesja nie wygasła przed sprawdzeniem użytkownika
      if (user && isSessionExpired()) {
        await handleSessionExpiry();
        return;
      }

      const { data: { user: currentUser }, error } = await supabase.auth.getUser();
      if (error) {
        console.error('Error checking auth:', error);
        setUser(null);
      } else {
        setUser(currentUser);
        if (currentUser) {
          updateLastActivity();
        }
      }
    } catch (error) {
      console.error('Error checking auth:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('lastActivity');
        localStorage.removeItem('redirectAfterLogin');
      }
      router.push('/admin');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const requireAuth = (redirectPath?: string) => {
    if (!loading && !user) {
      // Zapisz aktualną ścieżkę lub podaną ścieżkę do przekierowania
      if (typeof window !== 'undefined' && redirectPath) {
        localStorage.setItem('redirectAfterLogin', redirectPath);
      }
      router.push('/admin');
      return false;
    }
    
    // Sprawdź wygaśnięcie sesji
    if (user && isSessionExpired()) {
      handleSessionExpiry();
      return false;
    }
    
    return true;
  };

  return {
    user,
    loading,
    initialized,
    signOut,
    requireAuth,
    checkAuth,
    isAuthenticated: !!user && initialized && !isSessionExpired(),
    // Dodatkowe funkcje dla zarządzania sesjami
    updateLastActivity,
    isSessionExpired,
    sessionTimeRemaining: () => {
      const now = Date.now();
      const lastActivity = getLastActivity();
      const timeElapsed = now - lastActivity;
      return Math.max(0, SESSION_TIMEOUT - timeElapsed);
    }
  };
};
