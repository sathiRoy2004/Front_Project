import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, PenSquare, Bookmark, Moon, Sun, ArrowRight, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { getReadingTime } from '../utils/wordCounter';
import './CommandPalette.css';

const CommandPalette = ({ isOpen, onClose, blogs, onOpenBookmarks }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const quickActions = [
      {
        id: 'action-create',
        kind: 'action',
        label: 'Write a new story',
        subtitle: 'Open editorial composer',
        icon: 'pen',
        run: () => navigate('/create')
      },
      {
        id: 'action-bookmarks',
        kind: 'action',
        label: 'Open Reading List',
        subtitle: 'View saved articles',
        icon: 'bookmark',
        run: () => onOpenBookmarks()
      },
      {
        id: 'action-theme',
        kind: 'action',
        label: theme === 'dark' ? 'Switch to Light Surface' : 'Switch to Dark Surface',
        subtitle: 'Toggle neumorphic theme',
        icon: 'theme',
        run: () => toggleTheme()
      }
    ];

    const matchingActions = q
      ? quickActions.filter((a) => a.label.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q))
      : quickActions;

    const matchingBlogs = blogs
      .filter((blog) => {
        if (!q) return true;
        return (
          blog.title.toLowerCase().includes(q) ||
          blog.author.toLowerCase().includes(q) ||
          (blog.category || '').toLowerCase().includes(q) ||
          (blog.tags || []).some((t) => t.toLowerCase().includes(q))
        );
      })
      .slice(0, 6)
      .map((blog) => ({
        id: `blog-${blog.id}`,
        kind: 'blog',
        label: blog.title,
        subtitle: `${blog.author} · ${blog.category || 'Essay'} · ${getReadingTime(blog.content)} min read`,
        run: () => navigate(`/blog/${blog.id}`)
      }));

    return [...matchingBlogs, ...matchingActions];
  }, [query, blogs, navigate, onOpenBookmarks, theme, toggleTheme]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, results.length - 1));

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const handleSelect = (item) => {
    if (!item) return;
    handleClose();
    item.run();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[safeActiveIndex]) {
      e.preventDefault();
      handleSelect(results[safeActiveIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="cmd-overlay" onClick={handleClose} role="dialog" aria-modal="true" aria-label="Quick search and commands">
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="cmd-input-row">
          <Search size={18} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search stories, authors, topics, or commands..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
          />
          <button type="button" className="icon-btn cmd-close-btn" onClick={handleClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div className="cmd-results">
          {results.length === 0 ? (
            <div className="cmd-empty">No matching stories or actions for "{query}".</div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item ${idx === safeActiveIndex ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => handleSelect(item)}
              >
                <span className="cmd-item-icon">
                  {item.kind === 'blog' && <FileText size={16} />}
                  {item.icon === 'pen' && <PenSquare size={16} />}
                  {item.icon === 'bookmark' && <Bookmark size={16} />}
                  {item.icon === 'theme' && (theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />)}
                </span>
                <span className="cmd-item-text">
                  <span className="cmd-item-title">{item.label}</span>
                  <span className="cmd-item-sub">{item.subtitle}</span>
                </span>
                <ArrowRight size={15} className="cmd-item-arrow" />
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span><kbd>↑↓</kbd> Navigate</span>
          <span><kbd>Enter</kbd> Open</span>
          <span><kbd>Esc</kbd> Dismiss</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
