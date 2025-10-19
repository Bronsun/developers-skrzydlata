"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Tabs,
  Tab,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button
} from '@mui/material';
import { PeopleAlt as PeopleAltIcon } from '@mui/icons-material';

import PropertiesTable from '@/components/admin/dashboard/PropertiesTable';
import InvestmentsTable from '@/components/admin/dashboard/InvestmentsTable';
import { supabase, db } from '@/lib/supabase';
import { PROPERTY_STATUS_VALUES } from '@/config';
import { Investment, Property } from '@/types';
import { usePermissions } from '@/hooks/usePermissions';


function AdminDashboard() {
  const router = useRouter();
  const { permissions } = usePermissions();
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [investmentsPage, setInvestmentsPage] = useState(0);
  const [investmentsRowsPerPage, setInvestmentsRowsPerPage] = useState(10);

  const tabs = [
    { label: 'Nieruchomości', value: 0 },
    { label: 'Inwestycje', value: 1 },
  ];

  useEffect(() => {
    checkAuth();
    loadData();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/admin');
      return;
    }
  };

  const loadData = async () => {
    try {
      // Ensure default investment exists first
      await db.ensureDefaultInvestment();
      
      const [investmentsData, propertiesData] = await Promise.all([
        db.getInvestments(),
        db.getProperties(),
      ]);
      setInvestments(investmentsData);
      setProperties(propertiesData);
    } catch (error) {
      // Error loading data - handle silently for production
    } finally {
      setLoading(false);
    }
  };

  const getPropertyStats = () => {
    const total = properties.length;
    const available = properties.filter((p: Property) => p.status === PROPERTY_STATUS_VALUES.AVAILABLE).length;
    const reserved = properties.filter((p: Property) => p.status === PROPERTY_STATUS_VALUES.RESERVED).length;
    const sold = properties.filter((p: Property) => p.status === PROPERTY_STATUS_VALUES.SOLD).length;
    const inactive = sold; // Sold properties are considered inactive
    return { available, reserved, sold, total, inactive };
  };

  const stats = getPropertyStats();

  if (loading ) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography>Ładowanie danych firmy...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 6, mb: 6, px: { xs: 2, sm: 3, md: 4 } }}>
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 3, 
        mb: 5, 
        justifyContent: 'space-between',
        pb: 2,
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Box>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 600, color: 'primary.main' }}>
              Panel administratora
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              Zarządzaj nieruchomościami i inwestycjami
            </Typography>
          </Box>
        </Box>
        
        {permissions.canManageUsers && (
          <Button
            variant="contained"
            startIcon={<PeopleAltIcon />}
            onClick={() => router.push('/admin/users')}
        
          >
            Zarządzanie użytkownikami
          </Button>
        )}
      </Box>

      {/* Statistics Section */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ 
            height: '100%',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            border: '1px solid',
            borderColor: 'primary.light',
            borderRadius: 3,
            cursor: 'default' // Usuń wskaźnik klikania
          }}>
            <CardContent sx={{ 
              p: 4, 
              textAlign: 'center', // Wycentruj tekst
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                variant="h6" 
                sx={{ fontWeight: 700, mb: 2 }} // Bardzo pogrub tylko tytuł
              >
                Liczba nieruchomości
              </Typography>
              <Typography 
                variant="h3" 
                component="div" 
                sx={{ fontWeight: 600, color: 'primary.main' }} // Cyfry mniej pogrubione
              >
                {stats.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ 
            height: '100%',
            background: 'linear-gradient(135deg, #d4edda 0%, #c3f7cf 100%)',
            border: '1px solid',
            borderColor: 'success.light',
            borderRadius: 3,
            cursor: 'default' // Usuń wskaźnik klikania
          }}>
            <CardContent sx={{ 
              p: 4, 
              textAlign: 'center', // Wycentruj tekst
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                variant="h6" 
                sx={{ fontWeight: 700, mb: 2 }} // Bardzo pogrub tylko tytuł
              >
                Aktywne nieruchomości
              </Typography>
              <Typography 
                variant="h3" 
                component="div" 
                sx={{ color: 'success.main', fontWeight: 600 }} // Cyfry mniej pogrubione
              >
                {stats.available}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ 
            height: '100%',
            background: 'linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%)',
            border: '1px solid',
            borderColor: 'error.light',
            borderRadius: 3,
            cursor: 'default' // Usuń wskaźnik klikania
          }}>
            <CardContent sx={{ 
              p: 4, 
              textAlign: 'center', // Wycentruj tekst
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                variant="h6" 
                sx={{ fontWeight: 700, mb: 2 }} // Bardzo pogrub tylko tytuł
              >
                Nieaktywne nieruchomości
              </Typography>
              <Typography 
                variant="h3" 
                component="div" 
                sx={{ color: 'error.main', fontWeight: 600 }} // Cyfry mniej pogrubione
              >
                {stats.inactive}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs and sections */}
      <Box sx={{ 
        
        borderColor: 'primary.light', 
        mb: 4,
     
        borderRadius: '12px 12px 0 0',
        px: 2,
        pt: 1
      }}>
        <Tabs 
          value={tab} 
          onChange={(_, v) => setTab(v)} 
          aria-label="admin dashboard tabs"
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              fontSize: '1.1rem',
              fontWeight: 600,
              textTransform: 'none',
              '&.Mui-selected': {
                color: 'primary.main',
                fontWeight: 700
              }
            },
            '& .MuiTabs-indicator': {
              height: 2,
              borderRadius: '2px 2px 0 0'
            }
          }}
        >
          {tabs.map((tabItem) => (
            <Tab key={tabItem.value} label={tabItem.label} />
          ))}
        </Tabs>
      </Box>
      
      {tab === 0 && (
       
          <PropertiesTable
            properties={properties}
            router={router}
            loading={loading}
            onPropertyDeleted={loadData}
          />
       
      )}
      
      {tab === 1 && (
     
          <InvestmentsTable
            investments={investments}
            properties={properties}
            page={investmentsPage}
            rowsPerPage={investmentsRowsPerPage}
            onPageChange={(_, newPage) => setInvestmentsPage(newPage)}
            onRowsPerPageChange={e => {
              setInvestmentsRowsPerPage(parseInt(e.target.value, 10));
              setInvestmentsPage(0);
            }}
            router={router}
            loading={loading}
            onInvestmentDeleted={loadData}
          />
      
      )}
    </Container>
  );
}

// Eksport główny komponenty
export default AdminDashboard;
