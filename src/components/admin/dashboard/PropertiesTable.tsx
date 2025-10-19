"use client";
import React, { useState } from 'react';
import { Typography, Chip, Avatar } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Home as HomeIcon } from '@mui/icons-material';
import { Property } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { db } from '@/lib/supabase';
import StatusChip from '@/components/shared/StatusChip';
import DeleteConfirmationModal from '@/components/shared/DeleteConfirmationModal';
import { DataTable, ColumnDefinition, ActionButton } from '@/components/ui/DataTable';

interface PropertiesTableProps {
  properties: Property[];
  router: any;
  loading?: boolean;
  onPropertyDeleted?: () => void;
}

const PropertiesTable: React.FC<PropertiesTableProps> = ({ 
  properties, 
  router, 
  loading = false, 
  onPropertyDeleted 
}) => {
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    property: Property | null;
    loading: boolean;
  }>({
    open: false,
    property: null,
    loading: false
  });

  const handleDeleteClick = (property: Property) => {
    setDeleteModal({
      open: true,
      property,
      loading: false
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.property) return;

    setDeleteModal(prev => ({ ...prev, loading: true }));

    try {
      await db.deleteProperty(deleteModal.property.id);
      setDeleteModal({ open: false, property: null, loading: false });
      
      // Call the callback to refresh the data
      if (onPropertyDeleted) {
        onPropertyDeleted();
      }
    } catch (error) {
      console.error('Error deleting property:', error);
      setDeleteModal(prev => ({ ...prev, loading: false }));
      // TODO: Add error toast notification here
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ open: false, property: null, loading: false });
  };
  const getPropertyTypeLabel = (type: string) => {
    const typeLabels: { [key: string]: string } = {
      'mieszkanie': 'Mieszkanie',
      'dom': 'Dom',
      'dzialka': 'Działka',
      'lokal': 'Lokal użytkowy',
      'garaz': 'Garaż',
      'pokoj': 'Pokój'
    };
    return typeLabels[type] || type;
  };

  const getPropertyTypeColor = (type: string) => {
    const colorMap: { [key: string]: any } = {
      'mieszkanie': 'primary',
      'dom': 'secondary',
      'dzialka': 'success',
      'lokal': 'warning',
      'garaz': 'info',
      'pokoj': 'default'
    };
    return colorMap[type] || 'default';
  };

  const columns: ColumnDefinition<Property>[] = [
    {
      id: 'image',
      label: 'Zdjęcie',
      render: (property: Property) => (
        <Avatar
          src={property.primary_image || undefined}
          alt={property.name || property.identifier}
          sx={{ 
            width: 56, 
            height: 56, 
            borderRadius: 1,
            bgcolor: 'grey.200'
          }}
          variant="rounded"
        >
          {!property.primary_image && <HomeIcon />}
        </Avatar>
      )
    },
    {
      id: 'name',
      label: 'Nieruchomość',
      render: (property: Property) => (
        <div>
          <Typography variant="body2" fontWeight="bold">
            {property.name || property.identifier}
          </Typography>
          {property.name && property.identifier !== property.name && (
            <Typography variant="caption" color="text.secondary">
              ID: {property.identifier}
            </Typography>
          )}
        </div>
      )
    },
    {
      id: 'type',
      label: 'Typ',
      render: (property: Property) => (
        <Chip
          label={getPropertyTypeLabel(property.type)}
          color={getPropertyTypeColor(property.type)}
          size="small"
        />
      )
    },
    {
      id: 'floor_area',
      label: 'Powierzchnia',
      render: (property: Property) => `${property.floor_area} m²`
    },
    {
      id: 'price_per_sqm',
      label: 'Cena za m²',
      render: (property: Property) => `${formatCurrency(property.price_per_sqm)}/m²`
    },
    {
      id: 'price_total',
      label: 'Cena całkowita (brutto)',
      render: (property: Property) => (
        <div>
          <Typography variant="body2" fontWeight="bold">
            {formatCurrency(property.price_total)}
          </Typography>
          {property.additional_costs && property.additional_costs.length > 0 && (
            <Typography variant="caption" color="text.secondary" display="block">
              + dodatkowe koszty
            </Typography>
          )}
        </div>
      )
    },
    {
      id: 'status',
      label: 'Status',
      render: (property: Property) => <StatusChip status={property.status} />
    },
    {
      id: 'updated_at',
      label: 'Ostatnia aktualizacja',
      render: (property: Property) => formatDate(property.updated_at)
    }
  ];

  const headerActions = [
    {
      label: 'Dodaj nieruchomość',
      icon: <AddIcon />,
      onClick: () => router.push('/admin/properties/create'),
      variant: 'contained' as const
    }
  ];

  const rowActions: ActionButton<Property>[] = [
    {
      label: 'Edytuj',
      icon: <EditIcon />,
      onClick: (property: Property) => router.push(`/admin/properties/${property.id}/edit`),
      variant: 'outlined',
      size: 'small'
    },
    {
      label: 'Usuń',
      icon: <DeleteIcon />,
      onClick: handleDeleteClick,
      variant: 'outlined',
      size: 'small',
      color: 'error'
    }
  ];

  return (
    <>
      <DataTable<Property>
        title="Wszystkie nieruchomości"
        data={properties}
        columns={columns}
        headerActions={headerActions}
        rowActions={rowActions}
        defaultRowsPerPage={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        keyField="id"
        loading={loading}
      />

      <DeleteConfirmationModal
        open={deleteModal.open}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        loading={deleteModal.loading}
        title="Usuń nieruchomość"
        itemName={deleteModal.property?.name || deleteModal.property?.identifier}
        message="Czy na pewno chcesz usunąć tę nieruchomość? Ta operacja jest nieodwracalna i usunie również wszystkie powiązane dane, w tym historię cen i dodatkowe koszty."
      />
    </>
  );
};

export default PropertiesTable;
