import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  getBlogs,
  deleteBlog,
  BLOG_CATEGORIES
} from '../services/blogApi';
import BlogGrid from '../components/BlogGrid';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import BlogModal from '../components/BlogModal';
import { useToast } from '../hooks/useToast';
import { getWordCount, getReadingTime, getExcerpt } from '../utils/wordCounter';
import {
  LayoutGrid,
  List,
  Bookmark,
  Clock,
  Heart,
  ArrowRight,
  Mail,
  SlidersHorizontal
} from 'lucide-react';
import './Home.css';

const Home = ({
  searchInputRef,
  bookmarks = [],
  onToggleBookmark,
  onBlogsMutated
}) => {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [digestEmail, setDigestEmail] = useState('');

  // Delete Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);

  const { addToast } = useToast();

  const loadBlogs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getBlogs();
      const sorted = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
      setBlogs(sorted);
    } catch {
      setError('Unable to load stories from the local archive.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBlogs();
    }, 0);

    const handleReset = () => loadBlogs();
    window.addEventListener('folio-archive-reset', handleReset);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('folio-archive-reset', handleReset);
    };
  }, [loadBlogs]);

  // Live archive metrics
  const archiveStats = useMemo(() => {
    const totalWords = blogs.reduce((sum, b) => sum + getWordCount(b.content), 0);
    const authors = new Set(blogs.map((b) => (b.author || '').trim()).filter(Boolean));
    return {
      totalStories: blogs.length,
      totalWords,
      savedCount: blogs.filter((b) => bookmarks.includes(String(b.id))).length,
      authorCount: authors.size
    };
  }, [blogs, bookmarks]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { All: blogs.length, Saved: 0 };
    BLOG_CATEGORIES.forEach((cat) => {
      counts[cat] = 0;
    });
    blogs.forEach((b) => {
      if (bookmarks.includes(String(b.id))) counts.Saved += 1;
      const cat = b.category || 'Strategy';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [blogs, bookmarks]);

  // Lead featured story (shown in default browsing view)
  const showFeaturedSpotlight =
    !isLoading &&
    !error &&
    blogs.length > 1 &&
    selectedCategory === 'All' &&
    searchQuery.trim() === '' &&
    sortBy === 'newest';

  const featuredBlog = useMemo(() => {
    if (!showFeaturedSpotlight) return null;
    return blogs.find((b) => b.featured) || blogs[0];
  }, [blogs, showFeaturedSpotlight]);

  // Filtered and sorted articles
  const displayedBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let result = blogs.filter((blog) => {
      if (selectedCategory === 'Saved') {
        if (!bookmarks.includes(String(blog.id))) return false;
      } else if (selectedCategory !== 'All') {
        if ((blog.category || 'Strategy') !== selectedCategory) return false;
      }

      if (!q) return true;
      return (
        blog.title.toLowerCase().includes(q) ||
        (blog.subtitle || '').toLowerCase().includes(q) ||
        blog.author.toLowerCase().includes(q) ||
        (blog.category || '').toLowerCase().includes(q) ||
        blog.content.toLowerCase().includes(q) ||
        (blog.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });

    if (featuredBlog && showFeaturedSpotlight) {
      result = result.filter((b) => b.id !== featuredBlog.id);
    }

    const sorted = [...result];
    if (sortBy === 'oldest') {
      sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'endorsed') {
      sorted.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (sortBy === 'longest') {
      sorted.sort((a, b) => getWordCount(b.content) - getWordCount(a.content));
    } else {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return sorted;
  }, [blogs, searchQuery, selectedCategory, sortBy, bookmarks, featuredBlog, showFeaturedSpotlight]);

  const handleDeleteClick = (blog) => {
    setBlogToDelete(blog);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!blogToDelete) return;
    try {
      await deleteBlog(blogToDelete.id);
      addToast('Story deleted from archive');
      setBlogs((prev) => prev.filter((b) => b.id !== blogToDelete.id));
      setIsModalOpen(false);
      setBlogToDelete(null);
      onBlogsMutated?.();
    } catch {
      addToast('Failed to delete story', 'error');
    }
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('newest');
  };

  const handleDigestSubmit = (e) => {
    e.preventDefault();
    if (!digestEmail.trim()) return;
    addToast(`Subscribed ${digestEmail.trim()} to weekly dispatches`);
    setDigestEmail('');
  };

  return (
    <div className="home-page">
      {/* Masthead Hero */}
      <section className="masthead-section neu-surface">
        <div className="masthead-copy">
          <div className="masthead-eyebrow-row">
            <span className="status-dot" aria-hidden="true" />
            <span className="masthead-eyebrow">Independent Editorial Journal · Issue 04</span>
          </div>

          <h1 className="masthead-title">
            Thoughtful writing on systems, leadership, and durable craft.
          </h1>

          <p className="masthead-subtitle">
            Field notes, architectural essays, and operational perspectives written by practitioners—curated in a calm, distraction-free reading room.
          </p>

          <div className="masthead-search-row">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              ref={searchInputRef}
            />
          </div>
        </div>

        <aside className="masthead-ledger" aria-label="Live archive telemetry">
          <div className="ledger-header">
            <span className="ledger-title">Archive Ledger</span>
            <span className="ledger-badge">Live</span>
          </div>
          <div className="ledger-grid">
            <div className="ledger-cell">
              <span className="ledger-value">{archiveStats.totalStories}</span>
              <span className="ledger-label">Published Stories</span>
            </div>
            <div className="ledger-cell">
              <span className="ledger-value">{archiveStats.totalWords.toLocaleString()}</span>
              <span className="ledger-label">Words Indexed</span>
            </div>
            <div className="ledger-cell">
              <span className="ledger-value">{archiveStats.authorCount}</span>
              <span className="ledger-label">Contributors</span>
            </div>
            <div className="ledger-cell">
              <span className="ledger-value">{archiveStats.savedCount}</span>
              <span className="ledger-label">In Reading List</span>
            </div>
          </div>
        </aside>
      </section>

      {/* Featured Lead Story */}
      {featuredBlog && (
        <section className="featured-section" aria-label="Lead story">
          <article className="featured-card neu-surface">
            <Link to={`/blog/${featuredBlog.id}`} className="featured-media-bezel">
              <div className="featured-media-frame">
                {featuredBlog.imageUrl ? (
                  <img src={featuredBlog.imageUrl} alt={featuredBlog.title} className="featured-image" />
                ) : (
                  <div className="featured-image-fallback">Lead Essay</div>
                )}
              </div>
            </Link>

            <div className="featured-body">
              <div className="featured-meta-row">
                <span className="featured-tag">Lead Dispatch</span>
                <span className="featured-cat">{featuredBlog.category || 'Architecture'}</span>
                <span className="featured-read-time">
                  <Clock size={13} /> {getReadingTime(featuredBlog.content)} min read
                </span>
              </div>

              <Link to={`/blog/${featuredBlog.id}`}>
                <h2 className="featured-title">{featuredBlog.title}</h2>
              </Link>

              <p className="featured-excerpt">
                {featuredBlog.subtitle || getExcerpt(featuredBlog.content, 38)}
              </p>

              <div className="featured-footer">
                <div className="featured-byline">
                  <span className="featured-author">{featuredBlog.author}</span>
                  <span className="featured-date">
                    {new Date(featuredBlog.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                <div className="featured-actions">
                  <span className="featured-likes">
                    <Heart size={14} /> {featuredBlog.likes || 0}
                  </span>
                  <button
                    type="button"
                    className={`icon-btn ${bookmarks.includes(String(featuredBlog.id)) ? 'is-active' : ''}`}
                    onClick={() => onToggleBookmark(featuredBlog.id)}
                    aria-label="Save lead story"
                  >
                    <Bookmark
                      size={16}
                      fill={bookmarks.includes(String(featuredBlog.id)) ? 'currentColor' : 'none'}
                    />
                  </button>
                  <Link to={`/blog/${featuredBlog.id}`} className="btn btn-primary">
                    Read Essay <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Filter & View Controls */}
      <section className="controls-bar" aria-label="Filter and sort articles">
        <div className="topic-pills" role="tablist" aria-label="Topics">
          {['All', ...BLOG_CATEGORIES, 'Saved'].map((topic) => (
            <button
              key={topic}
              type="button"
              role="tab"
              aria-selected={selectedCategory === topic}
              className={`topic-pill ${selectedCategory === topic ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(topic)}
            >
              <span>{topic}</span>
              <span className="topic-count">{categoryCounts[topic] || 0}</span>
            </button>
          ))}
        </div>

        <div className="toolbar-right">
          <label className="sort-control" aria-label="Sort stories">
            <SlidersHorizontal size={14} className="sort-icon" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="newest">Latest First</option>
              <option value="oldest">Oldest First</option>
              <option value="endorsed">Most Endorsed</option>
              <option value="longest">Longest Read</option>
            </select>
          </label>

          <div className="view-switch" role="group" aria-label="Layout view">
            <button
              type="button"
              className={`view-switch-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              title="Grid view"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              className={`view-switch-btn ${viewMode === 'list' ? 'is-active' : ''}`}
              onClick={() => setViewMode('list')}
              aria-label="List view"
              title="Editorial list view"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="content-section">
        <div className="section-header-row">
          <h2 className="section-heading">
            {selectedCategory === 'All'
              ? searchQuery.trim()
                ? 'Search Results'
                : 'Recent Essays'
              : selectedCategory === 'Saved'
                ? 'Saved Reading List'
                : `${selectedCategory} Essays`}
          </h2>
          <span className="section-result-count">
            Showing {displayedBlogs.length} {displayedBlogs.length === 1 ? 'article' : 'articles'}
          </span>
        </div>

        {isLoading ? (
          <Loading text="Fetching editorial archive..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadBlogs} />
        ) : blogs.length === 0 ? (
          <EmptyState />
        ) : displayedBlogs.length === 0 && !featuredBlog ? (
          <EmptyState isSearch={true} onClearFilters={clearAllFilters} />
        ) : displayedBlogs.length === 0 && featuredBlog ? (
          <div className="single-featured-note">
            Only the Lead Dispatch above is currently in your archive. <Link to="/create">Write another story</Link>.
          </div>
        ) : (
          <BlogGrid
            blogs={displayedBlogs}
            onDeleteClick={handleDeleteClick}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
            viewMode={viewMode}
          />
        )}
      </section>

      {/* Subtle Editorial Digest */}
      <section className="digest-section neu-surface">
        <div className="digest-copy">
          <div className="digest-icon-well">
            <Mail size={22} />
          </div>
          <div>
            <h2 className="digest-title">Sunday Edition Dispatch</h2>
            <p className="digest-text">
              One thoughtful digest each Sunday morning. Carefully edited notes, zero tracking pixels.
            </p>
          </div>
        </div>
        <form className="digest-form" onSubmit={handleDigestSubmit}>
          <input
            type="email"
            placeholder="you@domain.com"
            className="form-control"
            value={digestEmail}
            onChange={(e) => setDigestEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">
            Subscribe <ArrowRight size={16} />
          </button>
        </form>
      </section>

      <BlogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmDelete}
        title="Remove Story"
        message={`Are you sure you want to remove "${blogToDelete?.title || 'this story'}"? This action cannot be undone.`}
      />
    </div>
  );
};

export default Home;
