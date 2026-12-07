import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Truck, AlertCircle, Check, Tag, X } from 'lucide-react';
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
  applyCoupon,
  removeCoupon,
  clearCart,
} from '../features/cart/cartSlice.js';
import { selectCurrentUser } from '../features/auth/authSlice.js';
import {
  createOrder,
  selectOrderCreateStatus,
  selectOrdersError,
} from '../features/orders/ordersSlice.js';
import PriceDisplay from '../components/common/PriceDisplay.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import RealPaymentUI from '../components/checkout/RealPaymentUI.jsx';
import SafeImage from '../components/common/SafeImage.jsx';

export const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user = useAppSelector(selectCurrentUser);
  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const discount = useAppSelector(selectCartDiscount);
  const appliedCoupon = useAppSelector(selectAppliedCoupon);
  const shipping = useAppSelector(selectCartEstimatedShipping);
  const tax = useAppSelector(selectCartEstimatedTax);
  const estimatedTotal = useAppSelector(selectCartEstimatedTotal);

  const createStatus = useAppSelector(selectOrderCreateStatus);
  const orderError = useAppSelector(selectOrdersError);

  const [shippingForm, setShippingForm] = useState({
    fullName: user?.name || '',
    street: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    postalCode: '400001',
    country: 'India',
    phone: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  const [couponInput, setCouponInput] = useState('');

  const handleInputChange = (e) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
    setAddressConfirmed(false);
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: null });
    }
  };

  const validate = () => {
    const errors = {};
    if (!shippingForm.fullName.trim()) errors.fullName = 'Full name is required';
    if (!shippingForm.street.trim()) errors.street = 'Street address / Flat No is required';
    if (!shippingForm.city.trim()) errors.city = 'City is required';
    if (!shippingForm.state.trim()) errors.state = 'State is required';
    if (!shippingForm.postalCode.trim()) errors.postalCode = 'PIN code is required';
    if (!shippingForm.phone.trim()) errors.phone = '10-digit mobile number is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConfirmAddress = (e) => {
    e.preventDefault();
    if (validate()) {
      setAddressConfirmed(true);
      toast.success('Step 1 completed: Delivery address confirmed.');
    } else {
      toast.error('Please fill all required address fields');
    }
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
      toast.error(`${code} requires minimum subtotal of ₹${promo.minOrder}.`);
      return;
    }
    dispatch(applyCoupon(code));
    setCouponInput('');
    toast.success(`Privilege code ${code} applied.`);
  };

  const handlePaymentSuccess = async (paymentMethodName, utrRef) => {
    if (!validate()) {
      toast.error('Please complete your delivery address before completing payment');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your shopping bag is empty');
      navigate('/products');
      return;
    }

    try {
      const payload = {
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          title: item.title,
          price: item.price,
          image: item.image,
          category: item.category,
          ...(item.variant ? { variant: item.variant } : {}),
        })),
        shippingAddress: shippingForm,
        paymentMethod: paymentMethodName || 'UPI (Google Pay)',
        couponCode: appliedCoupon,
        transactionRef: utrRef,
      };

      const createdOrder = await dispatch(createOrder(payload)).unwrap();

      dispatch(clearCart());
      toast.success('Order confirmed and recorded.');
      navigate('/order-confirmation', { state: { order: createdOrder } });
    } catch (err) {
      toast.error(err || 'Failed to place order');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2 className="editorial-title" style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>
          Your shopping bag is currently empty
        </h2>
        <Link to="/products" className="btn btn-primary">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const addressIsComplete =
    shippingForm.fullName.trim() &&
    shippingForm.street.trim() &&
    shippingForm.city.trim() &&
    shippingForm.postalCode.trim() &&
    shippingForm.phone.trim();

  const checkoutSteps = [
    { num: '01', label: 'Delivery Address', done: addressConfirmed || Boolean(addressIsComplete), active: !addressConfirmed },
    { num: '02', label: 'Settlement & Offers', done: createStatus === 'succeeded', active: Boolean(addressIsComplete) },
    { num: '03', label: 'Bank Authorization', done: createStatus === 'succeeded', active: createStatus === 'loading' },
    { num: '04', label: 'Dispatch Receipt', done: createStatus === 'succeeded', active: false },
  ];

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <Breadcrumbs
        items={[
          { label: 'Shopping Bag', path: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div style={{ marginBottom: '1.75rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
        <span className="editorial-kicker">DISPATCH & SETTLEMENT</span>
        <h1 className="editorial-title" style={{ fontSize: '2.1rem', marginTop: '0.25rem' }}>
          Express Checkout
        </h1>
      </div>

      {/* 4-Step Checkout Progress Bar */}
      <div
        className="checkout-stepper-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '0.75rem',
          marginBottom: '2rem',
          padding: '1rem 1.25rem',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
        }}
      >
        {checkoutSteps.map((s) => (
          <div
            key={s.num}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              color: s.done ? 'var(--success-text)' : s.active ? 'var(--primary-600)' : 'var(--text-muted)',
              fontWeight: s.active || s.done ? 700 : 500,
              fontSize: '0.84rem',
            }}
          >
            <span
              className="font-mono"
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.72rem',
                backgroundColor: s.done
                  ? 'var(--success-bg)'
                  : s.active
                  ? 'var(--primary-600)'
                  : 'var(--bg-subtle)',
                color: s.done ? 'var(--success-text)' : s.active ? '#fffdf8' : 'var(--text-muted)',
                border: '1px solid',
                borderColor: s.done
                  ? 'var(--success-border)'
                  : s.active
                  ? 'var(--primary-600)'
                  : 'var(--border-medium)',
                flexShrink: 0,
              }}
            >
              {s.done ? <Check size={13} strokeWidth={3} /> : s.num}
            </span>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {orderError && (
        <div
          style={{
            backgroundColor: 'var(--danger-bg)',
            color: 'var(--danger-text)',
            border: '1px solid var(--danger-border)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
          }}
        >
          <AlertCircle size={20} />
          <span>{orderError}</span>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '2.5rem',
          alignItems: 'start',
        }}
        className="checkout-layout"
      >
        {/* Left Column: Step 1 Delivery Address & Step 2 Payment Gateway */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <form
            onSubmit={handleConfirmAddress}
            className="card"
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--primary-50)',
                    border: '1px solid var(--border-light)',
                    color: 'var(--primary-600)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Truck size={19} />
                </div>
                <h2 className="editorial-title" style={{ fontSize: '1.25rem' }}>
                  1. Delivery Address
                </h2>
              </div>
              {addressConfirmed && (
                <span className="badge badge-success">Verified</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="ship-fullName">
                Full Name *
              </label>
              <input
                id="ship-fullName"
                name="fullName"
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={shippingForm.fullName}
                onChange={handleInputChange}
                className="form-input"
              />
              {formErrors.fullName && <p className="form-error">{formErrors.fullName}</p>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="ship-street">
                Flat, House No., Building, Street *
              </label>
              <input
                id="ship-street"
                name="street"
                type="text"
                placeholder="e.g. 402, Sea Green Apartments, MG Road"
                value={shippingForm.street}
                onChange={handleInputChange}
                className="form-input"
              />
              {formErrors.street && <p className="form-error">{formErrors.street}</p>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="ship-city">
                  City / Town *
                </label>
                <input
                  id="ship-city"
                  name="city"
                  type="text"
                  placeholder="e.g. Mumbai, Bengaluru, Delhi"
                  value={shippingForm.city}
                  onChange={handleInputChange}
                  className="form-input"
                />
                {formErrors.city && <p className="form-error">{formErrors.city}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="ship-state">
                  State *
                </label>
                <input
                  id="ship-state"
                  name="state"
                  type="text"
                  placeholder="e.g. Maharashtra, Karnataka"
                  value={shippingForm.state}
                  onChange={handleInputChange}
                  className="form-input"
                />
                {formErrors.state && <p className="form-error">{formErrors.state}</p>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="ship-postalCode">
                  6-Digit PIN Code *
                </label>
                <input
                  id="ship-postalCode"
                  name="postalCode"
                  type="text"
                  placeholder="e.g. 400001"
                  value={shippingForm.postalCode}
                  onChange={handleInputChange}
                  className="form-input font-mono"
                />
                {formErrors.postalCode && <p className="form-error">{formErrors.postalCode}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="ship-country">
                  Country *
                </label>
                <select
                  id="ship-country"
                  name="country"
                  value={shippingForm.country}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="ship-phone">
                Mobile Number (for courier alerts) *
              </label>
              <input
                id="ship-phone"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={shippingForm.phone}
                onChange={handleInputChange}
                className="form-input font-mono"
              />
              {formErrors.phone && <p className="form-error">{formErrors.phone}</p>}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-secondary btn-sm">
                <Check size={14} /> Confirm Delivery Address
              </button>
            </div>
          </form>

          <RealPaymentUI
            amount={estimatedTotal}
            onPaymentComplete={handlePaymentSuccess}
            isProcessing={createStatus === 'loading'}
          />
        </div>

        {/* Right Column: Order Review Panel & Promo Code */}
        <aside
          className="card"
          style={{
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            position: 'sticky',
            top: 'calc(var(--header-height) + 4rem)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
            <h3 className="editorial-title" style={{ fontSize: '1.2rem' }}>
              Order Summary
            </h3>
            <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {cartItems.length} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'}
            </span>
          </div>

          <div
            style={{
              maxHeight: '240px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              paddingRight: '0.35rem',
            }}
          >
            {cartItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  category={item.category}
                  style={{
                    width: '48px',
                    height: '48px',
                    objectFit: 'contain',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#ffffff',
                    padding: '4px',
                    border: '1px solid var(--border-light)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.title}
                  </p>
                  <p className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Qty: {item.quantity} × ₹{item.price.toFixed(2)}
                  </p>
                </div>
                <PriceDisplay price={item.price * item.quantity} size="sm" />
              </div>
            ))}
          </div>

          {/* Promo Code inside Checkout */}
          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.9rem' }}>
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '0.45rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag
                  size={13}
                  style={{
                    position: 'absolute',
                    left: '0.7rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  placeholder="Code: ATELIER15 / UPI50"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="form-input font-mono"
                  style={{ paddingLeft: '2rem', fontSize: '0.78rem', paddingTop: '0.45rem', paddingBottom: '0.45rem' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div
                style={{
                  marginTop: '0.55rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--success-bg)',
                  border: '1px solid var(--success-border)',
                  color: 'var(--success-text)',
                  padding: '0.4rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                <span className="font-mono">{appliedCoupon} (-₹{discount.toFixed(2)})</span>
                <button
                  type="button"
                  onClick={() => dispatch(removeCoupon())}
                  aria-label="Remove coupon"
                  style={{ color: 'var(--success-text)' }}
                >
                  <X size={13} />
                </button>
              </div>
            )}
          </div>

          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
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
              <span>Insured Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="font-mono" style={{ color: 'var(--success-text)', fontWeight: 700, fontSize: '0.82rem' }}>FREE</span>
                ) : (
                  <PriceDisplay price={shipping} size="sm" />
                )}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>GST (5%)</span>
              <PriceDisplay price={tax} size="sm" />
            </div>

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
                Payable Total
              </span>
              <PriceDisplay price={estimatedTotal} size="lg" />
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        @media (max-width: 840px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
          .checkout-stepper-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .checkout-stepper-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CheckoutPage;
