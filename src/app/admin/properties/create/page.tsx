'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Breadcrumbs,
  Link as MuiLink
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import Link from 'next/link';
import PropertyForm from '@/components/forms/PropertyForm';

function CreatePropertyPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propertyType = searchParams.get('type');

  const handleSuccess = () => {
    // Redirect to properties list
    router.push(`/admin/dashboard`);
  };

  const handleCancel = () => {
    router.push(`/admin/dashboard`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Breadcrumbs sx={{ mb: 2 }}>
          <MuiLink component={Link} href="/admin/dashboard" color="inherit">
            Panel administratora
          </MuiLink>
          <Typography color="text.primary">
            Dodaj nieruchomość{propertyType ? ` - ${propertyType}` : ''}
          </Typography>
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
          Dodaj nową nieruchomość{propertyType ? ` - ${propertyType}` : ''}
        </Typography>
      </Box>
      </Box>

      {/* Property Form */}
      <PropertyForm
        mode="create"
        initialPropertyType={propertyType || undefined}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </Container>
  );
}

export default function CreatePropertyPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CreatePropertyPageContent />
    </Suspense>
  );
}
