import React from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export const MainLayout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Toaster
        position="top-right"
        gutter={10}
        containerStyle={{
          top: 20,
          right: 20,
        }}
        toastOptions={{
          duration: 3500,
          className: 'custom-toast',
          style: {
            background: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-lg)',
            borderRadius: 'var(--radius-lg)',
            padding: '12px 16px',
            fontSize: '0.875rem',
            fontWeight: 600,
          },
          success: {
            style: {
              borderLeft: '4px solid var(--primary-600)',
            },
            iconTheme: {
              primary: '#123c33',
              secondary: '#fffdf8',
            },
          },
          error: {
            style: {
              borderLeft: '4px solid var(--danger-text)',
            },
            iconTheme: {
              primary: '#8c1d18',
              secondary: '#fffdf8',
            },
          },
        }}
      />
      <Header />
      <main style={{ flex: 1, paddingBottom: '4rem' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
