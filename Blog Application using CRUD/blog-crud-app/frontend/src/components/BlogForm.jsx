import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Save,
  X,
  Eye,
  PenLine,
  Columns2,
  Heading2,
  Bold,
  Italic,
  Quote,
  List,
  Code,
  Plus,
  Clock,
  RotateCcw,
  Star
} from 'lucide-react';
import { getWordCount, getReadingTime } from '../utils/wordCounter';
import { useToast } from '../hooks/useToast';
import {
  BLOG_CATEGORIES,
  COVER_PRESETS,
  getSavedDraft,
  saveDraft,
  clearDraft
} from '../services/blogApi';
import ArticleRenderer from './ArticleRenderer';
import './BlogForm.css';

const MAX_WORDS = 1000;

const buildInitialForm = (initialData, isEdit) => {
  if (initialData) {
    return {
      title: initialData.title || '',
      subtitle: initialData.subtitle || '',
      author: initialData.author || '',
      category: initialData.category || 'Architecture',
      tags: Array.isArray(initialData.tags) ? initialData.tags : [],
      featured: Boolean(initialData.featured),
      imageUrl: initialData.imageUrl || '',
      videoUrl: initialData.videoUrl || '',
      content: initialData.content || ''
    };
  }

  if (!isEdit) {
    const draft = getSavedDraft();
    if (draft && (draft.title || draft.content || draft.author)) {
      return {
        title: draft.title || '',
        subtitle: draft.subtitle || '',
        author: draft.author || '',
        category: draft.category || 'Architecture',
        tags: Array.isArray(draft.tags) ? draft.tags : [],
        featured: Boolean(draft.featured),
        imageUrl: draft.imageUrl || '',
        videoUrl: draft.videoUrl || '',
        content: draft.content || ''
      };
    }
  }

  return {
    title: '',
    subtitle: '',
    author: '',
    category: 'Architecture',
    tags: [],
    featured: false,
    imageUrl: '',
    videoUrl: '',
    content: ''
  };
};

