"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Button,
  Paper
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import InvestmentFormTab from '@/components/forms/InvestmentFormTab';
import { supabase, db } from '@/lib/supabase';
import { validateProjectForm } from '@/utils/validation';
import toast from 'react-hot-toast';

interface ProjectFormData {
  name: string;
  description: string;
  sales_office_address: string;
  prospectus_url: string;
  sales_start_date: string;
  sales_end_date: string;
}

function CreateInvestmentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  
  const [projectForm, setProjectForm] = useState<ProjectFormData>({
    name: '',
    description: '',
    sales_office_address: '',
    prospectus_url: '',
    sales_start_date: new Date().toISOString().split('T')[0], // Today's date
    sales_end_date: '',
  });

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

  const handleFormChange = (field: string, value: string) => {
    setProjectForm(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      // Validate form
      const errors = validateProjectForm(projectForm);
      if (Object.keys(errors).length > 0) {
        setValidationErrors(errors);
        toast.error('Formularz zawiera błędy. Sprawdź wszystkie pola i popraw błędy przed zapisaniem.');
        
        // Scroll to first error field
        const firstErrorField = Object.keys(errors)[0];
        if (firstErrorField) {
          setTimeout(() => {
            const element = document.querySelector(`input[name="${firstErrorField}"], textarea[name="${firstErrorField}"]`);
            if (element) {
              element.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
              });
              (element as HTMLElement).focus();
            }
          }, 100);
        }
        return;
      }

      // Clear validation errors
      setValidationErrors({});

      // Prepare project data
      const projectData = {
        name: projectForm.name.trim(),
        description: projectForm.description.trim() || null,
        sales_office_address: projectForm.sales_office_address.trim(),
        prospectus_url: projectForm.prospectus_url.trim() || null,
        sales_start_date: projectForm.sales_start_date,
        sales_end_date: projectForm.sales_end_date || null,
      };

      // Create the project
      const newInvestment = await db.createInvestment(projectData);

      toast.success('Inwestycja została utworzona pomyślnie');

      // Navigate to the new project's edit page after a short delay
      setTimeout(() => {
        router.push(`/admin/investments/${newInvestment.id}`);
      }, 1500);

    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Błąd podczas tworzenia inwestycji');
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    router.push('/admin/dashboard');
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography>Ładowanie...</Typography>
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
          Nowa inwestycja
        </Typography>
      </Box>

      <Paper sx={{ p: 3 }}>
        <InvestmentFormTab
          investmentForm={projectForm}
          onChange={handleFormChange}
          onSave={handleSave}
          disabled={saving}
          loading={saving}
          validationErrors={validationErrors}
        />
      </Paper>
    </Container>
  );
}

// Eksport główny komponenty  
export default CreateInvestmentPage;
