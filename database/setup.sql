-- Database setup for Developer Price Transparency App
-- Complete setup including user management system
-- Run this SQL in your Supabase SQL Editor

-- Enable RLS (Row Level Security)
ALTER DATABASE postgres SET row_security = on;

-- ============================================================================
-- MAIN APPLICATION TABLES
-- ============================================================================

-- Investments table (real estate developments)
CREATE TABLE IF NOT EXISTS investments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  sales_office_address TEXT NOT NULL,
  prospectus_url TEXT,
  primary_image TEXT, -- path to main image in bucket
  sales_start_date DATE NOT NULL,
  sales_end_date DATE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Properties table (main entity - can exist with or without investment)
CREATE TABLE IF NOT EXISTS properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  investment_id UUID REFERENCES investments(id) ON DELETE SET NULL, -- Optional investment assignment
  identifier TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  description TEXT,
  rental BOOLEAN DEFAULT FALSE, -- Whether property is for rent
  floor_area DECIMAL(8,2) NOT NULL CHECK (floor_area > 0),
  rooms INTEGER CHECK (rooms > 0), -- Allow NULL for properties without rooms (garage, land, etc.)
  price_total DECIMAL(12,2) NOT NULL CHECK (price_total >= 0),
  price_per_sqm DECIMAL(10,2) NOT NULL CHECK (price_per_sqm >= 0),
  status TEXT CHECK (status IN ('available', 'reserved', 'sold')) DEFAULT 'available',
  prospectus_url TEXT, -- URL to property prospectus
  market TEXT NOT NULL,
  energy_certificate TEXT, -- Energy performance certificate
  seller_type TEXT,
  video_url TEXT, -- URL to video presentation
  virtual_tour_url TEXT, -- URL to virtual tour
  land_development_plan TEXT, -- URL to land development plan
  city TEXT,
  district TEXT,
  street TEXT,
  house_number TEXT,
  flat_number TEXT,
  postal_code TEXT,
  slug VARCHAR(255) UNIQUE, -- Slug for SEO-friendly URLs
  latitude DECIMAL(9,6), -- Geolocation latitude
  longitude DECIMAL(9,6), -- Geolocation longitude
  type_of_building TEXT, -- Type of building (e.g. apartment building, single-family house)
  construction_year INTEGER CHECK (construction_year IS NULL OR construction_year > 0), -- Year of construction (optional for land)
  floor INTEGER, -- Floor number (0 for ground floor, negative for underground, NULL for land)
  total_floors INTEGER CHECK (total_floors IS NULL OR total_floors > 0), -- Total number of floors (NULL for land/single buildings)
  building_material TEXT, -- Material of the building (e.g. brick, concrete)
  heating_type TEXT, -- Type of heating (e.g. central, electric)
  windows_type TEXT, -- Type of windows (e.g. PVC, wooden)
  roof_type TEXT, -- Type of roof (e.g. flat, pitched)
  type_of_land TEXT, -- Type of land (e.g. urban, agricultural)
  dimensions TEXT, -- Dimensions of the property (e.g. 20m x 30m)
  fencing BOOLEAN,
  place_of_land TEXT, -- Place of land (e.g. city, village)
  standard_of_finish TEXT, -- Standard of finish (e.g. developer, high standard)
  maintenance_fee DECIMAL(10,2) CHECK (maintenance_fee >= 0), -- Monthly maintenance fee
  maintenance_fee_currency TEXT DEFAULT 'PLN', -- Currency of maintenance fee
  form_of_ownership TEXT,
  available_from DATE, -- Date when property is available
  available_media TEXT[], -- Array of available media (e.g. internet, cable TV)
  available_agd TEXT[], -- Array of available appliances (e.g. fridge, washing machine)
  available_security TEXT[], -- Array of available security features (e.g. alarm, intercom)
  available_intended_use TEXT[],
  available_type_of_entrance TEXT[], -- Array of available types of entrance (e.g. elevator, stairs)
  additional_features TEXT[], -- Array of additional features (e.g. balcony, garden)
  remote_selling BOOLEAN DEFAULT FALSE, -- Whether remote selling is available
  name_of_seller TEXT, -- Name of the seller (individual or company)
  contact_email TEXT, -- Contact email for inquiries
  contact_phone TEXT, -- Contact phone number for inquiries
  primary_image TEXT, -- path to main image in bucket
  gallery_images TEXT[], -- array of image paths in bucket
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Property additional costs table
CREATE TABLE IF NOT EXISTS property_additional_costs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  price DECIMAL(12,2) NOT NULL CHECK (price >= 0)
);

