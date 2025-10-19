import { Box, Typography } from '@mui/material';
import React from 'react';
import { Property, Investment } from '@/types';

interface PropertyResultsSummaryProps {
  filteredProperties: Property[];
  investments: Investment[];
}

const PropertyResultsSummary: React.FC<PropertyResultsSummaryProps> = ({ filteredProperties, investments }) => (
  <Box sx={{ mb: 4 }}>
    <Typography variant="h5" sx={{ fontWeight: 600 }}>
      {filteredProperties.length} znalezionych nieruchomości
    </Typography>
    <Typography variant="body1" color="text.secondary">
      Pokazano nieruchomości z {investments.length} inwestycji
    </Typography>
  </Box>
);

export default PropertyResultsSummary;
