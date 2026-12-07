import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div
      className="container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '65vh',
        textAlign: 'center',
        padding: '3rem 1rem',
      }}
    >
      <div
        style={{
          width: '76px',
          height: '76px',
          borderRadius: 'var(--radius-xl)',
          backgroundColor: 'var(--primary-50)',
          border: '1px solid var(--border-light)',
          color: 'var(--primary-600)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
        }}
      >
        <Compass size={36} strokeWidth={1.75} />
      </div>

      <span
        className="font-mono"
        style={{
          fontSize: '4.5rem',
          fontWeight: 700,
          lineHeight: 1,
          color: 'var(--accent-copper)',
          letterSpacing: '-0.05em',
          marginBottom: '0.5rem',
        }}
      >
        404
      </span>

      <h1 className="editorial-title" style={{ fontSize: '1.9rem', marginBottom: '0.75rem' }}>
        Entry Not Found
      </h1>

      <p style={{ color: 'var(--text-secondary)', maxWidth: '440px', lineHeight: 1.6, marginBottom: '2rem' }}>
        The requested archive page does not exist or has been relocated.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary">
          <Home size={16} />
          <span>Return Home</span>
        </Link>
        <Link to="/products" className="btn btn-secondary">
          <ArrowLeft size={16} />
          <span>Explore Archive</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
