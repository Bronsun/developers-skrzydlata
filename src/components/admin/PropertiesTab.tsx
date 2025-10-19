import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, Image as ImageIcon } from '@mui/icons-material';
import { DataTable, ColumnDefinition, ActionButton } from '@/components/ui/DataTable';
import { formatCurrency, getSupabaseImageUrl } from '@/lib/utils';
import { Property } from '@/types';
import StatusChip from '@/components/shared/StatusChip';
import DeleteConfirmationModal from '@/components/shared/DeleteConfirmationModal';
import { PROPERTY_STATUS_VALUES } from '@/config';

interface PropertiesTabProps {
  properties: Property[];
  projectId: string;
  onDelete: (propertyId: string) => void;
  onRefresh?: () => void;
}

const PropertiesTab: React.FC<PropertiesTabProps> = ({ properties, onDelete, onRefresh }) => {
  const router = useRouter();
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
      await onDelete(deleteModal.property.id);
      setDeleteModal({ open: false, property: null, loading: false });
      onRefresh?.();
    } catch (error) {
      // Error handling is done in the parent component
      setDeleteModal(prev => ({ ...prev, loading: false }));
    }
  };

  const handleDeleteCancel = () => {
    if (deleteModal.loading) return; // Prevent closing while deleting
    setDeleteModal({ open: false, property: null, loading: false });
  };

  // Column definitions for the properties table
  const columns: ColumnDefinition<Property>[] = [
    {
      id: 'image',
      label: 'Zdjęcie',
      align: 'center',
      width: 80,
      render: (property) => (
        <Avatar
          src={getSupabaseImageUrl(property.primary_image)}
          alt={`Zdjęcie ${property.identifier}`}
          sx={{ 
            width: 48, 
            height: 48, 
            borderRadius: 1,
            bgcolor: 'grey.100',
            '& img': {
              objectFit: 'cover',
            }
          }}
          variant="rounded"
          onError={(e) => {
            // Hide broken image and show placeholder
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        >
          <ImageIcon color="disabled" fontSize="small" />
        </Avatar>
      ),
    },
    {
      id: 'identifier',
      label: 'Identyfikator',
      align: 'left',
      width: 120,
    },
    {
      id: 'type',
      label: 'Typ',
      align: 'left',
      width: 100,
    },
    {
      id: 'floor_area',
      label: 'Powierzchnia (m²)',
      align: 'right',
      width: 120,
      render: (property) => `${property.floor_area} m²`,
    },
    {
      id: 'rooms',
      label: 'Pokoje',
      align: 'center',
      width: 80,
    },
    {
      id: 'price_total',
      label: 'Cena całkowita',
      align: 'right',
      width: 140,
      render: (property) => formatCurrency(property.price_total),
    },
    {
      id: 'price_per_sqm',
      label: 'Cena za m²',
      align: 'right',
      width: 120,
      render: (property) => `${formatCurrency(property.price_per_sqm)}/m²`,
    },
    {
      id: 'status',
      label: 'Status',
      align: 'center',
      width: 120,
      render: (property) => <StatusChip status={property.status} />,
    },
  ];

  // Row actions for the properties table
  const rowActions: ActionButton<Property>[] = [
    {
      label: 'Edytuj',
      icon: <EditIcon />,
      onClick: (property) => router.push(`/admin/properties/${property.id}/edit`),
      color: 'primary',
      size: 'small',
     
    },
    {
      label: 'Usuń',
      icon: <DeleteIcon />,
      onClick: handleDeleteClick,
      color: 'error',
      size: 'small',
      disabled: (property) => property.status === PROPERTY_STATUS_VALUES.SOLD, // Can't delete sold properties
    },
  ];

  return (
    <>
      <DataTable
        title={`Nieruchomości (${properties.length})`}
        subtitle={properties.length > 0 ? `Zarządzaj nieruchomościami w tym projekcie` : undefined}
        data={properties}
        columns={columns}
        keyField="id"
        headerActions={[
          {
            label: 'Dodaj nieruchomość',
            icon: <AddIcon />,
            onClick: () => router.push(`/admin/properties/create`),
            variant: 'contained',
            color: 'primary',
          },
        ]}
        rowActions={rowActions}
        enablePagination={true}
        defaultRowsPerPage={10}
        rowsPerPageOptions={[5, 10, 25]}
        emptyMessage="Brak nieruchomości w tym projekcie. Dodaj pierwszą nieruchomość."
        dense={false}
      />

      <DeleteConfirmationModal
        open={deleteModal.open}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        loading={deleteModal.loading}
        title="Usuń nieruchomość"
        itemName={deleteModal.property?.identifier}
        message={deleteModal.property ? 
          `Czy na pewno chcesz usunąć nieruchomość "${deleteModal.property.identifier}"? 
          Ta operacja jest nieodwracalna i spowoduje usunięcie wszystkich powiązanych danych.` 
          : undefined}
        confirmButtonText="Usuń nieruchomość"
      />
    </>
  );
};

export default PropertiesTab;
