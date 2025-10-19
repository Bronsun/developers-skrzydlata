import { Chip } from '@mui/material';
import { Property } from '@/types';
import { PROPERTY_STATUS_VALUES, getPropertyStatusLabel, getPropertyStatusColor } from '@/config';

interface StatusChipProps {
  status: Property['status'];
  size?: 'small' | 'medium';
  variant?: 'filled' | 'outlined';
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, size = 'small', variant = 'filled' }) => {
  return (
    <Chip
      label={getPropertyStatusLabel(status)}
      color={getPropertyStatusColor(status) as any}
      size={size}
      variant={variant}
      sx={{ fontWeight: 600 }}
    />
  );
};
