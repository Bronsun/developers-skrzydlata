#!/usr/bin/env node

/**
 * Script to populate existing properties with slugs
 * Run this after adding the slug column to the database
 */

const { createClient } = require('@supabase/supabase-js');
const { generatePropertySlug } = require('../src/utils/slugs');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Use service role key for admin operations

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables:');
  console.error('- NEXT_PUBLIC_SUPABASE_URL');
  console.error('- SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function populatePropertySlugs() {
  try {
    console.log('🔄 Starting property slug population...');
    
    // Get all properties that don't have a slug
    const { data: properties, error: fetchError } = await supabase
      .from('properties')
      .select('id, name, identifier, slug')
      .or('slug.is.null,slug.eq.');
    
    if (fetchError) {
      throw fetchError;
    }
    
    console.log(`📋 Found ${properties.length} properties without slugs`);
    
    if (properties.length === 0) {
      console.log('✅ All properties already have slugs!');
      return;
    }
    
    // Generate and update slugs
    for (let i = 0; i < properties.length; i++) {
      const property = properties[i];
      console.log(`⚙️  Processing ${i + 1}/${properties.length}: ${property.name}`);
      
      try {
        const slug = generatePropertySlug(property.name, property.identifier);
        
        const { error: updateError } = await supabase
          .from('properties')
          .update({ slug })
          .eq('id', property.id);
        
        if (updateError) {
          console.error(`❌ Error updating property ${property.id}:`, updateError.message);
        } else {
          console.log(`✅ Updated "${property.name}" with slug: ${slug}`);
        }
      } catch (error) {
        console.error(`❌ Error generating slug for property ${property.id}:`, error.message);
      }
    }
    
    console.log('🎉 Property slug population completed!');
    
  } catch (error) {
    console.error('❌ Error populating property slugs:', error.message);
    process.exit(1);
  }
}

// Run the script
populatePropertySlugs();
