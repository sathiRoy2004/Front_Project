import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  User,
  Search,
  Menu,
  X,
  PackageCheck,
  LogOut,
  ChevronDown,
  Sun,
  Moon,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks.js';
import { selectCartItemCount } from '../../features/cart/cartSlice.js';
import {
  selectCurrentUser,
  selectIsAuthenticated,
  logoutUser,
} from '../../features/auth/authSlice.js';
import { setSearchTerm, setSelectedCategory } from '../../features/products/productsSlice.js';
import { selectTheme, toggleTheme } from '../../features/preferences/preferencesSlice.js';
import toast from 'react-hot-toast';

export const Header = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = useAppSelector(selectCartItemCount);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);
  const theme = useAppSelector(selectTheme);

  const [searchInput, setSearchInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(searchInput));
    navigate('/products');
    setMobileMenuOpen(false);
  };

  const handleQuickCategory = (slug) => {
    dispatch(setSelectedCategory(slug));
    navigate(slug === 'all' ? '/products' : `/products?category=${encodeURIComponent(slug)}`);
    setMobileMenuOpen(false);
  };

  const handleThemeToggle = () => {
    const nextTheme = theme === 'dark' ? 'Light' : 'Dark';
    dispatch(toggleTheme());
    toast.success(`${nextTheme} theme enabled`, { duration: 1800 });
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success('Signed out successfully');
      setUserDropdownOpen(false);
      navigate('/');
    } catch (err) {
      toast.error('Failed to sign out');
    }
  };

  const quickNavLinks = [
    { label: 'All Pieces', slug: 'all' },
    { label: 'Electronics', slug: 'electronics' },
    { label: 'Jewellery', slug: 'jewelery' },
    { label: 'Menswear', slug: "men's clothing" },
    { label: 'Womenswear', slug: "women's clothing" },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'var(--header-bg)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-light)',
      }}
    >
      {/* Top Editorial Utility Ribbon */}
      <div
        style={{
          backgroundColor: 'var(--primary-600)',
          color: '#fffdf8',
          fontSize: '0.73rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          padding: '0.42rem 0',
          borderBottom: '1px solid rgba(255, 253, 248, 0.1)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <span className="font-mono">COMPLIMENTARY INSURED SHIPPING ON ORDERS OVER ₹999</span>
          <span className="font-mono utility-ribbon-right" style={{ opacity: 0.9 }}>
            INSTANT UPI · RUPAY · 30-DAY ARCHIVE RETURNS
          </span>
        </div>
      </div>

      {/* Primary Navigation Row */}
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 'var(--header-height)',
            gap: '1.5rem',
          }}
        >
          {/* Architectural Brand Mark */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
              color: 'var(--text-primary)',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-600)',
                color: '#fffdf8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-light)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: '1.15rem',
                letterSpacing: '-0.04em',
              }}
            >
              S.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  fontSize: '1.38rem',
                  letterSpacing: '-0.02em',
                }}
              >
                ShopSphere
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                Atelier Commerce
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            style={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              flex: 1,
              maxWidth: '420px',
            }}
            className="search-form-desktop"
          >
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '0.9rem',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="text"
              placeholder="Search electronics, jewellery, apparel..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="form-input"
              style={{
                paddingLeft: '2.45rem',
                paddingRight: '4.2rem',
                paddingTop: '0.52rem',
                paddingBottom: '0.52rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-medium)',
                fontSize: '0.875rem',
              }}
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              style={{
                position: 'absolute',
                right: '4px',
                padding: '0.32rem 0.65rem',
                fontSize: '0.75rem',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              Search
            </button>
          </form>

          {/* Desktop Right Controls */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontWeight: 600,
              fontSize: '0.875rem',
            }}
            className="nav-desktop"
          >
            <Link
              to="/products"
              className="btn btn-secondary btn-sm"
              style={{
                borderColor: location.pathname === '/products' ? 'var(--primary-600)' : 'transparent',
                backgroundColor: location.pathname === '/products' ? 'var(--primary-50)' : 'transparent',
                color: location.pathname === '/products' ? 'var(--primary-600)' : 'var(--text-primary)',
                boxShadow: 'none',
              }}
            >
              Catalog
            </Link>

            {/* Cart Pill */}
            <Link
              to="/cart"
              className="btn btn-secondary btn-sm"
              style={{
                gap: '0.45rem',
                padding: '0.48rem 0.85rem',
              }}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingBag size={16} />
              <span>Bag</span>
              {cartCount > 0 && (
                <span
                  className="font-mono"
                  style={{
                    backgroundColor: 'var(--accent-copper)',
                    color: '#fffdf8',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    minWidth: '20px',
                    height: '20px',
                    borderRadius: 'var(--radius-full)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 5px',
                  }}
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={handleThemeToggle}
              className="btn btn-secondary btn-sm"
              style={{
                width: '36px',
                height: '36px',
                padding: 0,
                justifyContent: 'center',
              }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun size={16} style={{ color: 'var(--accent-gold)' }} />
              ) : (
                <Moon size={16} style={{ color: 'var(--text-secondary)' }} />
              )}
            </button>

            {/* Auth State / Account Dropdown */}
            {isAuthenticated ? (
              <div style={{ position: 'relative' }} ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="btn btn-secondary btn-sm"
                  style={{
                    gap: '0.45rem',
                    padding: '0.32rem 0.7rem 0.32rem 0.4rem',
                  }}
                  aria-expanded={userDropdownOpen}
                >
                  <div
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--primary-600)',
                      color: '#fffdf8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span style={{ maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user?.name?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown size={14} style={{ opacity: 0.7 }} />
                </button>

                {userDropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      width: '220px',
                      backgroundColor: 'var(--bg-surface)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-medium)',
                      boxShadow: 'var(--shadow-lg)',
                      padding: '0.45rem',
                      zIndex: 100,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.15rem',
                    }}
                  >
                    <div style={{ padding: '0.55rem 0.7rem', borderBottom: '1px solid var(--border-light)', marginBottom: '0.2rem' }}>
                      <p className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Patron Account
                      </p>
                      <p style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {user?.email}
                      </p>
                    </div>

                    <Link
                      to="/account"
                      onClick={() => setUserDropdownOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.55rem 0.7rem',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.85rem',
                        color: 'var(--text-primary)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-subtle)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <User size={15} /> My Account
                    </Link>

                    <Link
                      to="/orders"
                      onClick={() => setUserDropdownOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.55rem 0.7rem',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.85rem',
                        color: 'var(--text-primary)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-subtle)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <PackageCheck size={15} /> Order History
                    </Link>

                    <div style={{ borderTop: '1px solid var(--border-light)', margin: '0.2rem 0' }} />

                    <button
                      type="button"
                      onClick={handleLogout}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.55rem 0.7rem',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.85rem',
                        color: 'var(--danger-text)',
                        width: '100%',
                        textAlign: 'left',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--danger-bg)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Link to="/login" className="btn btn-secondary btn-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Register
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Controls */}
          <div style={{ display: 'none', alignItems: 'center', gap: '0.5rem' }} className="mobile-menu-toggle">
            <Link
              to="/cart"
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.4rem 0.65rem', gap: '0.35rem' }}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingBag size={16} />
              <span className="font-mono" style={{ fontSize: '0.75rem' }}>{cartCount}</span>
            </Link>

            <button
              type="button"
              onClick={handleThemeToggle}
              className="btn btn-secondary btn-sm"
              style={{ width: '36px', height: '36px', padding: 0 }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun size={17} style={{ color: 'var(--accent-gold)' }} />
              ) : (
                <Moon size={17} style={{ color: 'var(--text-secondary)' }} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="btn btn-secondary btn-sm"
              style={{ width: '36px', height: '36px', padding: 0 }}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Sub-Header Editorial Department Bar (Desktop Maximalist Navigation) */}
        <div
          className="department-subbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border-light)',
            padding: '0.5rem 0',
            fontSize: '0.8rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {quickNavLinks.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => handleQuickCategory(item.slug)}
                style={{
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  padding: '0.15rem 0',
                  borderBottom: '1.5px solid transparent',
                  transition: 'color 0.15s ease, border-color 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--primary-600)';
                  e.currentTarget.style.borderBottomColor = 'var(--accent-copper)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.borderBottomColor = 'transparent';
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            EDITION 2026 · ALL VALUATIONS IN INR (₹)
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              padding: '1rem 0 1.5rem',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <form onSubmit={handleSearchSubmit} style={{ position: 'relative', width: '100%' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.4rem' }}
              />
            </form>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {quickNavLinks.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleQuickCategory(item.slug)}
                  className="btn btn-secondary btn-sm"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
              {isAuthenticated ? (
                <>
                  <Link
                    to="/account"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ padding: '0.5rem 0', fontWeight: 600, color: 'var(--text-primary)' }}
                  >
                    My Account ({user?.name})
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ padding: '0.5rem 0', fontWeight: 600, color: 'var(--text-primary)' }}
                  >
                    Order History
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    style={{
                      padding: '0.5rem 0',
                      fontWeight: 600,
                      color: 'var(--danger-text)',
                      textAlign: 'left',
                    }}
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 820px) {
          .search-form-desktop,
          .nav-desktop,
          .department-subbar,
          .utility-ribbon-right {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
