"use client";
import { useState, useEffect } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { db } from '@/lib/supabase';
import { Investment, Property } from '@/types';
import PropertyFilters from '@/components/properties/PropertyFilters';
import PropertyResultsSummary from '@/components/properties/PropertyResultsSummary';
import PropertyGrid from '@/components/properties/PropertyGrid';
import { StatusChip } from '@/components/ui/StatusChip';


export default function PropertiesDashboard() {
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [investmentFilter, setInvestmentFilter] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [minPricePerSqm, setMinPricePerSqm] = useState('');
  const [maxPricePerSqm, setMaxPricePerSqm] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const [investmentsData, propertiesData] = await Promise.all([
          db.getInvestments(),
          db.getProperties()
        ]);
        setInvestments(investmentsData);
        setProperties(propertiesData);
        setFilteredProperties(propertiesData);
        
        // Set filters from query params if present
        if (searchParams) {
          const location = searchParams.get('location');
          const type = searchParams.get('type');
          const status = searchParams.get('status');
          const InvestmentId = searchParams.get('InvestmentId');
          
          if (location) setSearchTerm(location);
          if (type && type !== 'all') setTypeFilter(type);
          if (status && status !== 'all') setStatusFilter(status);
          if (InvestmentId) setInvestmentFilter(InvestmentId);
        }
      } catch (error) {
        // Error fetching data - handle silently for production
      } finally {
        setLoading(false);
      }
    }
    fetchData();
    
  }, []);

  // Filter logic
  useEffect(() => {
    let filtered = properties;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(property => 
        property.identifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.street?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.investment?.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(property => property.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(property => property.type === typeFilter);
    }

    // Investment filter
    if (investmentFilter !== 'all') {
      filtered = filtered.filter(property => property.investment_id === investmentFilter);
    }

    // Price range filter
    if (minPrice) {
      filtered = filtered.filter(property => property.price_total >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filtered = filtered.filter(property => property.price_total <= parseFloat(maxPrice));
    }

    // Price per square meter filter
    if (minPricePerSqm) {
      filtered = filtered.filter(property => property.price_per_sqm >= parseFloat(minPricePerSqm));
    }
    if (maxPricePerSqm) {
      filtered = filtered.filter(property => property.price_per_sqm <= parseFloat(maxPricePerSqm));
    }

    setFilteredProperties(filtered);
  }, [properties, searchTerm, statusFilter, typeFilter, investmentFilter, minPrice, maxPrice, minPricePerSqm, maxPricePerSqm]);

  const getStatusChip = (status: Property['status']) => (
    <StatusChip status={status} />
  );

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setTypeFilter('all');
    setInvestmentFilter('all');
    setMinPrice('');
    setMaxPrice('');
   
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h5" color="text.secondary">Ładowanie...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
           {'Wszystkie nieruchomości'}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 800, mx: 'auto' }}>
            { 'Przeglądaj wszystkie dostępne nieruchomości z transparentnymi cenami.'}
          </Typography>
        </Box>

        {/* Filters */}
        <PropertyFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          investmentFilter={investmentFilter}
          setInvestmentFilter={setInvestmentFilter}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          investments={investments}
          clearFilters={clearFilters}
        />

        {/* Results Summary */}
        <PropertyResultsSummary filteredProperties={filteredProperties} investments={investments} />

        {/* Properties Grid */}
        <div id="property-grid">
          <PropertyGrid
            filteredProperties={filteredProperties}
            investments={investments}
            getStatusChip={getStatusChip}
            clearFilters={clearFilters}
            onProjectClick={(investmentId) => {
              setInvestmentFilter(investmentId);
              const grid = document.getElementById('property-grid');
              if (grid) grid.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </Container>
    </Box>
  );
}
