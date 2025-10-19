import { Property, Investment } from '@/types';
import { PROPERTY_STATUS_VALUES } from '@/config';

export const filterProperties = (
  properties: Property[],
  filters: {
    searchTerm: string;
    statusFilter: string;
    investmentFilter: string;
    minPrice: string;
    maxPrice: string;
  }
): Property[] => {
  return properties.filter(property => {
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesSearch = 
        property.identifier.toLowerCase().includes(searchLower) ||
        property.type.toLowerCase().includes(searchLower) ||
        property.investment?.name.toLowerCase().includes(searchLower) 
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters.statusFilter !== 'all' && property.status !== filters.statusFilter) {
      return false;
    }

    // Investment filter
    if (filters.investmentFilter !== 'all') {
      if (filters.investmentFilter === 'none') {
        // Show only properties without investment
        if (property.investment_id !== null) return false;
      } else {
        // Show only properties from specific investment
        if (property.investment_id !== filters.investmentFilter) return false;
      }
    }

    // Price filters
    if (filters.minPrice && property.price_total < parseFloat(filters.minPrice)) {
      return false;
    }

    if (filters.maxPrice && property.price_total > parseFloat(filters.maxPrice)) {
      return false;
    }

    return true;
  });
};

export const sortProperties = (properties: Property[], sortBy: string): Property[] => {
  return [...properties].sort((a, b) => {
    switch (sortBy) {
      case 'price_asc':
        return a.price_total - b.price_total;
      case 'price_desc':
        return b.price_total - a.price_total;
      case 'area_asc':
        return a.floor_area - b.floor_area;
      case 'area_desc':
        return b.floor_area - a.floor_area;
      case 'rooms_asc':
        return a.rooms - b.rooms;
      case 'rooms_desc':
        return b.rooms - a.rooms;
      case 'updated_desc':
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      case 'updated_asc':
        return new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
      default:
        return 0;
    }
  });
};

export const getPropertyStats = (properties: Property[]) => {
  const available = properties.filter(p => p.status === PROPERTY_STATUS_VALUES.AVAILABLE).length;
  const reserved = properties.filter(p => p.status === PROPERTY_STATUS_VALUES.RESERVED).length;
  const sold = properties.filter(p => p.status === PROPERTY_STATUS_VALUES.SOLD).length;
  
  return {
    available,
    reserved,
    sold,
    total: properties.length,
    availablePercentage: properties.length > 0 ? (available / properties.length) * 100 : 0,
    reservedPercentage: properties.length > 0 ? (reserved / properties.length) * 100 : 0,
    soldPercentage: properties.length > 0 ? (sold / properties.length) * 100 : 0
  };
};

export const getInvestmentStats = (investments: Investment[]) => {
  const active = investments.filter(p => !p.sales_end_date).length;
  const completed = investments.filter(p => p.sales_end_date).length;
  
  return {
    active,
    completed,
    total: investments.length
  };
};
