import React, { useState, ReactNode } from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  IconButton,
} from '@mui/material';

export interface ColumnDefinition<T = any> {
  id: string;
  label: string;
  render?: (item: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string | number;
  sortable?: boolean;
}

export interface ActionButton<T = any> {
  label: string;
  icon?: ReactNode;
  onClick: (item: T) => void;
  color?: 'inherit' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  disabled?: (item: T) => boolean;
}

export interface DataTableProps<T = any> {
  // Header
  title: string;
  subtitle?: string;
  
  // Data
  data: T[];
  columns: ColumnDefinition<T>[];
  keyField?: string;
  
  // Actions
  headerActions?: {
    label: string;
    icon?: ReactNode;
    onClick: () => void;
    variant?: 'text' | 'outlined' | 'contained';
    color?: 'inherit' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  }[];
  rowActions?: ActionButton<T>[];
  
  // Pagination
  enablePagination?: boolean;
  defaultRowsPerPage?: number;
  rowsPerPageOptions?: number[];
  
  // Styling
  sx?: any;
  dense?: boolean;
  
  // Loading & Empty states
  loading?: boolean;
  emptyMessage?: string;
  
  // Custom render functions
  renderEmptyState?: () => ReactNode;
  renderLoadingState?: () => ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  title,
  subtitle,
  data,
  columns,
  keyField = 'id',
  headerActions,
  rowActions,
  enablePagination = true,
  defaultRowsPerPage = 5,
  rowsPerPageOptions = [5, 10, 25, 50],
  sx,
  dense = false,
  loading = false,
  emptyMessage = 'Brak danych do wyświetlenia',
  renderEmptyState,
  renderLoadingState,
}: DataTableProps<T>) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Calculate paginated data
  const paginatedData = enablePagination
    ? data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    : data;

  const renderCell = (item: T, column: ColumnDefinition<T>): ReactNode => {
    if (column.render) {
      return column.render(item);
    }
    
    // Default rendering - access nested properties using dot notation
    const value = column.id.split('.').reduce((obj, key) => obj?.[key], item);
    
    // Convert the value to a ReactNode
    if (value === null || value === undefined) {
      return '-';
    }
    
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      return String(value);
    }
    
    // For complex objects, stringify them (you might want to customize this)
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    
    return String(value);
  };

  const renderRowActions = (item: T) => {
    if (!rowActions || rowActions.length === 0) return null;

    return (
      <TableCell>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {rowActions.map((action, index) => {
            const isDisabled = action.disabled ? action.disabled(item) : false;
            
            if (action.icon) {
              return (
                <IconButton
                  key={index}
                  size={action.size || 'small'}
                  color={action.color || 'primary'}
                  onClick={() => action.onClick(item)}
                  disabled={isDisabled}
                  title={action.label}
                >
                  {action.icon}
                </IconButton>
              );
            }

            return (
              <Button
                key={index}
                size={action.size || 'small'}
                variant={action.variant || 'text'}
                color={action.color || 'primary'}
                onClick={() => action.onClick(item)}
                disabled={isDisabled}
              >
                {action.label}
              </Button>
            );
          })}
        </Box>
      </TableCell>
    );
  };

  const renderEmptyOrLoadingState = () => {
    if (loading && renderLoadingState) {
      return renderLoadingState();
    }
    
    if (loading) {
      return (
        <TableRow>
          <TableCell colSpan={columns.length + (rowActions ? 1 : 0)} align="center">
            Ładowanie...
          </TableCell>
        </TableRow>
      );
    }

    if (data.length === 0 && renderEmptyState) {
      return renderEmptyState();
    }

    if (data.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={columns.length + (rowActions ? 1 : 0)} align="center">
            {emptyMessage}
          </TableCell>
        </TableRow>
      );
    }

    return null;
  };

  return (
    <Card sx={sx}>
      <CardContent>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h6">{title}</Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          {headerActions && headerActions.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {headerActions.map((action, index) => (
                <Button
                  key={index}
                  variant={action.variant || 'contained'}
                  color={action.color || 'primary'}
                  startIcon={action.icon}
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              ))}
            </Box>
          )}
        </Box>

        {/* Table */}
        <TableContainer component={Paper} variant="outlined">
          <Table size={dense ? 'small' : 'medium'}>
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align || 'left'}
                    style={{ width: column.width }}
                  >
                    {column.label}
                  </TableCell>
                ))}
                {rowActions && rowActions.length > 0 && (
                  <TableCell align="center">Akcje</TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.length === 0 || loading ? (
                renderEmptyOrLoadingState()
              ) : (
                paginatedData.map((item) => (
                  <TableRow key={item[keyField]}>
                    {columns.map((column) => (
                      <TableCell
                        key={column.id}
                        align={column.align || 'left'}
                      >
                        {renderCell(item, column)}
                      </TableCell>
                    ))}
                    {renderRowActions(item)}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {enablePagination && data.length > 0 && (
            <TablePagination
              component="div"
              count={data.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage="Wierszy na stronę:"
              rowsPerPageOptions={rowsPerPageOptions}
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} z ${count !== -1 ? count : `więcej niż ${to}`}`
              }
            />
          )}
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default DataTable;
