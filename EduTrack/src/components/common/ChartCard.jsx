import React from 'react';
import { BarChart3 } from 'lucide-react';
import EmptyState from './EmptyState';

export const ChartCard = ({
  title,
  subtitle,
  children,
  action,
  isEmpty = false,
  emptyMessage = 'No attendance activity recorded for this visualization.',
  minHeight = 230,
}) => {
  return (
    <div
      className="table-card"
      style={{
        padding: '1.15rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.85rem',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <div>
          <h3
            style={{
              fontSize: '0.98rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.015em',
            }}
          >
            {title}
          </h3>
          {subtitle && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              {subtitle}
            </p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>

      <div style={{ flex: 1, minHeight, width: '100%', position: 'relative' }}>
        {isEmpty ? (
          <EmptyState
            icon={BarChart3}
            title="No chart data available"
            description={emptyMessage}
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default ChartCard;
