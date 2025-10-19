'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Button,
  Alert,
  Breadcrumbs,
  Link as MuiLink,
  CircularProgress
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import Link from 'next/link';
import { db } from '@/lib/supabase';
import { Property } from '@/types';
import PropertyForm from '@/components/forms/PropertyForm';

function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = params.id as string;
  
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load property data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        const propertyData = await db.getProperty(propertyId);
        if (!propertyData) {
          throw new Error('Nie znaleziono nieruchomości');
        }
        
        setProperty(propertyData);
      } catch (err) {
        console.error('Error loading property:', err);
        setError(err instanceof Error ? err.message : 'Błąd podczas ładowania danych');
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      loadData();
    }
  }, [propertyId]);

  const handleSuccess = () => {
    router.push('/admin/dashboard');
  };

  const handleCancel = () => {
    router.back();
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>Ładowanie danych nieruchomości...</Typography>
        </Box>
      </Container>
    );
  }

  if (error || !property) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        <Typography variant="h4">Nie znaleziono nieruchomości</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <MuiLink component={Link} href="/admin/dashboard" underline="hover">
          Panel administratora
        </MuiLink>
        <Typography color="text.primary">Edytuj nieruchomość</Typography>
      </Breadcrumbs>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleCancel}
          variant="outlined"
        >
          Powrót
        </Button>
        <Typography variant="h4" component="h1">
          Edytuj nieruchomość: {property.identifier}
        </Typography>
      </Box>

      <PropertyForm
        property={property}
        mode="edit"
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </Container>
  );
}

// Eksport główny komponenty
export default EditPropertyPage;