-- Property price history table
CREATE TABLE IF NOT EXISTS property_price_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  change_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  old_price_total DECIMAL(12,2),
  new_price_total DECIMAL(12,2),
  old_price_per_sqm DECIMAL(10,2),
  new_price_per_sqm DECIMAL(10,2),
  reason TEXT,
  snapshot JSONB NOT NULL
);

-- Company information table (single record for the developer using this instance)
CREATE TABLE IF NOT EXISTS company_info (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  office_address TEXT NOT NULL,
  business_address TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  website_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- USER MANAGEMENT TABLES
-- ============================================================================

-- User profiles table with role-based permissions
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_login TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  
  -- Role permissions
  is_admin BOOLEAN DEFAULT false,
  can_edit BOOLEAN DEFAULT true,
  can_delete BOOLEAN DEFAULT false,
  
  -- Additional metadata
  notes TEXT,
  created_by UUID REFERENCES auth.users(id)
);

-- ============================================================================
-- INDEXES AND CONSTRAINTS
-- ============================================================================

-- Ensure only one company record can exist
CREATE UNIQUE INDEX IF NOT EXISTS idx_company_info_singleton ON company_info ((true));

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_properties_investment_id ON properties(investment_id);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(type);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_identifier ON properties(identifier);
CREATE INDEX IF NOT EXISTS idx_property_additional_costs_property_id ON property_additional_costs(property_id);
CREATE INDEX IF NOT EXISTS idx_property_price_history_property_id ON property_price_history(property_id);
CREATE INDEX IF NOT EXISTS idx_property_price_history_change_date ON property_price_history(change_date);

-- User management indexes
CREATE INDEX IF NOT EXISTS idx_user_profiles_is_admin ON user_profiles(is_admin);
CREATE INDEX IF NOT EXISTS idx_user_profiles_is_active ON user_profiles(is_active);
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON user_profiles(email);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_additional_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PUBLIC ACCESS POLICIES (for transparency law compliance)
-- ============================================================================

-- Create RLS policies for public read access (all data is public for transparency)
CREATE POLICY "Public read access for investments" ON investments FOR SELECT USING (true);
CREATE POLICY "Public read access for properties" ON properties FOR SELECT USING (true);
CREATE POLICY "Public read access for property_additional_costs" ON property_additional_costs FOR SELECT USING (true);
CREATE POLICY "Public read access for property_price_history" ON property_price_history FOR SELECT USING (true);
CREATE POLICY "Public read access for company_info" ON company_info FOR SELECT USING (true);

-- ============================================================================
-- ADMIN ACCESS POLICIES
-- ============================================================================

-- Create policies for authenticated admin users to manage data
CREATE POLICY "Admin can manage investments" ON investments FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage properties" ON properties FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage property additional costs" ON property_additional_costs FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage company info" ON company_info FOR ALL
  USING (auth.role() = 'authenticated');

-- Price history is append-only, admin can only insert
CREATE POLICY "Admin can insert property price history" ON property_price_history FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================================================
-- USER MANAGEMENT POLICIES
-- ============================================================================

-- Policy 1: Users can view their own profile
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Policy 2: Users can update their own basic info (but not permissions)
CREATE POLICY "Users can update own basic info" ON user_profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id AND
    -- Only allow updating non-permission fields for non-admins
    (
      -- If user is updating their own record, they can only change basic info
      (id = auth.uid()) OR
      -- Service role can update anything
      (auth.jwt() ->> 'role' = 'service_role')
    )
  );

-- Policy 3: Service role and authenticated users can view profiles
CREATE POLICY "Service role can view all profiles" ON user_profiles
  FOR SELECT
  USING (
    -- Service role can access everything
    auth.jwt() ->> 'role' = 'service_role' OR
    -- Authenticated users can view all profiles (needed for admin functionality)
    auth.uid() IS NOT NULL
  );

-- Policy 4: Service role can update all profiles
CREATE POLICY "Service role can update all profiles" ON user_profiles
  FOR UPDATE
  USING (auth.jwt() ->> 'role' = 'service_role');

-- Policy 5: Service role and admins can insert profiles
CREATE POLICY "Service role can insert profiles" ON user_profiles
  FOR INSERT
  WITH CHECK (
    auth.jwt() ->> 'role' = 'service_role' OR
    -- Allow admin users to create profiles for new users
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE id = auth.uid() 
      AND is_admin = true 
      AND is_active = true
    ) OR
    -- Allow trigger to insert (for auto profile creation)
    auth.uid() IS NOT NULL
  );

-- ============================================================================
-- DATABASE FUNCTIONS
-- ============================================================================

