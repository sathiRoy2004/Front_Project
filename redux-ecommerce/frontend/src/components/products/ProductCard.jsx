import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../../app/hooks.js';
import { addToCart } from '../../features/cart/cartSlice.js';
import { toggleWishlist } from '../../features/preferences/preferencesSlice.js';
import PriceDisplay from '../common/PriceDisplay.jsx';
import RatingStars from '../common/RatingStars.jsx';
import SafeImage from '../common/SafeImage.jsx';
import { soundEffects } from '../../utils/soundEffects.js';

const EMPTY_WISHLIST = [];

export const ProductCard = ({ product }) => {
  const dispatch = useAppDispatch();
  const [added, setAdded] = React.useState(false);

  // Stable fallback reference prevents React-Redux selector rerender warnings
  const isWishlisted = useAppSelector((state) => {
    const wishlist = state.preferences?.wishlist ?? EMPTY_WISHLIST;
    return wishlist.some((item) => item.id === product.id);
  });

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(addToCart({ product, quantity: 1 }));
    setAdded(true);
    toast.success(`Added ${product.title.slice(0, 28)}... to bag`, {
      duration: 2400,
    });

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    soundEffects.playSelectClick();
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from saved list' : 'Saved to wishlist', {
      duration: 1800,
    });
  };

  return (
    <article
      className="card product-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Editorial Specimen Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.6rem 0.9rem',
          borderBottom: '1px solid var(--border-light)',
          backgroundColor: 'var(--bg-subtle)',
          gap: '0.5rem',
        }}
      >
        <span className="badge badge-primary">{product.category}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            #{String(product.id).padStart(3, '0')}
          </span>
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
            title={isWishlisted ? 'Remove from wishlist' : 'Save piece'}
            style={{
              width: '26px',
              height: '26px',
              borderRadius: 'var(--radius-sm)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isWishlisted ? 'var(--accent-copper)' : 'var(--text-muted)',
              backgroundColor: isWishlisted ? 'var(--accent-copper-bg)' : 'transparent',
              transition: 'all 0.15s ease',
            }}
          >
            <Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Gallery Matte Image Container */}
      <Link
        to={`/products/${product.id}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '235px',
          padding: '1.6rem',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light)',
          overflow: 'hidden',
        }}
      >
        <SafeImage
          src={product.image}
          alt={product.title}
          category={product.category}
          loading="lazy"
          style={{
            maxHeight: '100%',
            maxWidth: '100%',
            objectFit: 'contain',
            transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.06)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />
      </Link>

      {/* Card Body */}
      <div
        style={{
          padding: '1.15rem 1.25rem 1.25rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
          gap: '0.85rem',
        }}
      >
        <div>
          <div style={{ marginBottom: '0.45rem' }}>
            <RatingStars rate={product.rating?.rate} count={product.rating?.count} size={14} />
          </div>

          <h3
            style={{
              fontSize: '0.96rem',
              fontWeight: 700,
              lineHeight: 1.42,
              color: 'var(--text-primary)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            <Link
              to={`/products/${product.id}`}
              style={{ color: 'inherit', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-copper)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            >
              {product.title}
            </Link>
          </h3>
        </div>

        {/* Valuation & Action Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-light)',
          }}
        >
          <PriceDisplay price={product.price} size="md" />

          <button
            type="button"
            onClick={handleAddToCart}
            className={`btn btn-sm ${added ? 'btn-secondary' : 'btn-primary'}`}
            style={{
              minWidth: '112px',
              backgroundColor: added ? 'var(--success-bg)' : undefined,
              borderColor: added ? 'var(--success-border)' : undefined,
              color: added ? 'var(--success-text)' : undefined,
            }}
            aria-label={`Add ${product.title} to cart`}
          >
            {added ? (
              <>
                <Check size={14} /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={14} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
