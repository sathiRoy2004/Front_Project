import { Link, useLocation } from 'react-router-dom';
import { Film, Heart, Moon, Sun, Home } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getFavorites } from '../utils/storage';

export default function Navbar() {
  const location = useLocation();
  const [favoritesCount, setFavoritesCount] = useState(() => getFavorites().length);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return savedTheme === 'dark' || (!savedTheme && prefersDark);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  useEffect(() => {
    const updateCount = () => {
      setFavoritesCount(getFavorites().length);
    };

    window.addEventListener('favoritesUpdated', updateCount);

    return () => {
      window.removeEventListener('favoritesUpdated', updateCount);
    };
  }, [location]);

  return (
    <div className="glass-nav-wrap">
      <nav className="glass-nav" aria-label="Main navigation">
        <div className="navbar-content">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <Film size={18} strokeWidth={2.2} />
            </span>
            <span>CineGlass</span>
          </Link>

          <div className="nav-links">
            <div className="nav-pill-group">
              <Link
                to="/"
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                <Home size={16} />
                <span className="nav-text">Discover</span>
              </Link>
              <Link
                to="/favorites"
                className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
              >
                <Heart size={16} />
                <span className="nav-text">Favorites</span>
                {favoritesCount > 0 && (
                  <span className="favorites-badge">{favoritesCount}</span>
                )}
              </Link>
            </div>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
