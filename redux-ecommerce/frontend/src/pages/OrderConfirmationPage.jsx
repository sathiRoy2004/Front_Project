import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, Truck, Calendar, MapPin, Printer } from 'lucide-react';
import PriceDisplay from '../components/common/PriceDisplay.jsx';
import SafeImage from '../components/common/SafeImage.jsx';

export const OrderConfirmationPage = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/orders" replace />;
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const trackingStages = [
    { label: 'Order Confirmed', done: true },
    { label: 'Quality Inspected', done: true },
    { label: 'Courier Dispatch', done: false },
    { label: 'Out for Delivery', done: false },
  ];

  return (
    <div className="container" style={{ padding: '3rem 1rem 5rem', maxWidth: '820px' }}>
      {/* Confirmation Masthead */}
      <div
        style={{
          textAlign: 'center',
          backgroundColor: 'var(--bg-surface)',
          padding: '3rem 2rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-medium)',
          boxShadow: 'var(--shadow-md)',
          marginBottom: '2rem',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--success-bg)',
            border: '1px solid var(--success-border)',
            color: 'var(--success-text)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          <CheckCircle2 size={34} />
        </div>

        <span className="editorial-kicker" style={{ marginBottom: '0.4rem' }}>
          DISPATCH RECEIPT
        </span>
        <h1 className="editorial-title" style={{ fontSize: '2.15rem', marginBottom: '0.5rem' }}>
          Thank You For Your Order
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', maxWidth: '480px', margin: '0 auto 1.5rem' }}>
          Your order has been verified, settled, and recorded in your personal ledger for dispatch.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              padding: '0.5rem 1.1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>Order ID:</span>
            <strong style={{ color: 'var(--primary-600)' }}>#{order._id}</strong>
          </div>

          {order.transactionRef && (
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-light)',
                padding: '0.5rem 1.1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>UTR Ref:</span>
              <strong style={{ color: 'var(--text-primary)' }}>{order.transactionRef}</strong>
            </div>
          )}
        </div>
      </div>

      {/* Receipt Ledger Card */}
      <div
        className="card"
        style={{
          padding: '2.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.75rem',
        }}
      >
        {/* 4-Stage Fulfillment Timeline */}
        <div
          style={{
            padding: '1.25rem',
            backgroundColor: 'var(--bg-subtle)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
          }}
        >
          <p className="editorial-kicker" style={{ marginBottom: '0.85rem' }}>FULFILLMENT TIMELINE</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
            {trackingStages.map((stage, idx) => (
              <div
                key={stage.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.82rem',
                  fontWeight: stage.done ? 700 : 500,
                  color: stage.done ? 'var(--success-text)' : 'var(--text-muted)',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    backgroundColor: stage.done ? 'var(--success-bg)' : 'var(--bg-surface)',
                    border: '1px solid',
                    borderColor: stage.done ? 'var(--success-border)' : 'var(--border-medium)',
                  }}
                >
                  {stage.done ? '✓' : idx + 1}
                </span>
                <span>{stage.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.25rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid var(--border-light)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Calendar size={17} color="var(--primary-600)" />
            <div>
              <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date Placed</p>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{formattedDate}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Package size={17} color="var(--primary-600)" />
            <div>
              <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</p>
              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--success-text)' }}>{order.status}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Truck size={17} color="var(--primary-600)" />
            <div>
              <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Payment Mode</p>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{order.paymentMethod}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="editorial-kicker" style={{ marginBottom: '0.85rem' }}>
            PURCHASED ITEMS
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {order.items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem 0',
                  borderBottom: idx < order.items.length - 1 ? '1px solid var(--border-light)' : 'none',
                }}
              >
                {item.image && (
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    category={item.category}
                    style={{
                      width: '54px',
                      height: '54px',
                      objectFit: 'contain',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light)',
                      padding: '4px',
                    }}
                  />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {item.title}
                  </p>
                  <p className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Quantity: {item.quantity} × ₹{item.price.toFixed(2)} {item.variant ? `· ${item.variant}` : ''}
                  </p>
                </div>
                <PriceDisplay price={item.itemTotal} size="md" />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-light)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem' }}>
              <MapPin size={16} color="var(--primary-600)" />
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Delivery Destination
              </h4>
            </div>
            <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {order.shippingAddress.fullName}
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {order.shippingAddress.street}
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {order.shippingAddress.country}
            </p>
            <p className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Tel: {order.shippingAddress.phone}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <PriceDisplay price={order.subtotal} size="sm" />
            </div>
            {order.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success-text)', fontWeight: 600 }}>
                <span>Discount ({order.couponCode})</span>
                <span className="font-mono">- ₹{order.discount.toFixed(2)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Insured Shipping</span>
              <span className="font-mono" style={{ color: order.shippingCost === 0 ? 'var(--success-text)' : 'var(--text-primary)', fontWeight: 700 }}>
                {order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>GST (5%)</span>
              <PriceDisplay price={order.tax} size="sm" />
            </div>
            <div
              style={{
                borderTop: '1px solid var(--border-medium)',
                paddingTop: '0.75rem',
                marginTop: '0.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Total Settled
              </span>
              <PriceDisplay price={order.total} size="lg" />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '1rem' }}>
          <button type="button" onClick={() => window.print()} className="btn btn-secondary">
            <Printer size={15} />
            <span>Print Tax Receipt</span>
          </button>
          <Link to="/orders" className="btn btn-primary" style={{ flex: 1 }}>
            <span>View Order Archive</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/products" className="btn btn-secondary" style={{ flex: 1 }}>
            Continue Browsing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
