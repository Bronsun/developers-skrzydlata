'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  IconButton
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import PropertiesTab from '@/components/admin/PropertiesTab';
import InvestmentFormTab from '@/components/forms/InvestmentFormTab';
import { supabase, db } from '@/lib/supabase';
import { validateProjectForm } from '@/utils/validation';
import toast from 'react-hot-toast';
import { Investment, Property } from '@/types';

function InvestmentManagementPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const isNewProject = projectId === 'new';
  
  const [project, setProject] = useState<Investment | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState(0);
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  
  // Form states
  const [projectForm, setProjectForm] = useState({
    name: '',
    description: '',
    sales_office_address: '',
    prospectus_url: '',
    sales_start_date: '',
    sales_end_date: '',
  });

  useEffect(() => {
    if (!isNewProject) {
      loadProject();
    } else {
      setLoading(false);
    }
  }, [projectId, isNewProject]);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/admin');
      return;
    }
  };

  const loadProject = async () => {
    try {
      const [projectData, propertiesData] = await Promise.all([
        db.getInvestment(projectId),
        db.getProperties(projectId),
      ]);
      
      setProject(projectData);
      setProperties(propertiesData);
      
      // Update form with project data
      if (projectData) {
        setProjectForm({
          name: projectData.name || '',
          description: projectData.description || '',
          sales_office_address: projectData.sales_office_address || '',
          prospectus_url: projectData.prospectus_url || '',
          sales_start_date: projectData.sales_start_date ? 
            new Date(projectData.sales_start_date).toISOString().split('T')[0] : '',
          sales_end_date: projectData.sales_end_date ? 
            new Date(projectData.sales_end_date).toISOString().split('T')[0] : '',
        });
      }
    } catch (error) {
      console.error('Error loading project:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectFormChange = (field: string, value: string) => {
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

  const handleSaveProject = async () => {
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

      if (isNewProject) {
        // Create new project
        const newInvestment = await db.createInvestment({
          ...projectForm,
          sales_start_date: projectForm.sales_start_date || null,
          sales_end_date: projectForm.sales_end_date || null,
        });
        toast.success('Inwestycja została utworzona pomyślnie');
        router.push(`/admin/investments/${newInvestment.id}`);
      } else {
        // Update existing project
        await db.updateInvestment(projectId, {
          ...projectForm,
          sales_start_date: projectForm.sales_start_date || null,
          sales_end_date: projectForm.sales_end_date || null,
        });
        toast.success('Inwestycja została zaktualizowana pomyślnie');
        await loadProject();
      }
    } catch (error) {
      console.error('Error saving project:', error);
      toast.error('Błąd podczas zapisywania inwestycji');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    try {
      await db.deleteProperty(propertyId);
      await loadProject(); // Reload to update the list
    } catch (error) {
      console.error('Error deleting property:', error);
    }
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
        <IconButton onClick={() => router.push('/admin/dashboard')}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="h1">
          {isNewProject ? 'Nowa inwestycja' : project?.name}
        </Typography>
      </Box>

      {isNewProject ? (
        <InvestmentFormTab
          investmentForm={projectForm}
          onChange={handleProjectFormChange}
          onSave={handleSaveProject}
          disabled={!projectForm.name || !projectForm.description || saving}
          loading={saving}
          validationErrors={validationErrors}
        />
      ) : (
        <>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
            <Tab label="Nieruchomości w inwestycji" />
            <Tab label="Szczegóły inwestycji" />
          </Tabs>

          {/* Tab 1: Nieruchomości */}
          {tab === 0 && (
            <PropertiesTab
              properties={properties}
              projectId={projectId}
              onDelete={handleDeleteProperty}
              onRefresh={loadProject}
            />
          )}

          {/* Tab 2: Szczegóły inwestycji */}
          {tab === 1 && (
            <InvestmentFormTab
              investmentForm={projectForm}
              onChange={handleProjectFormChange}
              onSave={handleSaveProject}
              disabled={!projectForm.name || !projectForm.description || saving}
              loading={saving}
              validationErrors={validationErrors}
            />
          )}
        </>
      )}
    </Container>
  );
}

// Eksport główny komponenty
export default InvestmentManagementPage;