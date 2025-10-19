const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing required environment variables');
  console.error('NEXT_PUBLIC_SUPABASE_URL:', !!supabaseUrl);
  console.error('SUPABASE_SERVICE_ROLE_KEY:', !!supabaseServiceKey);
  console.log('\n🔧 Please add SUPABASE_SERVICE_ROLE_KEY to your .env.local file');
  console.log('You can find it in Supabase Dashboard -> Settings -> API -> service_role key');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdminUser() {
  try {
    console.log('🚀 Creating admin user and profile...\n');
    
    const adminEmail = 'admin@example.com';
    const adminPassword = 'admin123';
    
    // Step 1: Create user in auth.users
    console.log('1️⃣ Creating user in auth.users...');
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: {
        full_name: 'Administrator',
        name: 'Administrator',
        role: 'admin'
      }
    });

    let userId;
    
    if (authError) {
      if (authError.message.includes('already registered') || 
          authError.message.includes('already exists') || 
          authError.message.includes('already been registered')) {
        console.log('   ℹ️  User already exists in auth.users, fetching existing user...');
        
        // Try to get existing user
        const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();
        if (listError) {
          throw new Error(`Failed to list users: ${listError.message}`);
        }
        
        const existingUser = existingUsers.users.find(u => u.email === adminEmail);
        if (!existingUser) {
          throw new Error('Admin user exists but could not be found');
        }
        
        userId = existingUser.id;
        console.log(`   ✅ Found existing user: ${userId}`);
      } else {
        throw new Error(`Failed to create user: ${authError.message}`);
      }
    } else {
      userId = authData.user.id;
      console.log(`   ✅ User created successfully: ${userId}`);
    }

    // Step 2: Check if user profile already exists
    console.log('\n2️⃣ Checking user profile...');
    const { data: existingProfile, error: profileCheckError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (profileCheckError && profileCheckError.code !== 'PGRST116') {
      throw new Error(`Failed to check existing profile: ${profileCheckError.message}`);
    }

    // Step 3: Create or update user profile with admin permissions
    if (existingProfile) {
      console.log('   ℹ️  Profile exists, updating with admin permissions...');
      
      const { error: updateError } = await supabase
        .from('user_profiles')
        .update({
          email: adminEmail,
          full_name: 'Administrator',
          is_admin: true,
          can_edit: true,
          can_delete: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (updateError) {
        throw new Error(`Failed to update profile: ${updateError.message}`);
      }
      
      console.log('   ✅ Profile updated with admin permissions');
    } else {
      console.log('   ℹ️  Creating new profile with admin permissions...');
      
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          id: userId,
          email: adminEmail,
          full_name: 'Administrator',
          is_admin: true,
          can_edit: true,
          can_delete: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (profileError) {
        throw new Error(`Failed to create user profile: ${profileError.message}`);
      }
      
      console.log('   ✅ Profile created with admin permissions');
    }

    // Step 4: Verify the setup
    console.log('\n3️⃣ Verifying admin setup...');
    const { data: finalProfile, error: verifyError } = await supabase
      .from('user_profiles')
      .select('id, email, full_name, is_admin, can_edit, can_delete')
      .eq('id', userId)
      .single();

    if (verifyError) {
      throw new Error(`Failed to verify profile: ${verifyError.message}`);
    }

    console.log('   ✅ Profile verification successful');
    
    // Success summary
    console.log('\n🎉 ADMIN USER SETUP COMPLETED SUCCESSFULLY!');
    console.log('==========================================');
    console.log(`👤 User ID: ${userId}`);
    console.log(`📧 Email: ${adminEmail}`);
    console.log(`🔑 Password: ${adminPassword}`);
    console.log(`👑 Admin Permissions:`);
    console.log(`   - is_admin: ${finalProfile.is_admin}`);
    console.log(`   - can_edit: ${finalProfile.can_edit}`);
    console.log(`   - can_delete: ${finalProfile.can_delete}`);
    console.log('\n🚀 You can now log in to the application with full admin access!');
    console.log('   The "Zarządzanie użytkownikami" button should be visible in the admin panel.');
    
  } catch (error) {
    console.error('\n❌ ERROR CREATING ADMIN USER:');
    console.error('================================');
    console.error(error.message);
    console.log('\n🔧 If you see permission errors, make sure:');
    console.log('1. SUPABASE_SERVICE_ROLE_KEY is correctly set in .env.local');
    console.log('2. Database tables are properly created (run setup.sql)');
    console.log('3. RLS policies allow service role access');
    process.exit(1);
  }
}

createAdminUser();