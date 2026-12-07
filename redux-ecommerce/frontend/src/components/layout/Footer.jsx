import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, Lock, X } from 'lucide-react';

export const Footer = () => {
  const [policyModal, setPolicyModal] = useState(null);

  const policyContent = {
    shipping: {
      title: 'Pan-India Shipping & Dispatch Policy',
      body: 'Orders exceeding ₹999 qualify for complimentary insured express shipping across India (2–4 business days). Orders below ₹999 carry a flat ₹99 standard dispatch charge. Every parcel is sealed and trackable directly from your Order History ledger.',
    },
    privacy: {
      title: 'Privacy, Security & Client Persistence',
      body: 'ShopSphere operates 100% client-side with local browser storage for your cart, account session, theme preference, and order archive. No payment card numbers or sensitive CVVs are stored or transmitted externally.',
    },
  };

  return (
    <footer
      style={{
        backgroundColor: '#141210',
        color: '#b8b0a4',
        borderTop: '1px solid #2b2722',
        marginTop: 'auto',
      }}
    >
      {/* Guarantee Pillars Strip */}
      <div style={{ borderBottom: '1px solid #26221e', padding: '2.5rem 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              {
                Icon: Truck,
                title: 'Complimentary Dispatch',
                desc: 'Free insured Pan-India courier on orders above ₹999',
              },
              {
                Icon: Lock,
                title: 'Encrypted UPI & Cards',
                desc: 'Supports GPay, PhonePe, Paytm, RuPay & Net Banking',
              },
              {
                Icon: RefreshCw,
                title: '30-Day Archive Returns',
                desc: 'Straightforward replacement & return window',
              },
              {
                Icon: ShieldCheck,
                title: 'Verified Provenance',
                desc: 'Curated external catalogue with guaranteed INR billing',
              },
            ].map(({ Icon, title, desc }) => (
              <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(217, 120, 72, 0.14)',
                    border: '1px solid rgba(217, 120, 72, 0.28)',
                    color: '#e08b5f',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <h4 style={{ color: '#f3ede2', fontSize: '0.92rem', fontWeight: 700 }}>{title}</h4>
                  <p style={{ fontSize: '0.8rem', color: '#9c9488', marginTop: '0.15rem', lineHeight: 1.45 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div style={{ padding: '3.5rem 0 2.25rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '2.5rem',
              marginBottom: '3rem',
            }}
          >
            {/* Brand Statement */}
            <div>
              <Link
                to="/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  color: '#f3ede2',
                  marginBottom: '1rem',
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#1e5b4d',
                    color: '#fffdf8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: '1rem',
                  }}
                >
                  S.
                </div>
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.35rem' }}>
                  ShopSphere
                </span>
              </Link>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.65, color: '#9c9488', maxWidth: '300px' }}>
                A flagship retail storefront curated for discerning Indian buyers. Electronics, fine jewellery, and tailored essentials priced transparently in INR.
              </p>
            </div>

            {/* Departments */}
            <div>
              <h5
                className="font-mono"
                style={{
                  color: '#f3ede2',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '1.1rem',
                }}
              >
                Departments
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem' }}>
                <li><Link to="/products" style={{ color: '#b8b0a4' }}>All Pieces</Link></li>
                <li><Link to="/products?category=electronics" style={{ color: '#b8b0a4' }}>Electronics & Displays</Link></li>
                <li><Link to="/products?category=jewelery" style={{ color: '#b8b0a4' }}>Fine Jewellery</Link></li>
                <li><Link to="/products?category=men's%20clothing" style={{ color: '#b8b0a4' }}>Menswear</Link></li>
                <li><Link to="/products?category=women's%20clothing" style={{ color: '#b8b0a4' }}>Womenswear</Link></li>
              </ul>
            </div>

            {/* Patron Care */}
            <div>
              <h5
                className="font-mono"
                style={{
                  color: '#f3ede2',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '1.1rem',
                }}
              >
                Patron Services
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.86rem' }}>
                <li><Link to="/cart" style={{ color: '#b8b0a4' }}>Shopping Bag</Link></li>
                <li><Link to="/orders" style={{ color: '#b8b0a4' }}>Order Archive</Link></li>
                <li><Link to="/account" style={{ color: '#b8b0a4' }}>Patron Profile</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal(policyContent.shipping)}
                    style={{ color: '#b8b0a4', fontSize: '0.86rem', textAlign: 'left' }}
                  >
                    Shipping Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal(policyContent.privacy)}
                    style={{ color: '#b8b0a4', fontSize: '0.86rem', textAlign: 'left' }}
                  >
                    Privacy & Security
                  </button>
                </li>
              </ul>
            </div>

            {/* Technical Architecture */}
            <div>
              <h5
                className="font-mono"
                style={{
                  color: '#f3ede2',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '1.1rem',
                }}
              >
                Engineering Stack
              </h5>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.9rem' }}>
                {['React 19', 'Redux Toolkit', 'Redux Persist', 'LocalStorage', 'Vite 6', 'Vitest'].map((tech) => (
                  <span
                    key={tech}
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      padding: '0.22rem 0.55rem',
                      backgroundColor: '#211e1a',
                      border: '1px solid #312c26',
                      borderRadius: 'var(--radius-sm)',
                      color: '#d5cdc0',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.78rem', color: '#8c8478', lineHeight: 1.55 }}>
                Normalized state management with offline fallback catalogue and persistent local order ledger.
              </p>
            </div>
          </div>

          <div
            style={{
              paddingTop: '1.75rem',
              borderTop: '1px solid #26221e',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              fontSize: '0.8rem',
              color: '#8c8478',
            }}
          >
            <p>© {new Date().getFullYear()} ShopSphere Atelier Commerce. All rights reserved.</p>
            <p className="font-mono" style={{ fontSize: '0.72rem' }}>MUMBAI · BENGALURU · NEW DELHI · CHENNAI</p>
          </div>
        </div>
      </div>

      {/* Policy Detail Dialog */}
      {policyModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(16, 15, 13, 0.72)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              maxWidth: '480px',
              width: '100%',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                color: 'var(--text-muted)',
              }}
              aria-label="Close policy dialog"
            >
              <X size={20} />
            </button>
            <h3 className="editorial-title" style={{ fontSize: '1.35rem', marginBottom: '0.85rem', paddingRight: '1.5rem' }}>
              {policyModal.title}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
              {policyModal.body}
            </p>
            <button type="button" onClick={() => setPolicyModal(null)} className="btn btn-primary btn-sm">
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
