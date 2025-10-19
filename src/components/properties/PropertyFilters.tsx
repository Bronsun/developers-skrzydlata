import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, Button, Typography, Paper } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import React from 'react';
import { Investment } from '@/types';
import { PROPERTY_STATUS, PROPERTY_TYPES } from '@/config';

interface PropertyFiltersProps {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  investmentFilter: string;
  setInvestmentFilter: (v: string) => void;
  minPrice: string;
  setMinPrice: (v: string) => void;
  maxPrice: string;
  setMaxPrice: (v: string) => void;
  typeFilter: string;
  setTypeFilter: (v: string) => void;
  investments: Investment[];
  clearFilters: () => void;
}

const PropertyFilters: React.FC<PropertyFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  investmentFilter,
  setInvestmentFilter,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  typeFilter,
  setTypeFilter,
  investments,
  clearFilters
}) => (
  <Paper sx={{ p: 4, mb: 4, borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
      Wyszukaj i filtruj nieruchomości
    </Typography>
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Szukaj nieruchomości..."
          variant="outlined"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}
        />
      </Grid>
   
  
      <Grid item xs={6} md={4}>
        <TextField
          fullWidth
          label="Cena min (PLN)"
          type="number"
          value={minPrice}
          onChange={e => setMinPrice(e.target.value)}
        />
      </Grid>
      <Grid item xs={6} md={4}>
        <TextField
          fullWidth
          label="Cena maks (PLN)"
          type="number"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
        />
      </Grid>
    </Grid>
    
    {/* Second row for price per sqm and clear button */}
     <Grid container spacing={2} alignItems="center" sx={{ mt: 2 }}>
     <Grid item xs={12} md={4}>
        <FormControl fullWidth>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            label="Status"
          >
            <MenuItem value="all">Wszystkie</MenuItem>
            {PROPERTY_STATUS.map(status => (
              <MenuItem key={status.value} value={status.value}>{status.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} md={4}>
        <FormControl fullWidth>
          <InputLabel>Typ nieruchomości</InputLabel>
          <Select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            label="Typ nieruchomości"
          >
            <MenuItem value="all">Wszystkie</MenuItem>
            {PROPERTY_TYPES.map(type => (
              <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} md={4}>
        <FormControl fullWidth>
          <InputLabel>Inwestycja</InputLabel>
          <Select
            value={investmentFilter}
            onChange={e => setInvestmentFilter(e.target.value)}
            label="Inwestycja"
          >
            <MenuItem value="all">Wszystkie</MenuItem>
            {investments.map(investment => (
              <MenuItem key={investment.id} value={investment.id}>{investment.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      </Grid>
  </Paper>
);

export default PropertyFilters;
