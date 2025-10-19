import { useState, useMemo } from 'react';

export interface TableFilters {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  [key: string]: any;
}

export interface UseTableStateOptions {
  defaultRowsPerPage?: number;
  defaultFilters?: TableFilters;
}

export interface UseTableStateReturn<T> {
  // Pagination
  page: number;
  rowsPerPage: number;
  setPage: (page: number) => void;
  setRowsPerPage: (rowsPerPage: number) => void;
  
  // Filtering
  filters: TableFilters;
  setFilters: (filters: TableFilters) => void;
  updateFilter: (key: string, value: any) => void;
  clearFilters: () => void;
  
  // Sorting
  sortBy: string | null;
  sortDirection: 'asc' | 'desc';
  setSorting: (field: string | null, direction?: 'asc' | 'desc') => void;
  
  // Data processing
  processData: (data: T[]) => {
    filteredData: T[];
    sortedData: T[];
    paginatedData: T[];
    totalCount: number;
    filteredCount: number;
  };
  
  // Utilities
  resetPagination: () => void;
  resetAll: () => void;
}

export function useTableState<T extends Record<string, any>>(
  options: UseTableStateOptions = {}
): UseTableStateReturn<T> {
  const { defaultRowsPerPage = 5, defaultFilters = {} } = options;
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);
  
  // Filtering state
  const [filters, setFilters] = useState<TableFilters>(defaultFilters);
  
  // Sorting state
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  
  // Update a single filter
  const updateFilter = (key: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
    setPage(0); // Reset to first page when filtering
  };
  
  // Clear all filters
  const clearFilters = () => {
    setFilters(defaultFilters);
    setPage(0);
  };
  
  // Set sorting
  const setSorting = (field: string | null, direction: 'asc' | 'desc' = 'asc') => {
    setSortBy(field);
    setSortDirection(direction);
    setPage(0);
  };
  
  // Reset pagination
  const resetPagination = () => {
    setPage(0);
  };
  
  // Reset all state
  const resetAll = () => {
    setPage(0);
    setFilters(defaultFilters);
    setSortBy(null);
    setSortDirection('asc');
  };
  
  // Process data (filter, sort, paginate)
  const processData = useMemo(() => {
    return (data: T[]) => {
      const totalCount = data.length;
      
      // Apply filters
      let filteredData = data.filter(item => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value || value === '') return true;
          
          // Handle different filter types
          if (key === 'search') {
            const searchTerm = String(value).toLowerCase();
            return Object.values(item).some(itemValue => 
              String(itemValue).toLowerCase().includes(searchTerm)
            );
          }
          
          if (key === 'dateFrom' && item.created_at) {
            return new Date(item.created_at) >= new Date(value);
          }
          
          if (key === 'dateTo' && item.created_at) {
            return new Date(item.created_at) <= new Date(value);
          }
          
          // Default: exact match or includes for strings
          const itemValue = getNestedValue(item, key);
          if (typeof itemValue === 'string') {
            return itemValue.toLowerCase().includes(String(value).toLowerCase());
          }
          
          return itemValue === value;
        });
      });
      
      const filteredCount = filteredData.length;
      
      // Apply sorting
      let sortedData = [...filteredData];
      if (sortBy) {
        sortedData.sort((a, b) => {
          const aValue = getNestedValue(a, sortBy);
          const bValue = getNestedValue(b, sortBy);
          
          // Handle different types
          if (typeof aValue === 'string' && typeof bValue === 'string') {
            const comparison = aValue.localeCompare(bValue, 'pl-PL');
            return sortDirection === 'asc' ? comparison : -comparison;
          }
          
          if (typeof aValue === 'number' && typeof bValue === 'number') {
            return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
          }
          
          if (aValue instanceof Date && bValue instanceof Date) {
            const comparison = aValue.getTime() - bValue.getTime();
            return sortDirection === 'asc' ? comparison : -comparison;
          }
          
          // Fallback to string comparison
          const aStr = String(aValue);
          const bStr = String(bValue);
          const comparison = aStr.localeCompare(bStr, 'pl-PL');
          return sortDirection === 'asc' ? comparison : -comparison;
        });
      }
      
      // Apply pagination
      const startIndex = page * rowsPerPage;
      const endIndex = startIndex + rowsPerPage;
      const paginatedData = sortedData.slice(startIndex, endIndex);
      
      return {
        filteredData,
        sortedData,
        paginatedData,
        totalCount,
        filteredCount,
      };
    };
  }, [filters, sortBy, sortDirection, page, rowsPerPage]);
  
  return {
    // Pagination
    page,
    rowsPerPage,
    setPage,
    setRowsPerPage: (newRowsPerPage: number) => {
      setRowsPerPage(newRowsPerPage);
      setPage(0); // Reset to first page
    },
    
    // Filtering
    filters,
    setFilters,
    updateFilter,
    clearFilters,
    
    // Sorting
    sortBy,
    sortDirection,
    setSorting,
    
    // Data processing
    processData,
    
    // Utilities
    resetPagination,
    resetAll,
  };
}

// Helper function to get nested object values using dot notation
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

export default useTableState;
