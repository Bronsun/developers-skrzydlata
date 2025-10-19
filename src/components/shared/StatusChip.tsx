import React from 'react';
import { Chip } from '@mui/material';
import { Property } from '@/types';

interface StatusChipProps {
  status: Property['status'];
  size?: 'small' | 'medium';
}

const StatusChip: React.FC<StatusChipProps> = ({ status, size = 'small' }) => {
  const statusConfig = {
    available: { label: 'Dostępne', color: 'success' as const },
    reserved: { label: 'Zarezerwowane', color: 'warning' as const },
    sold: { label: 'Sprzedane', color: 'error' as const }
  };
  
  const config = statusConfig[status];
  return <Chip label={config.label} color={config.color} size={size} />;
};

export default StatusChip;