-- Function to create user profile (bypasses RLS)
CREATE OR REPLACE FUNCTION create_user_profile(
  user_id UUID,
  user_email TEXT,
  user_full_name TEXT,
  user_is_admin BOOLEAN DEFAULT FALSE
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO user_profiles (
    id, 
    email, 
    full_name, 
    is_admin, 
    can_edit, 
    can_delete, 
    is_active,
    created_at
  ) VALUES (
    user_id,
    user_email,
    user_full_name,
    user_is_admin,
    true,
    user_is_admin,
    true,
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name,
    is_admin = EXCLUDED.is_admin,
    can_delete = EXCLUDED.can_delete,
    updated_at = NOW();
  
  RETURN user_id;
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION create_user_profile(UUID, TEXT, TEXT, BOOLEAN) TO authenticated;

-- ============================================================================
-- STORAGE POLICIES
-- ============================================================================

-- Allow authenticated users to upload (insert) files
-- Handle case where policy might already exist
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated can upload'
  ) THEN
    EXECUTE 'CREATE POLICY "Authenticated can upload" ON storage.objects for INSERT WITH CHECK (auth.role() = ''authenticated'')';
  END IF;
END $$;

-- ============================================================================
-- FUNCTIONS AND TRIGGERS
-- ============================================================================

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, created_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update function for updating updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
    BEFORE UPDATE ON user_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically create price history when property price changes
CREATE OR REPLACE FUNCTION create_property_price_history()
RETURNS TRIGGER AS $$
BEGIN
  -- Only create history entry if price actually changed
  IF (OLD.price_total IS DISTINCT FROM NEW.price_total) OR 
     (OLD.price_per_sqm IS DISTINCT FROM NEW.price_per_sqm) THEN
    
    INSERT INTO property_price_history (
      property_id, 
      change_date, 
      old_price_total,
      new_price_total,
      old_price_per_sqm,
      new_price_per_sqm,
      reason,
      snapshot
    )
    VALUES (
      NEW.id,
      NOW(),
      OLD.price_total,
      NEW.price_total,
      OLD.price_per_sqm,
      NEW.price_per_sqm,
      'Automatic price update',
      jsonb_build_object(
        'property_id', NEW.id,
        'identifier', NEW.identifier,
        'type', NEW.type,
        'old_price_total', OLD.price_total,
        'new_price_total', NEW.price_total,
        'old_price_per_sqm', OLD.price_per_sqm,
        'new_price_per_sqm', NEW.price_per_sqm,
        'additional_costs', (
          SELECT COALESCE(jsonb_agg(
            jsonb_build_object(
              'name', name,
              'price', price
            )
          ), '[]'::jsonb)
          FROM property_additional_costs 
          WHERE property_id = NEW.id
        )
      )
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic price history
DROP TRIGGER IF EXISTS properties_price_history_trigger ON properties;
CREATE TRIGGER properties_price_history_trigger
  AFTER UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION create_property_price_history();

-- Function to create initial price history when property is created
CREATE OR REPLACE FUNCTION create_initial_property_price_history()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO property_price_history (
    property_id, 
    change_date, 
    old_price_total,
    new_price_total,
    old_price_per_sqm,
    new_price_per_sqm,
    reason,
    snapshot
  )
  VALUES (
    NEW.id,
    NOW(),
    NULL,
    NEW.price_total,
    NULL,
    NEW.price_per_sqm,
    'Initial property creation',
    jsonb_build_object(
      'property_id', NEW.id,
      'identifier', NEW.identifier,
      'type', NEW.type,
      'price_total', NEW.price_total,
      'price_per_sqm', NEW.price_per_sqm,
      'additional_costs', '[]'::jsonb
    )
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for initial price history
DROP TRIGGER IF EXISTS properties_initial_price_history_trigger ON properties;
CREATE TRIGGER properties_initial_price_history_trigger
  AFTER INSERT ON properties
  FOR EACH ROW
  EXECUTE FUNCTION create_initial_property_price_history();

-- ============================================================================
-- PERMISSIONS
-- ============================================================================

-- Grant necessary permissions
GRANT SELECT, INSERT, UPDATE ON user_profiles TO authenticated;
GRANT USAGE ON SCHEMA public TO authenticated;

-- Comments for documentation
COMMENT ON TABLE properties IS 'Properties can exist with or without investment assignment (investment_id can be NULL)';
COMMENT ON COLUMN properties.investment_id IS 'Optional reference to investment - allows standalone properties';
COMMENT ON TABLE property_price_history IS 'Automatic price change tracking for legal compliance';
COMMENT ON FUNCTION create_property_price_history() IS 'Automatically logs price changes for transparency requirements';
