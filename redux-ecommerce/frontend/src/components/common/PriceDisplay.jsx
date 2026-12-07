import React from 'react';

export const PriceDisplay = ({ price, className = '', size = 'md' }) => {
  const numericPrice = typeof price === 'number' ? price : parseFloat(price) || 0;

  // Indian locale currency formatting
  const formattedString = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericPrice);

  const [whole, cents] = formattedString.split('.');

  const sizeMap = {
    sm: '0.92rem',
    md: '1.08rem',
    lg: '1.38rem',
    xl: '1.85rem',
  };

  return (
    <span
      className={`price-display ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontSize: sizeMap[size] || sizeMap.md,
        fontFeatureSettings: '"tnum"',
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.02em',
        lineHeight: 1.1,
      }}
      aria-label={`₹${formattedString}`}
    >
      <span style={{ fontSize: '0.82em', marginRight: '2px', fontWeight: 700, opacity: 0.85 }}>₹</span>
      <span style={{ fontWeight: 800 }}>{whole}</span>
      <span style={{ fontSize: '0.72em', opacity: 0.78, fontWeight: 600 }}>.{cents}</span>
    </span>
  );
};

export default PriceDisplay;
