"use client";
import { ThemeProvider } from '@/contexts/ThemeProvider';
import Header from '@/components/Header';
import { Toaster } from 'react-hot-toast';

function LayoutWithLoader({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <Header />
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fff',
            color: '#333',
            border: '1px solid #ddd',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
          success: {
            style: {
              border: '1px solid #4caf50',
            },
            iconTheme: {
              primary: '#4caf50',
              secondary: '#fff',
            },
          },
          error: {
            style: {
              border: '1px solid #f44336',
            },
            iconTheme: {
              primary: '#f44336',
              secondary: '#fff',
            },
          },
        }}
      />
    </ThemeProvider>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
      <LayoutWithLoader>{children}</LayoutWithLoader>
  );
}
