import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Clock, Bookmark, Heart, ArrowUpRight } from 'lucide-react';
import { getExcerpt, getReadingTime } from '../utils/wordCounter';
import './BlogCard.css';

const getInitials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'FD';

const BlogCard = ({
  blog,
  onDeleteClick,
  isBookmarked = false,
  onToggleBookmark,
  viewMode = 'grid'
}) => {
  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const readingTime = getReadingTime(blog.content);

  return (
    <article className={`blog-card ${viewMode === 'list' ? 'blog-card-list' : ''}`}>
      <Link to={`/blog/${blog.id}`} className="card-image-bezel" aria-label={`Read ${blog.title}`}>
        <div className="card-image-container">
          {blog.imageUrl ? (
            <img src={blog.imageUrl} alt={blog.title} className="card-image" loading="lazy" />
          ) : (
            <div className="card-image-placeholder">
              <span className="placeholder-text">{blog.category || 'Essay'}</span>
            </div>
          )}
        </div>
      </Link>

      <div className="card-content">
        <div className="card-top-row">
          <span className="card-category-pill">{blog.category || 'Strategy'}</span>
          <span className="card-read-time">
            <Clock size={13} /> {readingTime} min read
          </span>
        </div>

        <Link to={`/blog/${blog.id}`} className="card-title-link">
          <h3 className="card-title">{blog.title}</h3>
        </Link>

        <p className="card-excerpt">
          {blog.subtitle ? blog.subtitle : getExcerpt(blog.content, viewMode === 'list' ? 30 : 21)}
        </p>

        {Array.isArray(blog.tags) && blog.tags.length > 0 && (
          <div className="card-tags">
            {blog.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="card-tag-chip">#{tag}</span>
            ))}
          </div>
        )}

        <div className="card-footer">
          <div className="card-author-block">
            <span className="author-avatar" aria-hidden="true">
              {getInitials(blog.author)}
            </span>
            <div className="author-meta">
              <span className="author-name">{blog.author}</span>
              <span className="publish-date">{formattedDate}</span>
            </div>
          </div>

          <div className="card-controls">
            <span className="card-likes-pill" title="Endorsements">
              <Heart size={13} /> {blog.likes || 0}
            </span>
            {onToggleBookmark && (
              <button
                type="button"
                className={`icon-btn ${isBookmarked ? 'is-active' : ''}`}
                onClick={() => onToggleBookmark(blog.id)}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Save to reading list'}
                title={isBookmarked ? 'Saved' : 'Save story'}
              >
                <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            )}
            <Link
              to={`/edit/${blog.id}`}
              className="icon-btn edit-btn"
              aria-label={`Edit ${blog.title}`}
              title="Edit story"
            >
              <Edit size={15} />
            </Link>
            <button
              type="button"
              className="icon-btn delete-btn"
              onClick={() => onDeleteClick(blog)}
              aria-label={`Delete ${blog.title}`}
              title="Delete story"
            >
              <Trash2 size={15} />
            </button>
            <Link
              to={`/blog/${blog.id}`}
              className="icon-btn read-arrow-btn"
              aria-label={`Open ${blog.title}`}
              title="Read article"
            >
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
