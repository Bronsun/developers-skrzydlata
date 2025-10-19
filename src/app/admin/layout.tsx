'use client';

import { usePathname } from 'next/navigation';
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute';
import SessionExpiryWarning from '@/components/admin/SessionExpiryWarning';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  
  // Nie zabezpieczaj strony logowania
  if (pathname === '/admin') {
    return <>{children}</>;
  }

  // Zabezpiecz wszystkie inne strony admin i dodaj ostrzeżenie o sesji
  return (
    <AdminProtectedRoute>
      {children}
      <SessionExpiryWarning />
    </AdminProtectedRoute>
  );
}
