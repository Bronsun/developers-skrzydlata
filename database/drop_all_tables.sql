-- Drop all tables for Developer Price Transparency App
-- This will completely clean the database including user management
-- Use with caution - all data will be lost!

-- ============================================================================
-- DROP ALL TRIGGERS FIRST
-- ============================================================================

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
DROP TRIGGER IF EXISTS properties_price_history_trigger ON properties;
DROP TRIGGER IF EXISTS properties_initial_price_history_trigger ON properties;

-- ============================================================================
-- DROP ALL FUNCTIONS
-- ============================================================================

DROP FUNCTION IF EXISTS public.handle_new_user();
DROP FUNCTION IF EXISTS update_updated_at_column();
DROP FUNCTION IF EXISTS create_property_price_history();
DROP FUNCTION IF EXISTS create_initial_property_price_history();

-- ============================================================================
-- DROP ALL POLICIES (RLS)
-- ============================================================================

-- Drop policies for investments
DROP POLICY IF EXISTS "Public read access for investments" ON investments;
DROP POLICY IF EXISTS "Admin can manage investments" ON investments;

-- Drop policies for properties
DROP POLICY IF EXISTS "Public read access for properties" ON properties;
DROP POLICY IF EXISTS "Admin can manage properties" ON properties;

-- Drop policies for property_additional_costs
DROP POLICY IF EXISTS "Public read access for property_additional_costs" ON property_additional_costs;
DROP POLICY IF EXISTS "Admin can manage property additional costs" ON property_additional_costs;

-- Drop policies for property_price_history
DROP POLICY IF EXISTS "Public read access for property_price_history" ON property_price_history;
DROP POLICY IF EXISTS "Admin can insert property price history" ON property_price_history;

-- Drop policies for company_info
DROP POLICY IF EXISTS "Public read access for company_info" ON company_info;
DROP POLICY IF EXISTS "Admin can manage company info" ON company_info;

-- Drop policies for user_profiles
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own basic info" ON user_profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Admins can insert profiles" ON user_profiles;

-- Drop storage policies (handle if they exist)
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'Authenticated can upload'
  ) THEN
    EXECUTE 'DROP POLICY "Authenticated can upload" ON storage.objects';
  END IF;
END $$;

-- ============================================================================
-- DROP ALL INDEXES
-- ============================================================================

DROP INDEX IF EXISTS idx_company_info_singleton;
DROP INDEX IF EXISTS idx_properties_investment_id;
DROP INDEX IF EXISTS idx_properties_type;
DROP INDEX IF EXISTS idx_properties_status;
DROP INDEX IF EXISTS idx_properties_identifier;
DROP INDEX IF EXISTS idx_property_additional_costs_property_id;
DROP INDEX IF EXISTS idx_property_price_history_property_id;
DROP INDEX IF EXISTS idx_property_price_history_change_date;
DROP INDEX IF EXISTS idx_user_profiles_is_admin;
DROP INDEX IF EXISTS idx_user_profiles_is_active;
DROP INDEX IF EXISTS idx_user_profiles_email;

-- ============================================================================
-- DROP ALL TABLES (in reverse dependency order)
-- ============================================================================

-- Drop tables with foreign keys first
DROP TABLE IF EXISTS property_additional_costs CASCADE;
DROP TABLE IF EXISTS property_price_history CASCADE;
DROP TABLE IF EXISTS user_profiles CASCADE;
DROP TABLE IF EXISTS properties CASCADE;

-- Drop remaining tables
DROP TABLE IF EXISTS investments CASCADE;
DROP TABLE IF EXISTS company_info CASCADE;

-- Legacy tables cleanup (in case old schema still exists)
DROP TABLE IF EXISTS price_history CASCADE;
DROP TABLE IF EXISTS unit_additional_costs CASCADE;
DROP TABLE IF EXISTS units CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
