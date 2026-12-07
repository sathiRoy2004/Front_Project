import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const EmptyState = ({
  icon: Icon = ShoppingBag,
  title = 'Nothing here yet',
  description = 'Explore our catalog to find curated pieces you will love.',
  actionText = 'Explore Archive',
  actionLink = '/products',
  onAction = null,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.75rem',
        textAlign: 'center',
        backgroundColor: 'var(--bg-surface)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-sm)',
        maxWidth: '560px',
        margin: '2rem auto',
      }}
    >
      <div
        style={{
          width: '68px',
          height: '68px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--primary-50)',
          border: '1px solid var(--border-light)',
          color: 'var(--primary-600)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.35rem',
        }}
      >
        <Icon size={32} strokeWidth={1.75} />
      </div>

      <h3
        className="editorial-title"
        style={{
          fontSize: '1.45rem',
          marginBottom: '0.5rem',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: '0.92rem',
          color: 'var(--text-secondary)',
          maxWidth: '400px',
          marginBottom: '1.75rem',
          lineHeight: 1.55,
        }}
      >
        {description}
      </p>

      {onAction ? (
        <button type="button" onClick={onAction} className="btn btn-primary">
          {actionText}
        </button>
      ) : (
        <Link to={actionLink} className="btn btn-primary">
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
