
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/blogs";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    author: "",
    content: "",
    imageUrl: "",
    videoUrl: ""
  });

  async function fetchBlogs() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch blogs.");
      }

      const data = await response.json();
      setBlogs(data);
    } catch (err) {
      setError("Unable to fetch blogs. Please start JSON Server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length;

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words.");
      return;
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Unable to save blog.");
      }

      setForm({
        title: "",
        author: "",
        content: "",
        imageUrl: "",
        videoUrl: ""
      });

      setEditingId(null);
      await fetchBlogs();
      alert(editingId ? "Blog updated successfully!" : "Blog added successfully!");
    } catch (err) {
      alert(err.message);
    }
  }

  function editBlog(blog) {
    setEditingId(blog.id);

    setForm({
      title: blog.title || "",
      author: blog.author || "",
      content: blog.content || "",
      imageUrl: blog.imageUrl || "",
      videoUrl: blog.videoUrl || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteBlog(id) {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete blog.");
      }

      await fetchBlogs();
    } catch (err) {
      alert(err.message);
    }
  }

  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.author} ${blog.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-icon">✍️</div>
        <h1>Write Your Story</h1>
        <p>Express your thoughts and share your knowledge.</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editingId ? "Edit Your Blog" : "Create a New Blog"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Blog Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter your blog title"
              required
            />

            <label>Author Name *</label>
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label>Blog Content *</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your blog content here..."
              rows="7"
              required
            />

            <div className="word-count">
              {wordCount} / 1000 words
            </div>

            <label>Image URL (Optional)</label>
            <input
              name="imageUrl"
              type="url"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />

            <label>Video URL (Optional)</label>
            <input
              name="videoUrl"
              type="url"
              value={form.videoUrl}
              onChange={handleChange}
              placeholder="Enter a video URL"
            />

            <div className="form-buttons">
              <button type="submit" className="primary-btn">
                {editingId ? "Update Blog" : "Publish Blog"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditingId(null);
                    setForm({
                      title: "",
                      author: "",
                      content: "",
                      imageUrl: "",
                      videoUrl: ""
                    });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="blogs-section">
          <div className="blogs-heading">
            <div>
              <h2>Explore Stories</h2>
              <p>Discover what people are sharing.</p>
            </div>

            <span className="blog-count">{blogs.length} Blogs</span>
          </div>

          <input
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blogs by title, author or content..."
          />

          {loading && <p className="status">Loading blogs...</p>}

          {error && (
            <div className="error-message">
              {error}
              <button onClick={fetchBlogs}>Try Again</button>
            </div>
          )}

          {!loading && !error && filteredBlogs.length === 0 && (
            <div className="empty-state">
              <span>📚</span>
              <h3>No blogs found</h3>
              <p>Be the first to share a story!</p>
            </div>
          )}

          <div className="blog-grid">
            {filteredBlogs.map((blog) => (
              <article className="blog-card" key={blog.id}>
                {blog.imageUrl && (
                  <img
                    className="blog-image"
                    src={blog.imageUrl}
                    alt={blog.title}
                    onError={() => {
                     alert("Image could not load. Please check the image URL.");
                    }}
                  />
                )}

                <div className="blog-card-content">
                  <span className="author">
                    By {blog.author}
                  </span>

                  <h3>{blog.title}</h3>
                  <p className="blog-content">{blog.content}</p>

                  {blog.videoUrl && (
                    <a
                      href={blog.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="video-link"
                    >
                      ▶ Watch Video
                    </a>
                  )}

                  <div className="blog-actions">
                    <button
                      className="edit-btn"
                      onClick={() => editBlog(blog)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteBlog(blog.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Write Your Story | Share Your Knowledge</p>
      </footer>
    </div>
  );
}

export default App;
