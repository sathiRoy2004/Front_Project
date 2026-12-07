import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Clock, Trash2, X, ArrowUpRight } from 'lucide-react';
import { getReadingTime } from '../utils/wordCounter';
import './ReadingListDrawer.css';

const ReadingListDrawer = ({ isOpen, onClose, bookmarkedBlogs, onToggleBookmark }) => {
  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Reading list">
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-group">
            <span className="drawer-icon-badge">
              <Bookmark size={18} />
            </span>
            <div>
              <h2 className="drawer-title">Reading List</h2>
              <p className="drawer-subtitle">
                {bookmarkedBlogs.length} saved {bookmarkedBlogs.length === 1 ? 'story' : 'stories'}
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close reading list">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {bookmarkedBlogs.length === 0 ? (
            <div className="drawer-empty">
              <Bookmark size={32} className="drawer-empty-icon" />
              <h3>Your reading list is clear</h3>
              <p>Tap the bookmark icon on any article to save it here for offline reading.</p>
            </div>
          ) : (
            <ul className="drawer-list">
              {bookmarkedBlogs.map((blog) => (
                <li key={blog.id} className="drawer-item">
                  <div className="drawer-item-top">
                    <span className="drawer-category">{blog.category || 'Essay'}</span>
                    <span className="drawer-time">
                      <Clock size={12} /> {getReadingTime(blog.content)} min
                    </span>
                  </div>
                  <Link to={`/blog/${blog.id}`} onClick={onClose} className="drawer-item-link">
                    <h4 className="drawer-item-title">{blog.title}</h4>
                    <ArrowUpRight size={16} className="drawer-item-arrow" />
                  </Link>
                  <div className="drawer-item-footer">
                    <span className="drawer-author">By {blog.author}</span>
                    <button
                      type="button"
                      className="drawer-remove-btn"
                      onClick={() => onToggleBookmark(blog.id)}
                      aria-label={`Remove ${blog.title} from reading list`}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};

export default ReadingListDrawer;
