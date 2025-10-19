-- Add legal fields to company_info table for CSV export compliance
-- Run this in Supabase SQL Editor

ALTER TABLE company_info 
ADD COLUMN IF NOT EXISTS legal_form TEXT,
ADD COLUMN IF NOT EXISTS krs_number TEXT,
ADD COLUMN IF NOT EXISTS ceidg_number TEXT,
ADD COLUMN IF NOT EXISTS nip_number TEXT,
ADD COLUMN IF NOT EXISTS regon_number TEXT,
ADD COLUMN IF NOT EXISTS fax_number TEXT,
ADD COLUMN IF NOT EXISTS registered_address TEXT,
ADD COLUMN IF NOT EXISTS voivodeship TEXT,
ADD COLUMN IF NOT EXISTS county TEXT,
ADD COLUMN IF NOT EXISTS municipality TEXT,
ADD COLUMN IF NOT EXISTS city TEXT,
ADD COLUMN IF NOT EXISTS street TEXT,
ADD COLUMN IF NOT EXISTS building_number TEXT,
ADD COLUMN IF NOT EXISTS apartment_number TEXT,
ADD COLUMN IF NOT EXISTS postal_code TEXT;

-- Update existing company record with BUD HAUS data
UPDATE company_info SET
  legal_form = 'spółka z ograniczoną odpowiedzialnością',
  krs_number = '0001111706',
  nip_number = '7262706012',
  regon_number = '528931209',
  registered_address = 'UL. ELIZY ORZESZKOWEJ 42, 91-479 ŁÓDŹ',
  voivodeship = 'łódzkie',
  county = 'Łódź',
  municipality = 'Łódź',
  city = 'Łódź',
  street = 'UL. ELIZY ORZESZKOWEJ',
  building_number = '42',
  postal_code = '91-479'
WHERE id = (SELECT id FROM company_info LIMIT 1);

-- If no company record exists, create one
INSERT INTO company_info (
  name,
  office_address,
  business_address,
  contact_email,
  contact_phone,
  website_url,
  legal_form,
  krs_number,
  nip_number,
  regon_number,
  registered_address,
  voivodeship,
  county,
  municipality,
  city,
  street,
  building_number,
  postal_code
) 
SELECT 
  'BUD HAUS SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ',
  'UL. ELIZY ORZESZKOWEJ 42, 91-479 ŁÓDŹ',
  'UL. ELIZY ORZESZKOWEJ 42, 91-479 ŁÓDŹ',
  'kontakt@budhaus.pl',
  '+48502532859',
  'https://budhaus.pl',
  'spółka z ograniczoną odpowiedzialnością',
  '0001111706',
  '7262706012',
  '528931209',
  'UL. ELIZY ORZESZKOWEJ 42, 91-479 ŁÓDŹ',
  'łódzkie',
  'Łódź',
  'Łódź',
  'Łódź',
  'UL. ELIZY ORZESZKOWEJ',
  '42',
  '91-479'
WHERE NOT EXISTS (SELECT 1 FROM company_info);
