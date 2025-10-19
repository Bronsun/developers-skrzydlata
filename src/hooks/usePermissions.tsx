import { useState, useEffect } from 'react';
import { UserPermissions } from '@/types';
import { db } from '@/lib/supabase';

export const usePermissions = () => {
  const [permissions, setPermissions] = useState<UserPermissions>({
    canView: false,
    canEdit: false,
    canDelete: false,
    canManageUsers: false,
    isAdmin: false
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPermissions();
  }, []);

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const userPermissions = await db.getCurrentUserPermissions();
      setPermissions(userPermissions);
    } catch (error) {
      console.error('Error loading permissions:', error);
      // Keep default permissions (all false)
    } finally {
      setLoading(false);
    }
  };

  const refreshPermissions = () => {
    loadPermissions();
  };

  return {
    permissions,
    loading,
    refreshPermissions
  };
};
