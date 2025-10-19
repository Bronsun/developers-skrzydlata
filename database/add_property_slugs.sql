-- Add slug column to properties table
ALTER TABLE properties ADD COLUMN IF NOT EXISTS slug VARCHAR(255);

-- Create an index on the slug column for better performance
CREATE INDEX IF NOT EXISTS idx_properties_slug ON properties(slug);

-- Add unique constraint on slug to ensure uniqueness
ALTER TABLE properties ADD CONSTRAINT IF NOT EXISTS unique_property_slug UNIQUE (slug);

-- Function to slugify text (converts to URL-friendly format)
CREATE OR REPLACE FUNCTION slugify(input_text TEXT) 
RETURNS TEXT AS $$
BEGIN
  IF input_text IS NULL THEN
    RETURN '';
  END IF;
  
  RETURN lower(
    regexp_replace(
      regexp_replace(
        regexp_replace(
          regexp_replace(
            regexp_replace(
              regexp_replace(
                regexp_replace(
                  regexp_replace(
                    regexp_replace(
                      regexp_replace(
                        trim(input_text),
                        '[ąĄ]', 'a', 'gi'
                      ),
                      '[ćĆ]', 'c', 'gi'
                    ),
                    '[ęĘ]', 'e', 'gi'
                  ),
                  '[łŁ]', 'l', 'gi'
                ),
                '[ńă]', 'n', 'gi'
              ),
              '[óÓ]', 'o', 'gi'
            ),
            '[śŚ]', 's', 'gi'
          ),
          '[źźŹŻżŻ]', 'z', 'gi'
        ),
        '[^a-z0-9]+', '-', 'gi'
      ),
      '^-+|-+$', '', 'gi'
    )
  );
END;
$$ LANGUAGE plpgsql;

-- Function to generate property slug
CREATE OR REPLACE FUNCTION generate_property_slug(property_name TEXT, property_identifier TEXT)
RETURNS TEXT AS $$
DECLARE
  name_slug TEXT;
  identifier_slug TEXT;
  final_slug TEXT;
  counter INTEGER := 0;
  temp_slug TEXT;
BEGIN
  -- Slugify name and identifier
  name_slug := slugify(property_name);
  identifier_slug := slugify(property_identifier);
  
  -- Combine them
  final_slug := name_slug || '-' || identifier_slug;
  
  -- Ensure uniqueness by adding counter if needed
  temp_slug := final_slug;
  WHILE EXISTS (SELECT 1 FROM properties WHERE slug = temp_slug) LOOP
    counter := counter + 1;
    temp_slug := final_slug || '-' || counter::TEXT;
  END LOOP;
  
  RETURN temp_slug;
END;
$$ LANGUAGE plpgsql;

-- Update existing properties with generated slugs
UPDATE properties 
SET slug = generate_property_slug(name, identifier)
WHERE slug IS NULL OR slug = '';

-- Create a trigger to automatically generate slug on insert/update
CREATE OR REPLACE FUNCTION trigger_generate_property_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    NEW.slug := generate_property_slug(NEW.name, NEW.identifier);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists and create new one
DROP TRIGGER IF EXISTS properties_slug_trigger ON properties;
CREATE TRIGGER properties_slug_trigger
  BEFORE INSERT OR UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION trigger_generate_property_slug();
