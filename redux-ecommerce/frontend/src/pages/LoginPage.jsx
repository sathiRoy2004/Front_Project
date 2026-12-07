import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, AlertCircle, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  loginUser,
  clearAuthError,
  selectIsAuthenticated,
  selectAuthStatus,
  selectAuthError,
} from '../features/auth/authSlice.js';

export const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const status = useAppSelector(selectAuthStatus);
  const authError = useAppSelector(selectAuthError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [clientErrors, setClientErrors] = useState({});

  const from = location.state?.from?.pathname || '/account';

  useEffect(() => {
    dispatch(clearAuthError());
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from, dispatch]);

  const validate = () => {
    const errors = {};
    if (!email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please provide a valid email';
    }

    if (!password) {
      errors.password = 'Password is required';
    }
    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleDemoLogin = async () => {
    setEmail('anubhav@example.com');
    setPassword('Password123!');
    try {
      await dispatch(loginUser({ email: 'anubhav@example.com', password: 'Password123!' })).unwrap();
      toast.success('Signed in with Demo Patron Account.');
      navigate(from, { replace: true });
    } catch (err) {
      // Handled via redux state authError
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await dispatch(loginUser({ email, password })).unwrap();
      toast.success('Signed in. Welcome back to ShopSphere.');
      navigate(from, { replace: true });
    } catch (err) {
      // Handled via redux state authError
    }
  };

  return (
    <div
      className="container"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3.5rem 1rem',
        minHeight: '75vh',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '450px',
          padding: '2.5rem',
          borderRadius: 'var(--radius-xl)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.25rem' }}>
          <span className="editorial-kicker">PATRON ACCESS</span>
          <h1 className="editorial-title" style={{ fontSize: '1.9rem', marginTop: '0.35rem', marginBottom: '0.35rem' }}>
            Welcome Back
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Sign in to view your order ledger and express checkout
          </p>
        </div>

        {authError && (
          <div
            style={{
              backgroundColor: 'var(--danger-bg)',
              color: 'var(--danger-text)',
              border: '1px solid var(--danger-border)',
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email-input">
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="email-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                autoComplete="email"
              />
            </div>
            {clientErrors.email && <p className="form-error">{clientErrors.email}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password-input">
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {clientErrors.password && <p className="form-error">{clientErrors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '0.35rem' }}
          >
            {status === 'loading' ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="spinner" style={{ width: '1.15rem', height: '1.15rem', borderWidth: '2px' }} />
                <span>Signing in...</span>
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>Sign In</span>
                <ArrowRight size={17} />
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={status === 'loading'}
            className="btn btn-secondary"
            style={{
              width: '100%',
              marginTop: '0.75rem',
            }}
          >
            <KeyRound size={15} />
            <span>Instant Demo Sign-In (1-Click)</span>
          </button>
        </form>

        <div
          style={{
            marginTop: '1.85rem',
            paddingTop: '1.35rem',
            borderTop: '1px solid var(--border-light)',
            textAlign: 'center',
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>New to ShopSphere? </span>
          <Link
            to="/register"
            style={{ fontWeight: 700, color: 'var(--accent-copper)' }}
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
