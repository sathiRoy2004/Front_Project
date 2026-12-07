import React from 'react';
import BlogCard from './BlogCard';
import './BlogGrid.css';

const BlogGrid = ({
  blogs,
  onDeleteClick,
  bookmarks = [],
  onToggleBookmark,
  viewMode = 'grid'
}) => {
  return (
    <div className={viewMode === 'list' ? 'blog-list' : 'blog-grid'}>
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onDeleteClick={onDeleteClick}
          isBookmarked={bookmarks.includes(String(blog.id))}
          onToggleBookmark={onToggleBookmark}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
};

export default BlogGrid;
