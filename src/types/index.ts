import { PROPERTY_STATUS_VALUES } from '@/config';

export interface User {
  id: string;
  email?: string;
  created_at: string;
  updated_at?: string;
  last_sign_in_at?: string;
  email_confirmed_at?: string;
  role?: 'admin' | 'developer';
  user_metadata?: {
    full_name?: string;
    first_name?: string;
    last_name?: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
  is_active: boolean;
  
  // Role permissions
  is_admin: boolean;
  can_edit: boolean;
  can_delete: boolean;
  
  // Additional metadata
  notes?: string;
  created_by?: string;
}

export interface UserPermissions {
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canManageUsers: boolean;
  isAdmin: boolean;
}

export interface CompanyInfo {
  id: string;
  name: string;
  office_address: string;
  business_address: string;
  contact_email: string;
  contact_phone: string;
  website_url?: string;
  legal_form?: string;
  krs_number?: string;
  ceidg_number?: string;
  nip_number?: string;
  regon_number?: string;
  fax_number?: string;
  registered_address?: string;
  voivodeship?: string;
  county?: string;
  municipality?: string;
  city?: string;
  street?: string;
  building_number?: string;
  apartment_number?: string;
  postal_code?: string;
  created_at: string;
  updated_at: string;
}

export interface Investment {
  id: string;
  name: string;
  sales_office_address: string;
  prospectus_url?: string;
  primary_image?: string;
  gallery_images?: string[];
  sales_start_date: string;
  sales_end_date?: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Property {
  id: string;
  investment_id?: string | null;
  identifier: string;
  name: string;
  slug?: string;
  type: string;
  description?: string;
  rental?: boolean;
  floor_area: number;
  rooms: number;
  price_total: number;
  price_per_sqm: number;
  status: (typeof PROPERTY_STATUS_VALUES)[keyof typeof PROPERTY_STATUS_VALUES];
  market: string;
  
  // Additional property details
  energy_certificate?: string;
  seller_type?: string;
  video_url?: string;
  virtual_tour_url?: string;
  land_development_plan?: string;
  
  // Location details
  city?: string;
  district?: string;
  street?: string;
  house_number?: string;
  flat_number?: string;
  postal_code?: string;
  latitude?: number;
  longitude?: number;
  
  // Building details
  type_of_building?: string;
  construction_year?: number;
  floor?: number;
  total_floors?: number;
  building_material?: string;
  heating_type?: string;
  windows_type?: string;
  roof_type?: string;
  
  // Land details
  type_of_land?: string;
  dimensions?: string;
  fencing?: boolean;
  place_of_land?: string;
  
  // Financial details
  standard_of_finish?: string;
  maintenance_fee?: number;
  maintenance_fee_currency?: string;
  form_of_ownership?: string;
  
  // Availability and features
  available_from?: string;
  available_media?: string[];
  available_agd?: string[];
  available_security?: string[];
  available_intended_use?: string[];
  available_type_of_entrance?: string[];
  additional_features?: string[];
  
  // Selling details
  remote_selling?: boolean;
  name_of_seller?: string;
  contact_email?: string;
  contact_phone?: string;
  
  // Media
  primary_image?: string;
  gallery_images?: string[];
  
  // Timestamps
  created_at: string;
  updated_at: string;
  
  // Relations
  investment?: Investment;
  additional_costs?: PropertyAdditionalCost[];
  price_history?: PriceHistory[];
}

export interface PropertyAdditionalCost {
  id: string;
  property_id: string;
  name: string;
  price: number;
}

export interface PriceHistory {
  id: string;
  property_id: string;
  change_date: string;
  snapshot: {
    price_total: number;
    price_per_sqm: number;
    additional_costs: PropertyAdditionalCost[];
  };
}
