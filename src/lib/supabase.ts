import { createClient } from '@supabase/supabase-js';
import { UserProfile, UserPermissions } from '@/types';
import { generatePropertySlug } from '@/utils/slugs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database helper functions
export const db = {
  // Company Info (single-tenant)
  async getCompanyInfo() {
    const { data, error } = await supabase
      .from('company_info')
      .select('*')
      .single();
    if (error) throw error;
    if (!data) throw new Error('Company info not found');
    
    const result = data as any;
    
    // Ensure color fields are always present (fallback to defaults if missing)
    // Map all possible casings to camelCase for frontend
    return {
      ...result,
      primaryColor: result?.primaryColor || result?.primarycolor || '#1976d2',
      secondaryColor: result?.secondaryColor || result?.secondarycolor || '#dc004e',
      dashboardHeader: result?.dashboardHeader || result?.dashboardheader || '',
      dashboardSubheader: result?.dashboardSubheader || result?.dashboardsubheader || '',
      dashboardLogo: result?.dashboardLogo || result?.dashboardlogo || '',
      dashboardTitle: result?.dashboardTitle || result?.dashboardtitle || '',
    };
  },

  async updateCompanyInfo(updates: any) {
    // Ensure color fields are always included in update if present in updates
    // Map camelCase keys to DB keys (which may be lowercased)
    const updateObj: any = { ...updates };
    if ('dashboardHeader' in updateObj) updateObj.dashboardheader = updateObj.dashboardHeader;
    if ('dashboardSubheader' in updateObj) updateObj.dashboardsubheader = updateObj.dashboardSubheader;
    if ('dashboardLogo' in updateObj) updateObj.dashboardlogo = updateObj.dashboardLogo;
    if ('dashboardTitle' in updateObj) updateObj.dashboardtitle = updateObj.dashboardTitle;
    if ('primaryColor' in updateObj) updateObj.primarycolor = updateObj.primaryColor;
    if ('secondaryColor' in updateObj) updateObj.secondarycolor = updateObj.secondaryColor;
    // Remove camelCase keys to avoid duplicate columns
    delete updateObj.dashboardHeader;
    delete updateObj.dashboardSubheader;
    delete updateObj.dashboardLogo;
    delete updateObj.dashboardTitle;
    delete updateObj.primaryColor;
    delete updateObj.secondaryColor;
    // Defaults
    if (!('primarycolor' in updateObj)) updateObj.primarycolor = '#1976d2';
    if (!('secondarycolor' in updateObj)) updateObj.secondarycolor = '#dc004e';
    if (!('dashboardheader' in updateObj)) updateObj.dashboardheader = '';
    if (!('dashboardsubheader' in updateObj)) updateObj.dashboardsubheader = '';
    if (!('dashboardlogo' in updateObj)) updateObj.dashboardlogo = '';
    if (!('dashboardtitle' in updateObj)) updateObj.dashboardtitle = '';
    const { data, error } = await supabase
      .from('company_info')
      .update(updateObj)
      .eq('id', '11111111-1111-1111-1111-111111111111') // Fixed company ID
      .single();
    if (error) throw error;
    if (!data) throw new Error('Failed to update company info');
    
    const result = data as any;
    
    return {
      ...result,
      primaryColor: result?.primaryColor || result?.primarycolor || '#1976d2',
      secondaryColor: result?.secondaryColor || result?.secondarycolor || '#dc004e',
      dashboardHeader: result?.dashboardHeader || result?.dashboardheader || '',
      dashboardSubheader: result?.dashboardSubheader || result?.dashboardsubheader || '',
      dashboardLogo: result?.dashboardLogo || result?.dashboardlogo || '',
      dashboardTitle: result?.dashboardTitle || result?.dashboardtitle || '',
    };
  },

  // investments
  async getInvestments() {
    const { data, error } = await supabase
      .from('investments')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getInvestment(id: string) {
    const { data, error } = await supabase
      .from('investments')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async createInvestment(investment: any) {
    const { data, error } = await supabase
      .from('investments')
      .insert(investment)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateInvestment(id: string, updates: any) {
    const { data, error } = await supabase
      .from('investments')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deleteInvestment(id: string) {
    const { error } = await supabase
      .from('investments')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Ensure default investment exists
  async ensureDefaultInvestment() {
    const defaultInvestmentId = '00000000-0000-0000-0000-000000000000';
    
    // Check if default investment exists
    const { data: existingInvestment, error: selectError } = await supabase
      .from('investments')
      .select('*')
      .eq('id', defaultInvestmentId)
      .single();

    if (!existingInvestment && selectError?.code === 'PGRST116') {
      // Investment doesn't exist, create it
      const { data, error } = await supabase
        .from('investments')
        .insert({
          id: defaultInvestmentId,
          name: 'Bez inwestycji',
          sales_office_address: 'Biuro sprzedaży - dane do uzupełnienia',
          prospectus_url: null,
          sales_start_date: '2025-01-01',
          sales_end_date: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    }
    
    if (selectError && selectError.code !== 'PGRST116') {
      throw selectError;
    }
    
    return existingInvestment;
  },

  // Properties
  async getProperties(projectId?: string) {
    let query = supabase
      .from('properties')
      .select(`
        *,
        investment:investments(*),
        additional_costs:property_additional_costs(*)
      `)
      .order('identifier');

    if (projectId) {
      query = query.eq('investment_id', projectId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async getProperty(id: string) {
    const { data, error } = await supabase
      .from('properties')
      .select(`
        *,
        investment:investments(*),
        additional_costs:property_additional_costs(*),
        price_history:property_price_history(*)
      `)
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async getPropertyBySlug(slug: string) {
    const { data, error } = await supabase
      .from('properties')
      .select(`
        *,
        investment:investments(*),
        additional_costs:property_additional_costs(*),
        price_history:property_price_history(*)
      `)
      .eq('slug', slug)
      .single();
    if (error) throw error;
    return data;
  },

  async createProperty(property: any) {
    // Generate slug if not provided
    if (!property.slug && property.name && property.identifier) {
      property.slug = generatePropertySlug(property.name, property.identifier);
    }
    
    const { data, error } = await supabase
      .from('properties')
      .insert(property)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateProperty(id: string, updates: any) {
    // Regenerate slug if name or identifier changed
    if ((updates.name || updates.identifier) && !updates.slug) {
      // First get the current property to get the other field
      const { data: currentProperty } = await supabase
        .from('properties')
        .select('name, identifier')
        .eq('id', id)
        .single();
      
      if (currentProperty) {
        const name = updates.name || currentProperty.name;
        const identifier = updates.identifier || currentProperty.identifier;
        updates.slug = generatePropertySlug(name, identifier);
      }
    }
    
    const { data, error } = await supabase
      .from('properties')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deleteProperty(id: string) {
    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Property Additional Costs
  async getPropertyAdditionalCosts(propertyId: string) {
    const { data, error } = await supabase
      .from('property_additional_costs')
      .select('*')
      .eq('property_id', propertyId);
    if (error) throw error;
    return data;
  },

  async createPropertyAdditionalCost(cost: any) {
    const { data, error } = await supabase
      .from('property_additional_costs')
      .insert(cost)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updatePropertyAdditionalCost(id: string, updates: any) {
    const { data, error } = await supabase
      .from('property_additional_costs')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deletePropertyAdditionalCost(id: string) {
    const { error } = await supabase
      .from('property_additional_costs')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Property Price History
  async getPropertyPriceHistory(propertyId: string) {
    const { data, error } = await supabase
      .from('property_price_history')
      .select('*')
      .eq('property_id', propertyId)
      .order('change_date', { ascending: false });
    if (error) throw error;
    return data;
  },

  // User Profile Management
  async getUserProfiles() {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getUserProfile(userId?: string) {
    const id = userId || (await supabase.auth.getUser()).data.user?.id;
    if (!id) throw new Error('User not found');
    
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async updateUserProfile(userId: string, updates: Partial<UserProfile>) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateUserPermissions(userId: string, permissions: { is_admin?: boolean; can_edit?: boolean; can_delete?: boolean }) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update({ ...permissions, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deactivateUser(userId: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async activateUser(userId: string) {
    const { data, error } = await supabase
      .from('user_profiles')
      .update({ is_active: true, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Get current user permissions
  async getCurrentUserPermissions(): Promise<UserPermissions> {
    try {
      const profile = await this.getUserProfile();
      return {
        canView: true, // All authenticated users can view
        canEdit: profile.can_edit || profile.is_admin,
        canDelete: profile.can_delete || profile.is_admin,
        canManageUsers: profile.is_admin,
        isAdmin: profile.is_admin
      };
    } catch (error) {
      // Default permissions for non-authenticated or error cases
      return {
        canView: false,
        canEdit: false,
        canDelete: false,
        canManageUsers: false,
        isAdmin: false
      };
    }
  },

  // User Management - Uses API routes with service role
  async getUsers() {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Błąd podczas pobierania użytkowników');
      }
      
      return data.users;
    } catch (error: any) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  async createUser(email: string, password: string, fullName?: string, role: 'admin' | 'developer' = 'developer') {
    try {
      // Sign up the user using Supabase auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName || email,
            role: role
          }
        }
      });

      if (authError) {
        throw new Error(authError.message);
      }

      if (!authData.user) {
        throw new Error('Failed to create user');
      }

      // Create user profile using database function that bypasses RLS
      const { error: profileError } = await supabase.rpc('create_user_profile', {
        user_id: authData.user.id,
        user_email: authData.user.email!,
        user_full_name: fullName || authData.user.email!,
        user_is_admin: role === 'admin'
      });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        throw new Error('Failed to create user profile');
      }

      return authData.user;
    } catch (error: any) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  async deleteUser(userId: string) {
    try {
      // Delete user profile first
      const { error: profileError } = await supabase
        .from('user_profiles')
        .delete()
        .eq('id', userId);

      if (profileError) {
        console.error('Profile deletion error:', profileError);
        throw profileError;
      }

      // Note: Deleting from auth requires admin privileges
      // For now, we'll just deactivate the user profile
      // To fully delete auth users, you'd need the service role key
      
      return true;
    } catch (error: any) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  async updateUserRole(userId: string, role: 'admin' | 'developer') {
    try {
      const response = await fetch('/api/users', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, role }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Błąd podczas aktualizacji roli');
      }
      
      return data.user;
    } catch (error: any) {
      console.error('Error updating user role:', error);
      throw error;
    }
  }
};
