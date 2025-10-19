import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { Apartment as ApartmentIcon } from '@mui/icons-material';

interface EmptyStateProps {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  title, 
  subtitle, 
  icon = <ApartmentIcon sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
}) => {
  return (
    <Card sx={{ 
      textAlign: 'center', 
      py: 8, 
      px: 4,
      borderRadius: 2,
      backgroundColor: 'grey.50',
      border: '2px dashed',
      borderColor: 'grey.300'
    }}>
      <CardContent>
        {icon}
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'text.primary' }}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto' }}>
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default EmptyState;
