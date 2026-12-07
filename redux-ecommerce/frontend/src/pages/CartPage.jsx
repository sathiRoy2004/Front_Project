import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Tag,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  PROMO_CODES,
  selectCartItems,
  selectCartSubtotal,
  selectCartDiscount,
  selectAppliedCoupon,
  selectCartEstimatedShipping,
  selectCartEstimatedTax,
  selectCartEstimatedTotal,
  removeFromCart,
  updateQuantity,
  applyCoupon,
  removeCoupon,
  clearCart,
} from '../features/cart/cartSlice.js';
import { selectWishlist } from '../features/preferences/preferencesSlice.js';
import PriceDisplay from '../components/common/PriceDisplay.jsx';
import QuantitySelector from '../components/common/QuantitySelector.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import ConfirmationModal from '../components/common/ConfirmationModal.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import { soundEffects } from '../utils/soundEffects.js';

export const CartPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const discount = useAppSelector(selectCartDiscount);
  const appliedCoupon = useAppSelector(selectAppliedCoupon);
  const shipping = useAppSelector(selectCartEstimatedShipping);
  const tax = useAppSelector(selectCartEstimatedTax);
  const total = useAppSelector(selectCartEstimatedTotal);
  const wishlist = useAppSelector(selectWishlist);

  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [couponInput, setCouponInput] = useState('');

  const handleClearCart = () => {
    dispatch(clearCart());
    setClearModalOpen(false);
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (!promo) {
      toast.error('Invalid promo code. Try ATELIER15, WELCOME500, or UPI50.');
      return;
    }
    if (subtotal < promo.minOrder) {
      toast.error(`${code} requires a minimum subtotal of ₹${promo.minOrder}.`);
      return;
    }
    soundEffects.playSelectClick();
    dispatch(applyCoupon(code));
    setCouponInput('');
    toast.success(`Privilege code ${code} applied.`);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />
        <EmptyState
          icon={ShoppingBag}
          title="Your shopping bag is empty"
          description="You haven't added any pieces to your bag yet. Explore the archive to get started."
          actionText="Browse Archive"
          actionLink="/products"
        />

        {wishlist.length > 0 && (
          <section style={{ marginTop: '3.5rem' }}>
            <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
              <span className="editorial-kicker">SAVED FOR LATER</span>
              <h2 className="editorial-title" style={{ fontSize: '1.5rem', marginTop: '0.2rem' }}>
                From Your Wishlist ({wishlist.length})
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {wishlist.slice(0, 4).map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div>
          <span className="editorial-kicker">BAG LEDGER</span>
          <h1 className="editorial-title" style={{ fontSize: '2.1rem', marginTop: '0.2rem' }}>
            Shopping Bag ({cartItems.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setClearModalOpen(true)}
          className="btn btn-danger btn-sm"
        >
          <Trash2 size={14} />
          <span>Clear Bag</span>
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 395px',
          gap: '2.5rem',
          alignItems: 'start',
        }}
        className="cart-layout"
      >
        {/* Left: Items List */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {cartItems.map((item, index) => {
              const lineTotal = item.price * item.quantity;

              return (
                <div
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '84px 1fr auto auto',
                    gap: '1.25rem',
                    padding: '1.5rem',
                    alignItems: 'center',
                    borderBottom: index < cartItems.length - 1 ? '1px solid var(--border-light)' : 'none',
                  }}
                  className="cart-item-row"
                >
                  <Link
                    to={`/products/${item.id}`}
                    style={{
                      width: '84px',
                      height: '84px',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      category={item.category}
                      style={{
                        maxHeight: '100%',
                        maxWidth: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  </Link>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                      <span className="badge badge-primary">{item.category}</span>
                      {item.variant && (
                        <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          · {item.variant}
                        </span>
                      )}
                    </div>
                    <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4 }}>
                      <Link to={`/products/${item.id}`} style={{ color: 'inherit' }}>
                        {item.title}
                      </Link>
                    </h4>
                    <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                      Unit: ₹{item.price.toFixed(2)}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <QuantitySelector
                      quantity={item.quantity}
                      size="sm"
                      onChange={(newQty) => dispatch(updateQuantity({ id: item.id, quantity: newQty }))}
                    />
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '0.45rem', color: 'var(--danger-text)' }}
                      aria-label={`Remove ${item.title} from cart`}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div style={{ textAlign: 'right', minWidth: '90px' }}>
                    <PriceDisplay price={lineTotal} size="md" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Order Summary & Promo Code */}
        <aside
          className="card"
          style={{
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          <h3 className="editorial-title" style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            Valuation Summary
          </h3>

          {/* Interactive Promo Code Box */}
          <div>
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '0.45rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag
                  size={14}
                  style={{
                    position: 'absolute',
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  placeholder="Promo code (e.g. ATELIER15)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="form-input font-mono"
                  style={{ paddingLeft: '2.1rem', fontSize: '0.8rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">
                Apply
              </button>
            </form>

            {appliedCoupon ? (
              <div
                style={{
                  marginTop: '0.6rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--success-bg)',
                  border: '1px solid var(--success-border)',
                  color: 'var(--success-text)',
                  padding: '0.45rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                <span className="font-mono">
                  {appliedCoupon} APPLIED (-₹{discount.toFixed(2)})
                </span>
                <button
                  type="button"
                  onClick={() => dispatch(removeCoupon())}
                  aria-label="Remove coupon"
                  style={{ color: 'var(--success-text)', display: 'inline-flex' }}
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.55rem' }}>
                {['ATELIER15', 'UPI50', 'WELCOME500'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCouponInput(code)}
                    className="font-mono"
                    style={{
                      fontSize: '0.68rem',
                      padding: '0.18rem 0.45rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px dashed var(--border-medium)',
                      color: 'var(--text-secondary)',
                      backgroundColor: 'var(--bg-subtle)',
                    }}
                  >
                    {code}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.92rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <PriceDisplay price={subtotal} size="sm" />
            </div>

            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success-text)', fontWeight: 600 }}>
                <span>Privilege Discount</span>
                <span className="font-mono">- ₹{discount.toFixed(2)}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Estimated Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="font-mono" style={{ color: 'var(--success-text)', fontWeight: 700, fontSize: '0.82rem' }}>FREE</span>
                ) : (
                  <PriceDisplay price={shipping} size="sm" />
                )}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Estimated GST (5%)</span>
              <PriceDisplay price={tax} size="sm" />
            </div>

            {subtotal > 0 && subtotal < 999 && (
              <div
                style={{
                  backgroundColor: 'var(--accent-gold-bg)',
                  border: '1px solid var(--accent-gold-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.6rem 0.75rem',
                  fontSize: '0.8rem',
                  color: 'var(--accent-gold)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Truck size={15} style={{ flexShrink: 0 }} />
                <span>Add ₹{(999 - subtotal).toFixed(2)} more for Free Express Dispatch.</span>
              </div>
            )}

            <div
              style={{
                borderTop: '1px solid var(--border-medium)',
                paddingTop: '0.85rem',
                marginTop: '0.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Estimated Total
              </span>
              <PriceDisplay price={total} size="lg" />
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
          >
            <span>Proceed to Checkout</span>
            <ArrowRight size={17} />
          </button>

          <Link
            to="/products"
            className="btn btn-secondary"
            style={{ width: '100%' }}
          >
            Continue Browsing
          </Link>

          <div
            style={{
              paddingTop: '0.9rem',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              justifyContent: 'center',
            }}
          >
            <ShieldCheck size={15} color="var(--primary-600)" />
            <span>Encrypted Local Persistence & UPI Checkout</span>
          </div>
        </aside>
      </div>

      <ConfirmationModal
        isOpen={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        onConfirm={handleClearCart}
        title="Empty Shopping Bag?"
        message="Are you sure you want to remove all items from your shopping bag?"
        confirmText="Yes, Clear Bag"
      />

      <style>{`
        @media (max-width: 840px) {
          .cart-layout {
            grid-template-columns: 1fr !important;
          }
          .cart-item-row {
            grid-template-columns: 74px 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CartPage;
