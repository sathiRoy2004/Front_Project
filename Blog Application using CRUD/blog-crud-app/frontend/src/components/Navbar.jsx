import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Moon, Sun, Search, PenSquare, Feather } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import './Navbar.css';

const Navbar = ({ bookmarkCount = 0, onOpenCommand, onOpenBookmarks }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <header className="navbar-shell">
      <nav className="navbar container" aria-label="Primary navigation">
        <Link to="/" className="navbar-brand">
          <span className="brand-emblem" aria-hidden="true">
            <Feather size={18} />
          </span>
          <span className="brand-copy">
            <span className="brand-text">Folio</span>
            <span className="brand-sub">Dispatch</span>
          </span>
        </Link>

        <div className="navbar-center">
          <Link
            to="/"
            className={`nav-pill ${location.pathname === '/' ? 'is-active' : ''}`}
          >
            Journal
          </Link>
          <button
            type="button"
            className="nav-pill"
            onClick={onOpenBookmarks}
          >
            <Bookmark size={15} />
            <span>Saved</span>
            {bookmarkCount > 0 && (
              <span className="nav-count-badge">{bookmarkCount}</span>
            )}
          </button>
          <button
            type="button"
            className="nav-search-trigger"
            onClick={onOpenCommand}
            aria-label="Quick search and commands"
          >
            <Search size={15} />
            <span className="search-trigger-label">Quick jump</span>
            <kbd className="kbd-hint">Ctrl K</kbd>
          </button>
        </div>

        <div className="navbar-actions">
          <Link to="/create" className="btn btn-primary nav-write-btn">
            <PenSquare size={16} />
            <span>Write Story</span>
          </Link>
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
