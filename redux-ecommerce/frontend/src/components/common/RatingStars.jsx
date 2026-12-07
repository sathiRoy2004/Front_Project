import React from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ rate = 0, count = null, size = 15 }) => {
  const rounded = Math.round((Number(rate) || 0) * 2) / 2;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.28rem',
      }}
      aria-label={`Rating: ${rate} out of 5 stars`}
    >
      <div style={{ display: 'flex', gap: '2px', color: '#c4841d' }}>
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const filled = rounded >= starIndex;

          return (
            <Star
              key={starIndex}
              size={size}
              fill={filled ? '#c4841d' : 'none'}
              stroke="#c4841d"
              strokeWidth={1.6}
            />
          );
        })}
      </div>

      <span
        className="font-mono"
        style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)', marginLeft: '0.15rem' }}
      >
        {Number(rate).toFixed(1)}
      </span>

      {count !== null && (
        <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          ({count})
        </span>
      )}
    </div>
  );
};

export default RatingStars;
