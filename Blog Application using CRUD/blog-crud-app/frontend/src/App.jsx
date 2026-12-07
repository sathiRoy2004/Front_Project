import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ReadingListDrawer from './components/ReadingListDrawer';
import Home from './pages/Home';
import CreateBlog from './pages/CreateBlog';
import EditBlog from './pages/EditBlog';
import ViewBlog from './pages/ViewBlog';
import { ToastProvider } from './components/ToastContext';
import { useToast } from './hooks/useToast';
import {
  getBlogs,
  getBookmarks,
  toggleBookmark as toggleBookmarkStorage,
  resetDemoArchive
} from './services/blogApi';

function AppShell() {
  const searchInputRef = useRef(null);
  const [blogs, setBlogs] = useState([]);
  const [bookmarks, setBookmarks] = useState(() => getBookmarks());
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { addToast } = useToast();

  const refreshGlobalBlogs = useCallback(async () => {
    try {
      const data = await getBlogs();
      const sorted = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
      setBlogs(sorted);
    } catch {
      // Handled per-page where needed
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      refreshGlobalBlogs();
    }, 0);
    return () => clearTimeout(timer);
  }, [refreshGlobalBlogs]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleBookmark = useCallback((id) => {
    const result = toggleBookmarkStorage(id);
    setBookmarks(result.bookmarks);
    addToast(
      result.bookmarked ? 'Saved to your Reading List' : 'Removed from Reading List',
      'info'
    );
  }, [addToast]);

  const handleExportArchive = useCallback(() => {
    const payload = JSON.stringify(blogs, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `folio-dispatch-archive-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    addToast('Archive exported as JSON');
  }, [blogs, addToast]);

  const handleResetArchive = useCallback(async () => {
    const restored = await resetDemoArchive();
    const sorted = [...restored].sort((a, b) => new Date(b.date) - new Date(a.date));
    setBlogs(sorted);
    window.dispatchEvent(new CustomEvent('folio-archive-reset'));
    addToast('Editorial seed archive restored');
  }, [addToast]);

  const bookmarkedBlogs = blogs.filter((b) => bookmarks.includes(String(b.id)));

  return (
    <div className="app-wrapper">
      <Navbar
        bookmarkCount={bookmarkedBlogs.length}
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenBookmarks={() => setIsDrawerOpen(true)}
      />

      <main className="container main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                searchInputRef={searchInputRef}
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
                onBlogsMutated={refreshGlobalBlogs}
              />
            }
          />
          <Route
            path="/create"
            element={<CreateBlog onBlogsMutated={refreshGlobalBlogs} />}
          />
          <Route
            path="/edit/:id"
            element={<EditBlog onBlogsMutated={refreshGlobalBlogs} />}
          />
          <Route
            path="/blog/:id"
            element={
              <ViewBlog
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
                onBlogsMutated={refreshGlobalBlogs}
              />
            }
          />
        </Routes>
      </main>

      <Footer
        totalBlogs={blogs.length}
        onExportArchive={handleExportArchive}
        onResetArchive={handleResetArchive}
      />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        blogs={blogs}
        onOpenBookmarks={() => setIsDrawerOpen(true)}
      />

      <ReadingListDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        bookmarkedBlogs={bookmarkedBlogs}
        onToggleBookmark={handleToggleBookmark}
      />
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <Router>
        <AppShell />
      </Router>
    </ToastProvider>
  );
}

export default App;
