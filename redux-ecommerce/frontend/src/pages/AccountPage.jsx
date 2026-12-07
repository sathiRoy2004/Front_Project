import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Calendar,
  ShieldCheck,
  PackageCheck,
  LogOut,
  ShoppingBag,
  Heart,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  selectCurrentUser,
  logoutUser,
} from '../features/auth/authSlice.js';
import {
  fetchUserOrders,
  selectOrders,
} from '../features/orders/ordersSlice.js';
import { selectWishlist } from '../features/preferences/preferencesSlice.js';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import ConfirmationModal from '../components/common/ConfirmationModal.jsx';
import ProductCard from '../components/products/ProductCard.jsx';

export const AccountPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user = useAppSelector(selectCurrentUser);
  const orders = useAppSelector(selectOrders);
  const wishlist = useAppSelector(selectWishlist);

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchUserOrders());
  }, [dispatch]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success('Signed out successfully');
      setLogoutModalOpen(false);
      navigate('/');
    } catch (err) {
      toast.error('Failed to sign out');
    }
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : 'Recent Member';

  return (
    <div className="container" style={{ paddingBottom: '4rem', maxWidth: '1040px' }}>
      <Breadcrumbs items={[{ label: 'Patron Account' }]} />

      <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem' }}>
        <span className="editorial-kicker">MEMBERSHIP PROFILE</span>
        <h1 className="editorial-title" style={{ fontSize: '2.1rem', marginTop: '0.2rem' }}>
          Account Profile
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.25rem' }}>
        {/* Profile Card */}
        <div
          className="card"
          style={{
            padding: '2.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--primary-600)',
                color: '#fffdf8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                fontWeight: 700,
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>

            <div>
              <h2 className="editorial-title" style={{ fontSize: '1.45rem' }}>
                {user?.name}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.25rem' }}>
                <Mail size={15} />
                <span>{user?.email}</span>
              </div>
              <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.76rem', marginTop: '0.35rem' }}>
                <Calendar size={13} />
                <span>Member since {memberSince}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLogoutModalOpen(true)}
            className="btn btn-danger btn-sm"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Account Overview Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}
        >
          <Link
            to="/orders"
            className="card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-50)',
                border: '1px solid var(--border-light)',
                color: 'var(--primary-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PackageCheck size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Orders Placed
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                {orders.length} {orders.length === 1 ? 'order' : 'orders'} stored in your local ledger
              </p>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--accent-copper)', fontWeight: 700, marginTop: 'auto' }}>
              View order history →
            </span>
          </Link>

          <div
            className="card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--success-bg)',
                border: '1px solid var(--success-border)',
                color: 'var(--success-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Session Persistence
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Active patron session persisted seamlessly via local browser storage
              </p>
            </div>
            <span className="badge badge-success" style={{ width: 'fit-content', marginTop: 'auto' }}>
              Active Session Verified
            </span>
          </div>

          <Link
            to="/products"
            className="card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-light)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShoppingBag size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Continue Browsing
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Explore more electronics, jewellery, and essentials from the archive
              </p>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--primary-600)', fontWeight: 700, marginTop: 'auto' }}>
              Browse archive →
            </span>
          </Link>
        </div>

        {/* Saved Wishlist Collection */}
        <section style={{ marginTop: '0.75rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.25rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid var(--border-light)',
            }}
          >
            <div>
              <span className="editorial-kicker">
                <Heart size={13} /> SAVED ARCHIVE
              </span>
              <h2 className="editorial-title" style={{ fontSize: '1.5rem', marginTop: '0.2rem' }}>
                Saved Wishlist ({wishlist.length})
              </h2>
            </div>
            <Link to="/products" className="btn btn-secondary btn-sm">
              Explore More
            </Link>
          </div>

          {wishlist.length === 0 ? (
            <div
              className="card"
              style={{
                padding: '2rem',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
              }}
            >
              Tap the heart icon on any product card to bookmark items here for later.
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {wishlist.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          )}
        </section>
      </div>

      <ConfirmationModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={handleLogout}
        title="Sign Out of ShopSphere?"
        message="Are you sure you want to end your current session? Your saved cart, wishlist, and order ledger will remain intact."
        confirmText="Sign Out"
        danger={false}
      />
    </div>
  );
};

export default AccountPage;
