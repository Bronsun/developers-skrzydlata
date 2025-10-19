import React, { useMemo, useState } from 'react';
import { Chip, Typography } from '@mui/material';
import { Edit as EditIcon, Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { formatDate } from '@/lib/utils';
import { db } from '@/lib/supabase';
import DeleteConfirmationModal from '@/components/shared/DeleteConfirmationModal';
import { DataTable, ColumnDefinition, ActionButton } from '@/components/ui/DataTable';

interface InvestmentsTableProps {
  investments: any[];
  properties: any[];
  page: number;
  rowsPerPage: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  router: any;
  loading?: boolean;
  onInvestmentDeleted?: () => void;
}

const getinvestmentstatusColor = (isActive: boolean) =>
  isActive ? 'success' : 'default';

export default function InvestmentsTable({ 
  investments, 
  properties, 
  router, 
  loading = false,
  onInvestmentDeleted
}: InvestmentsTableProps) {
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    investment: any | null;
    loading: boolean;
  }>({
    open: false,
    investment: null,
    loading: false
  });

  const handleDeleteClick = (investment: any) => {
    setDeleteModal({
      open: true,
      investment,
      loading: false
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.investment) return;

    setDeleteModal(prev => ({ ...prev, loading: true }));

    try {
      await db.deleteInvestment(deleteModal.investment.id);
      setDeleteModal({ open: false, investment: null, loading: false });
      
      // Call the callback to refresh the data
      if (onInvestmentDeleted) {
        onInvestmentDeleted();
      }
    } catch (error) {
      console.error('Error deleting investment:', error);
      setDeleteModal(prev => ({ ...prev, loading: false }));
      // TODO: Add error toast notification here
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ open: false, investment: null, loading: false });
  };
  // Enhance investments data with property counts
  const enhancedinvestments = useMemo(() => {
    return investments.map(investment => {
      const investmentProperties = properties.filter((p: any) => p.investment_id === investment.id);
      const isActive = !investment.sales_end_date;
      return {
        ...investment,
        propertyCount: investmentProperties.length,
        isActive
      };
    });
  }, [investments, properties]);

  const columns: ColumnDefinition[] = [
    {
      id: 'name',
      label: 'Nazwa',
      render: (investment: any) => (
        <Typography variant="body2" fontWeight="bold">
          {investment.name}
        </Typography>
      )
    },
    {
      id: 'sales_office_address',
      label: 'Biuro sprzedaży',
      render: (investment: any) => investment.sales_office_address || 'Nie podano'
    },
    {
      id: 'sales_start_date',
      label: 'Start sprzedaży',
      render: (investment: any) => 
        investment.sales_start_date ? formatDate(investment.sales_start_date) : 'Nie określono'
    },
    {
      id: 'sales_end_date',
      label: 'Koniec sprzedaży',
      render: (investment: any) => 
        investment.sales_end_date ? formatDate(investment.sales_end_date) : 'W trakcie'
    },
    {
      id: 'status',
      label: 'Status',
      render: (investment: any) => (
        <Chip
          label={investment.isActive ? 'Aktywna' : 'Zakończona'}
          color={getinvestmentstatusColor(investment.isActive)}
          size="small"
        />
      )
    },
    {
      id: 'propertyCount',
      label: 'Liczba nieruchomości',
      render: (investment: any) => investment.propertyCount
    }
  ];

  const rowActions: ActionButton[] = [
    {
      label: 'Zarządzaj',
      icon: <EditIcon />,
      onClick: (investment: any) => router.push(`/admin/investments/${investment.id}`),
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

  const headerActions = [
    {
      label: 'Nowa inwestycja',
      icon: <AddIcon />,
      onClick: () => router.push('/admin/investments/create'),
      variant: 'contained' as const,
      color: 'primary' as const
    }
  ];

  return (
    <>
      <DataTable
        title="Inwestycje"
        data={enhancedinvestments}
        columns={columns}
        rowActions={rowActions}
        headerActions={headerActions}
        defaultRowsPerPage={5}
        rowsPerPageOptions={[5, 10, 25]}
        keyField="id"
        loading={loading}
      />

      <DeleteConfirmationModal
        open={deleteModal.open}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        loading={deleteModal.loading}
        title="Usuń inwestycję"
        itemName={deleteModal.investment?.name}
        message={
          deleteModal.investment?.propertyCount > 0
            ? `Czy na pewno chcesz usunąć inwestycję "${deleteModal.investment?.name}"? Ta operacja jest nieodwracalna i usunie również wszystkie powiązane nieruchomości (${deleteModal.investment?.propertyCount} szt.) oraz ich dane.`
            : `Czy na pewno chcesz usunąć inwestycję "${deleteModal.investment?.name}"? Ta operacja jest nieodwracalna.`
        }
      />
    </>
  );
}
