import React, { useEffect, useState } from 'react';
import {
  PackageCheck,
  ChevronDown,
  ChevronUp,
  MapPin,
  AlertCircle,
  Printer,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  fetchUserOrders,
  selectOrders,
  selectOrdersStatus,
  selectOrdersError,
} from '../features/orders/ordersSlice.js';
import PriceDisplay from '../components/common/PriceDisplay.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SafeImage from '../components/common/SafeImage.jsx';

export const OrderHistoryPage = () => {
  const dispatch = useAppDispatch();

  const orders = useAppSelector(selectOrders);
  const status = useAppSelector(selectOrdersStatus);
  const error = useAppSelector(selectOrdersError);

  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    dispatch(fetchUserOrders());
  }, [dispatch]);

  const toggleOrderDetails = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <div className="container" style={{ paddingBottom: '4rem', maxWidth: '960px' }}>
      <Breadcrumbs items={[{ label: 'Account', path: '/account' }, { label: 'Order History' }]} />

      <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
        <span className="editorial-kicker">PURCHASE LEDGER</span>
        <h1 className="editorial-title" style={{ fontSize: '2.1rem', marginTop: '0.2rem' }}>
          Order History
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Review itemized receipts, UTR references, and dispatch tracking for all recorded orders
        </p>
      </div>

      {status === 'loading' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[1, 2].map((i) => (
            <div key={i} className="card skeleton" style={{ height: '150px', borderRadius: 'var(--radius-xl)' }} />
          ))}
        </div>
      )}

      {status === 'failed' && (
        <div
          style={{
            backgroundColor: 'var(--danger-bg)',
            color: 'var(--danger-text)',
            border: '1px solid var(--danger-border)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <AlertCircle size={22} />
            <div>
              <p style={{ fontWeight: 700 }}>Unable to retrieve orders</p>
              <p style={{ fontSize: '0.85rem' }}>{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dispatch(fetchUserOrders())}
            className="btn btn-primary btn-sm"
          >
            Retry
          </button>
        </div>
      )}

      {status !== 'loading' && orders.length === 0 && (
        <EmptyState
          icon={PackageCheck}
          title="No orders recorded yet"
          description="Once you complete checkout, your itemized receipts and dispatch records will appear here."
          actionText="Browse Archive"
          actionLink="/products"
        />
      )}

      {orders.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map((order) => {
            const isExpanded = expandedOrderId === order._id;
            const dateStr = new Date(order.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });

            return (
              <div
                key={order._id}
                className="card"
                style={{
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                }}
              >
                {/* Order Summary Header Bar */}
                <div
                  style={{
                    padding: '1.45rem 1.6rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.75rem', alignItems: 'center' }}>
                    <div>
                      <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Order ID
                      </p>
                      <p className="font-mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-600)' }}>
                        #{order._id}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Placed On
                      </p>
                      <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {dateStr}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Total
                      </p>
                      <PriceDisplay price={order.total} size="sm" />
                    </div>

                    <div>
                      <span className="badge badge-success" style={{ padding: '0.26rem 0.65rem' }}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleOrderDetails(order._id)}
                    className="btn btn-secondary btn-sm"
                    style={{ marginLeft: 'auto' }}
                  >
                    <span>{isExpanded ? 'Hide Receipt' : 'View Receipt'}</span>
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                </div>

                {/* Collapsible Order Breakdown */}
                {isExpanded && (
                  <div
                    style={{
                      padding: '1.75rem',
                      borderTop: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.5rem',
                    }}
                  >
                    {/* Payment Method & UTR Metadata Bar */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem 1rem',
                        backgroundColor: 'var(--bg-surface)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        fontSize: '0.82rem',
                      }}
                    >
                      <span>
                        <strong>Mode:</strong> {order.paymentMethod}
                      </span>
                      {order.transactionRef && (
                        <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                          UTR: {order.transactionRef}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                      >
                        <Printer size={13} /> Print Receipt
                      </button>
                    </div>

                    <div>
                      <h4 className="editorial-kicker" style={{ marginBottom: '0.75rem' }}>
                        ITEMIZED LINE LIST ({order.items.length})
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              backgroundColor: 'var(--bg-surface)',
                              padding: '0.8rem 1rem',
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--border-light)',
                              gap: '1rem',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                              {item.image && (
                                <SafeImage
                                  src={item.image}
                                  alt={item.title}
                                  category={item.category}
                                  style={{
                                    width: '46px',
                                    height: '46px',
                                    objectFit: 'contain',
                                    borderRadius: 'var(--radius-sm)',
                                    backgroundColor: '#ffffff',
                                    padding: '3px',
                                    border: '1px solid var(--border-light)',
                                    flexShrink: 0,
                                  }}
                                />
                              )}
                              <div style={{ minWidth: 0 }}>
                                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                  {item.title}
                                </p>
                                <p className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                                  Qty: {item.quantity} × ₹{item.price.toFixed(2)} {item.variant ? `· ${item.variant}` : ''}
                                </p>
                              </div>
                            </div>
                            <PriceDisplay price={item.itemTotal} size="sm" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: '1.5rem',
                        backgroundColor: 'var(--bg-surface)',
                        padding: '1.25rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem' }}>
                          <MapPin size={15} color="var(--primary-600)" />
                          <h5 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            Dispatch Destination
                          </h5>
                        </div>
                        <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{order.shippingAddress.fullName}</p>
                        <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{order.shippingAddress.street}</p>
                        <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                          {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                        </p>
                        <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{order.shippingAddress.country}</p>
                        <p className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                          Tel: {order.shippingAddress.phone}
                        </p>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.875rem' }}>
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
                          <span className="font-mono" style={{ fontWeight: 700, color: order.shippingCost === 0 ? 'var(--success-text)' : 'var(--text-primary)' }}>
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
                            paddingTop: '0.55rem',
                            marginTop: '0.25rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                          }}
                        >
                          <span>Grand Total</span>
                          <PriceDisplay price={order.total} size="md" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
