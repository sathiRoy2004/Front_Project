import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Calendar,
  User,
  Clock,
  Bookmark,
  Heart,
  Share2,
  Download,
  Maximize2,
  Minimize2,
  MessageSquare,
  Send
} from 'lucide-react';
import {
  getBlogById,
  getBlogs,
  deleteBlog,
  toggleBlogLike,
  getLikedIds,
  getNotesByBlogId,
  addNoteToBlog,
  deleteNoteFromBlog
} from '../services/blogApi';
import { useToast } from '../hooks/useToast';
import { useReaderPrefs } from '../hooks/useReaderPrefs';
import { getReadingTime, getWordCount, getExcerpt } from '../utils/wordCounter';
import { extractHeadings } from '../utils/markdownLite';
import ArticleRenderer from '../components/ArticleRenderer';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import BlogModal from '../components/BlogModal';
import './ViewBlog.css';

const ViewBlog = ({ bookmarks = [], onToggleBookmark, onBlogsMutated }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { prefs, setFontFamily, setFontSize, toggleFocusMode } = useReaderPrefs();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  // Reader Notes state
  const [notes, setNotes] = useState([]);
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteBody, setNoteBody] = useState('');

  const loadBlogData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [data, allBlogs] = await Promise.all([getBlogById(id), getBlogs()]);
      setBlog(data);
      setLikes(data.likes || 0);
      setIsLiked(getLikedIds().includes(String(data.id)));
      setNotes(getNotesByBlogId(data.id));

      const related = allBlogs
        .filter((b) => b.id !== data.id)
        .sort((a, b) => {
          const aMatch = a.category === data.category ? 1 : 0;
          const bMatch = b.category === data.category ? 1 : 0;
          return bMatch - aMatch || new Date(b.date) - new Date(a.date);
        })
        .slice(0, 2);
      setRelatedBlogs(related);
    } catch {
      setError("Unable to load the story. It may have been removed or doesn't exist.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBlogData();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);
    return () => clearTimeout(timer);
  }, [loadBlogData]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headings = useMemo(() => extractHeadings(blog?.content || ''), [blog?.content]);

  const handleDelete = async () => {
    try {
      await deleteBlog(id);
      addToast('Story deleted from archive');
      onBlogsMutated?.();
      navigate('/');
    } catch {
      addToast('Failed to delete story', 'error');
      setIsModalOpen(false);
    }
  };

  const handleEndorse = () => {
    if (!blog) return;
    const res = toggleBlogLike(blog.id);
    setLikes(res.likes);
    setIsLiked(res.liked);
    onBlogsMutated?.();
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      addToast('Article link copied to clipboard');
    } catch {
      addToast('Copy link from your browser bar', 'info');
    }
  };

  const handleExportMarkdown = () => {
    if (!blog) return;
    const md = `# ${blog.title}\n\n*By ${blog.author} · ${blog.category || 'Essay'}*\n\n${blog.subtitle ? `> ${blog.subtitle}\n\n` : ''}${blog.content}\n`;
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${blog.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
    addToast('Downloaded as Markdown');
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!noteAuthor.trim() || !noteBody.trim()) return;
    const updated = addNoteToBlog(id, { author: noteAuthor, body: noteBody });
    setNotes(updated);
    setNoteBody('');
    addToast('Reader note added');
  };

  const handleDeleteNote = (noteId) => {
    const updated = deleteNoteFromBlog(id, noteId);
    setNotes(updated);
    addToast('Note removed', 'info');
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    return null;
  };

  if (isLoading) return <Loading text="Opening essay..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadBlogData} />;
  if (!blog) return <ErrorMessage message="Story not found." />;

  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const readingTime = getReadingTime(blog.content);
  const wordCount = getWordCount(blog.content);
  const embedUrl = getEmbedUrl(blog.videoUrl);
  const isBookmarked = bookmarks.includes(String(blog.id));

  return (
    <>
      <div className="reading-progress-track" aria-hidden="true">
        <div className="reading-progress-fill" style={{ width: `${readProgress}%` }} />
      </div>

      <article className={`view-blog-page ${prefs.focusMode ? 'is-focus-mode' : ''}`}>
        {/* Top Action & Reader Controls */}
        <div className="view-toolbar neu-surface">
          <button type="button" className="btn btn-neu" onClick={() => navigate('/')}>
            <ArrowLeft size={16} /> Journal
          </button>

          <div className="reader-prefs-group" aria-label="Typography preferences">
            <div className="segmented-pill" role="group" aria-label="Font family">
              <button
                type="button"
                className={`seg-btn ${prefs.fontFamily === 'serif' ? 'is-active' : ''}`}
                onClick={() => setFontFamily('serif')}
              >
                Serif
              </button>
              <button
                type="button"
                className={`seg-btn ${prefs.fontFamily === 'sans' ? 'is-active' : ''}`}
                onClick={() => setFontFamily('sans')}
              >
                Sans
              </button>
            </div>

            <div className="segmented-pill" role="group" aria-label="Font size">
              {['sm', 'md', 'lg'].map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`seg-btn ${prefs.fontSize === size ? 'is-active' : ''}`}
                  onClick={() => setFontSize(size)}
                >
                  {size.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`icon-btn ${prefs.focusMode ? 'is-active' : ''}`}
              onClick={toggleFocusMode}
              title={prefs.focusMode ? 'Exit focus mode' : 'Focus reading mode'}
              aria-label="Toggle focus mode"
            >
              {prefs.focusMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>

          <div className="action-group">
            {onToggleBookmark && (
              <button
                type="button"
                className={`icon-btn ${isBookmarked ? 'is-active' : ''}`}
                onClick={() => onToggleBookmark(blog.id)}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
                title="Save to Reading List"
              >
                <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            )}
            <button type="button" className="icon-btn" onClick={handleShare} title="Copy link" aria-label="Copy link">
              <Share2 size={16} />
            </button>
            <button type="button" className="icon-btn" onClick={handleExportMarkdown} title="Download Markdown" aria-label="Download Markdown">
              <Download size={16} />
            </button>
            <Link to={`/edit/${blog.id}`} className="btn btn-outline">
              <Edit size={15} /> Edit
            </Link>
            <button type="button" className="btn btn-danger" onClick={() => setIsModalOpen(true)}>
              <Trash2 size={15} /> Delete
            </button>
          </div>
        </div>

        {/* Article Header */}
        <header className="blog-header neu-surface">
          <div className="blog-header-badges">
            <span className="blog-category-tag">{blog.category || 'Strategy'}</span>
            <span className="blog-stat-chip"><Clock size={13} /> {readingTime} min read</span>
            <span className="blog-stat-chip">{wordCount} words</span>
          </div>

          <h1 className="blog-title">{blog.title}</h1>
          {blog.subtitle && <p className="blog-subtitle">{blog.subtitle}</p>}

          <div className="blog-meta">
            <div className="meta-item">
              <User size={15} />
              <span>{blog.author}</span>
            </div>
            <div className="meta-item">
              <Calendar size={15} />
              <span>{formattedDate}</span>
            </div>
          </div>

          {Array.isArray(blog.tags) && blog.tags.length > 0 && (
            <div className="blog-tags-row">
              {blog.tags.map((tag) => (
                <span key={tag} className="blog-tag-pill">#{tag}</span>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        {blog.imageUrl && (
          <div className="blog-cover-bezel neu-inset">
            <div className="blog-cover-image">
              <img src={blog.imageUrl} alt={blog.title} />
            </div>
          </div>
        )}

        {/* Body + Optional TOC Sidebar */}
        <div className={`article-layout ${headings.length > 0 && !prefs.focusMode ? 'has-toc' : ''}`}>
          {headings.length > 0 && !prefs.focusMode && (
            <aside className="toc-rail neu-surface" aria-label="Table of contents">
              <span className="toc-heading">On this page</span>
              <ul className="toc-list">
                {headings.map((h) => (
                  <li key={h.id} className={`toc-item level-${h.level}`}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className={`blog-content neu-surface font-${prefs.fontFamily} size-${prefs.fontSize}`}>
            <ArticleRenderer content={blog.content} />

            <div className="article-end-bar">
              <button
                type="button"
                className={`endorse-btn ${isLiked ? 'is-endorsed' : ''}`}
                onClick={handleEndorse}
              >
                <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                <span>{isLiked ? 'Endorsed' : 'Endorse Essay'}</span>
                <span className="endorse-count">{likes}</span>
              </button>

              <div className="article-end-actions">
                {onToggleBookmark && (
                  <button
                    type="button"
                    className={`btn btn-outline ${isBookmarked ? 'is-bookmarked' : ''}`}
                    onClick={() => onToggleBookmark(blog.id)}
                  >
                    <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
                    {isBookmarked ? 'Saved' : 'Save for Later'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Video */}
        {embedUrl && (
          <section className="blog-video-container neu-surface">
            <h3 className="video-title">Companion Video</h3>
            <div className="video-bezel neu-inset">
              <div className="video-responsive">
                <iframe
                  width="560"
                  height="315"
                  src={embedUrl}
                  title="Companion video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}

        {/* Reader Notes Section */}
        {!prefs.focusMode && (
          <section className="notes-section neu-surface" aria-label="Reader notes">
            <div className="notes-header">
              <div className="notes-title-group">
                <MessageSquare size={18} className="notes-icon" />
                <h3>Margin Notes ({notes.length})</h3>
              </div>
              <span className="notes-hint">Stored locally in your journal</span>
            </div>

            <form className="note-form" onSubmit={handleNoteSubmit}>
              <div className="note-form-row">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your name"
                  value={noteAuthor}
                  onChange={(e) => setNoteAuthor(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">
                  <Send size={15} /> Post Note
                </button>
              </div>
              <textarea
                className="form-control note-textarea"
                placeholder="Leave a thoughtful reflection or follow-up question..."
                rows={3}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                required
              />
            </form>

            {notes.length > 0 && (
              <ul className="notes-list">
                {notes.map((note) => (
                  <li key={note.id} className="note-card">
                    <div className="note-card-top">
                      <span className="note-author">{note.author}</span>
                      <div className="note-card-actions">
                        <span className="note-date">
                          {new Date(note.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                        <button
                          type="button"
                          className="note-delete"
                          onClick={() => handleDeleteNote(note.id)}
                          aria-label="Delete note"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="note-body">{note.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Related Stories */}
        {!prefs.focusMode && relatedBlogs.length > 0 && (
          <section className="related-section" aria-label="Further reading">
            <h3 className="related-heading">Continue Reading</h3>
            <div className="related-grid">
              {relatedBlogs.map((rel) => (
                <Link key={rel.id} to={`/blog/${rel.id}`} className="related-card neu-surface">
                  <span className="related-cat">{rel.category || 'Essay'}</span>
                  <h4 className="related-title">{rel.title}</h4>
                  <p className="related-excerpt">{rel.subtitle || getExcerpt(rel.content, 18)}</p>
                  <span className="related-meta">
                    {rel.author} · {getReadingTime(rel.content)} min read
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <BlogModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleDelete}
          title="Delete Story"
          message="Are you sure you want to delete this story? This action cannot be undone."
        />
      </article>
    </>
  );
};

export default ViewBlog;