const BlogForm = ({ initialData, onSubmit, isLoading, isEdit = false }) => {
  const [formData, setFormData] = useState(() => buildInitialForm(initialData, isEdit));
  const [errors, setErrors] = useState({});
  const [tagInput, setTagInput] = useState('');
  const [editorView, setEditorView] = useState('write'); // 'write' | 'preview' | 'split'
  const [draftSavedAt, setDraftSavedAt] = useState(() => {
    if (isEdit) return null;
    return getSavedDraft()?.savedAt || null;
  });

  const textareaRef = useRef(null);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const wordCount = getWordCount(formData.content);
  const readingMinutes = getReadingTime(formData.content);

  // Auto-save draft when creating a new story
  useEffect(() => {
    if (isEdit) return;
    const hasContent = Boolean(
      formData.title.trim() ||
      formData.content.trim() ||
      formData.author.trim() ||
      formData.subtitle.trim()
    );
    if (!hasContent) return;

    const timer = setTimeout(() => {
      saveDraft(formData);
      setDraftSavedAt(new Date().toISOString());
    }, 650);

    return () => clearTimeout(timer);
  }, [formData, isEdit]);

  const validate = (data) => {
    const newErrors = {};
    if (!data.title.trim()) newErrors.title = 'Title is required.';
    if (!data.author.trim()) newErrors.author = 'Author name is required.';

    const count = getWordCount(data.content);
    if (!data.content.trim()) {
      newErrors.content = 'Story content is required.';
    } else if (count > MAX_WORDS) {
      newErrors.content = `Story content cannot exceed ${MAX_WORDS} words.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'content') {
      const count = getWordCount(value);
      if (count > MAX_WORDS) {
        setErrors((prev) => ({
          ...prev,
          content: `Story content cannot exceed ${MAX_WORDS} words.`
        }));
      } else {
        setErrors((prev) => {
          const next = { ...prev };
          delete next.content;
          return next;
        });
      }
    } else if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const insertFormatting = (prefix, suffix = '', placeholder = 'text') => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const current = formData.content;
    const selected = current.slice(start, end) || placeholder;
    const nextValue = current.slice(0, start) + prefix + selected + suffix + current.slice(end);

    setFormData((prev) => ({ ...prev, content: nextValue }));

    requestAnimationFrame(() => {
      el.focus();
      const cursorStart = start + prefix.length;
      const cursorEnd = cursorStart + selected.length;
      el.setSelectionRange(cursorStart, cursorEnd);
    });
  };

  const handleAddTag = () => {
    const cleaned = tagInput.trim().replace(/^#/, '');
    if (!cleaned) return;
    if (formData.tags.length >= 5) {
      addToast('Up to 5 tags per story', 'info');
      return;
    }
    if (!formData.tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, cleaned] }));
    }
    setTagInput('');
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagToRemove)
    }));
  };

  const handleDiscardDraft = () => {
    clearDraft();
    setDraftSavedAt(null);
    setFormData({
      title: '',
      subtitle: '',
      author: '',
      category: 'Architecture',
      tags: [],
      featured: false,
      imageUrl: '',
      videoUrl: '',
      content: ''
    });
    setErrors({});
    addToast('Draft cleared', 'info');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate(formData)) {
      try {
        await onSubmit(formData);
        if (!isEdit) clearDraft();
      } catch {
        // Parent component handles error notification
      }
    } else {
      addToast('Please review the highlighted fields.', 'error');
    }
  };

  const getWordCountStyle = () => {
    if (wordCount < 800) return 'count-normal';
    if (wordCount < 950) return 'count-warning';
    if (wordCount <= MAX_WORDS) return 'count-strong-warning';
    return 'count-error';
  };

  return (
    <form className={`blog-form neu-surface ${editorView === 'split' ? 'is-wide' : ''}`} onSubmit={handleSubmit}>
      {/* Studio Header Controls */}
      <div className="studio-topbar">
        <div className="studio-mode-switch" role="tablist" aria-label="Editor view mode">
          <button
            type="button"
            role="tab"
            aria-selected={editorView === 'write'}
            className={`studio-mode-btn ${editorView === 'write' ? 'is-active' : ''}`}
            onClick={() => setEditorView('write')}
          >
            <PenLine size={15} /> Write
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={editorView === 'split'}
            className={`studio-mode-btn split-tab ${editorView === 'split' ? 'is-active' : ''}`}
            onClick={() => setEditorView('split')}
          >
            <Columns2 size={15} /> Split
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={editorView === 'preview'}
            className={`studio-mode-btn ${editorView === 'preview' ? 'is-active' : ''}`}
            onClick={() => setEditorView('preview')}
          >
            <Eye size={15} /> Preview
          </button>
        </div>

        <div className="studio-status-group">
          {!isEdit && draftSavedAt && (
            <>
              <span className="draft-indicator">
                Draft saved {new Date(draftSavedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <button
                type="button"
                className="draft-clear-btn"
                onClick={handleDiscardDraft}
                title="Discard saved draft"
              >
                <RotateCcw size={13} /> Clear
              </button>
            </>
          )}
          <span className="reading-estimate">
            <Clock size={13} /> ~{readingMinutes} min read
          </span>
        </div>
      </div>

      {/* Main Editor Grid */}
      <div className={`studio-grid mode-${editorView}`}>
        {editorView !== 'preview' && (
          <div className="studio-write-pane">
            <div className="form-row-two">
              <div className="form-group">
                <label htmlFor="title" className="form-label">Story Headline *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className="form-control"
                  placeholder="e.g. Designing Resilient Distributed Ledgers"
                  value={formData.title}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                {errors.title && <span className="form-error">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="author" className="form-label">Author Byline *</label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  className="form-control"
                  placeholder="e.g. Jane Doe"
                  value={formData.author}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                {errors.author && <span className="form-error">{errors.author}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subtitle" className="form-label">Editorial Standfirst / Subtitle (Optional)</label>
              <input
                type="text"
                id="subtitle"
                name="subtitle"
                className="form-control"
                placeholder="A concise one-sentence summary that frames the essay..."
                value={formData.subtitle}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            {/* Category & Lead Dispatch Toggle */}
            <div className="form-group">
              <span className="form-label">Topic Category</span>
              <div className="category-selector">
                {BLOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-chip ${formData.category === cat ? 'is-active' : ''}`}
                    onClick={() => setFormData((prev) => ({ ...prev, category: cat }))}
                    disabled={isLoading}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags & Featured */}
            <div className="form-row-two">
              <div className="form-group">
                <label htmlFor="tagInput" className="form-label">Tags (up to 5)</label>
                <div className="tag-input-row">
                  <input
                    type="text"
                    id="tagInput"
                    className="form-control"
                    placeholder="Type tag & press Enter..."
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    disabled={isLoading}
                  />
                  <button type="button" className="btn btn-outline tag-add-btn" onClick={handleAddTag}>
                    <Plus size={16} />
                  </button>
                </div>
                {formData.tags.length > 0 && (
                  <div className="selected-tags">
                    {formData.tags.map((tag) => (
                      <span key={tag} className="selected-tag-chip">
                        #{tag}
                        <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group">
                <span className="form-label">Placement</span>
                <button
                  type="button"
                  className={`featured-toggle-btn ${formData.featured ? 'is-active' : ''}`}
                  onClick={() => setFormData((prev) => ({ ...prev, featured: !prev.featured }))}
                >
                  <Star size={16} fill={formData.featured ? 'currentColor' : 'none'} />
                  <span>{formData.featured ? 'Pinned as Lead Dispatch' : 'Mark as Lead Dispatch'}</span>
                </button>
              </div>
            </div>

            {/* Media URLs + Presets */}
            <div className="form-row-two">
              <div className="form-group">
                <label htmlFor="imageUrl" className="form-label">Cover Image URL (Optional)</label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  className="form-control"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.imageUrl}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                <div className="preset-row">
                  {COVER_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="preset-chip"
                      onClick={() => setFormData((prev) => ({ ...prev, imageUrl: preset.url }))}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="videoUrl" className="form-label">YouTube Video URL (Optional)</label>
                <input
                  type="url"
                  id="videoUrl"
                  name="videoUrl"
                  className="form-control"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={formData.videoUrl}
                  onChange={handleChange}
                  disabled={isLoading}
                />
              </div>
            </div>

            {formData.imageUrl && (
              <div className="cover-preview-bezel neu-inset">
                <img src={formData.imageUrl} alt="Cover preview" className="cover-preview-img" />
              </div>
            )}

            {/* Body Content + Formatting Toolbar */}
            <div className="form-group content-group">
              <div className="content-label-row">
                <label htmlFor="content" className="form-label">Essay Body * (Markdown supported)</label>
                <div className="format-toolbar" role="toolbar" aria-label="Text formatting">
                  <button
                    type="button"
                    className="fmt-btn"
                    title="Section Heading"
                    onClick={() => insertFormatting('\n## ', '\n', 'Section Heading')}
                  >
                    <Heading2 size={15} />
                  </button>
                  <button
                    type="button"
                    className="fmt-btn"
                    title="Bold"
                    onClick={() => insertFormatting('**', '**', 'bold text')}
                  >
                    <Bold size={15} />
                  </button>
                  <button
                    type="button"
                    className="fmt-btn"
                    title="Italic"
                    onClick={() => insertFormatting('*', '*', 'emphasized text')}
                  >
                    <Italic size={15} />
                  </button>
                  <button
                    type="button"
                    className="fmt-btn"
                    title="Blockquote"
                    onClick={() => insertFormatting('\n> ', '\n', 'Pull quote')}
                  >
                    <Quote size={15} />
                  </button>
                  <button
                    type="button"
                    className="fmt-btn"
                    title="Bullet List"
                    onClick={() => insertFormatting('\n- ', '\n', 'List item')}
                  >
                    <List size={15} />
                  </button>
                  <button
                    type="button"
                    className="fmt-btn"
                    title="Inline Code"
                    onClick={() => insertFormatting('`', '`', 'code')}
                  >
                    <Code size={15} />
                  </button>
                </div>
              </div>

              <textarea
                ref={textareaRef}
                id="content"
                name="content"
                className="form-control content-textarea"
                placeholder="Write your essay here... Use ## for headings, > for quotes, and **text** for emphasis."
                value={formData.content}
                onChange={handleChange}
                disabled={isLoading}
                rows={13}
              />

              <div className="content-footer">
                {errors.content && <span className="form-error">{errors.content}</span>}
                <span className={`word-count ${getWordCountStyle()}`}>
                  {wordCount} / {MAX_WORDS} words
                </span>
              </div>
            </div>
          </div>
        )}

        {(editorView === 'preview' || editorView === 'split') && (
          <aside className="studio-preview-pane" aria-label="Live article preview">
            <div className="preview-header-tag">Live Editorial Preview</div>
            <div className="preview-category">{formData.category}</div>
            <h2 className="preview-title">{formData.title || 'Untitled Essay'}</h2>
            {formData.subtitle && <p className="preview-subtitle">{formData.subtitle}</p>}
            <p className="preview-byline">
              By {formData.author || 'Anonymous'} · {readingMinutes} min read
            </p>
            {formData.imageUrl && (
              <div className="preview-cover-frame neu-inset">
                <img src={formData.imageUrl} alt="Preview cover" />
              </div>
            )}
            <div className="preview-body">
              {formData.content.trim() ? (
                <ArticleRenderer content={formData.content} />
              ) : (
                <p className="preview-empty">Begin writing to inspect formatted typography in real time.</p>
              )}
            </div>
          </aside>
        )}
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => navigate(isEdit ? `/blog/${initialData.id}` : '/')}
          disabled={isLoading}
        >
          <X size={16} /> Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading || wordCount > MAX_WORDS}
        >
          <Save size={16} /> {isLoading ? 'Publishing...' : isEdit ? 'Save Changes' : 'Publish Story'}
        </button>
      </div>
    </form>
  );
};

export default BlogForm;
