import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import { createBlog } from '../services/blogApi';
import { useToast } from '../hooks/useToast';
import './CreateBlog.css';

const CreateBlog = ({ onBlogsMutated }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (blogData) => {
    setIsSubmitting(true);
    try {
      const created = await createBlog(blogData);
      addToast('Story published to journal');
      onBlogsMutated?.();
      navigate(`/blog/${created.id}`);
    } catch {
      addToast('Failed to publish story', 'error');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-page">
      <div className="page-header">
        <span className="page-eyebrow">Editorial Studio</span>
        <h1 className="page-title">Compose a New Story</h1>
        <p className="page-subtitle">
          Draft in Markdown, preview live typography, and publish directly to your archive.
        </p>
      </div>
      <div className="form-container">
        <BlogForm onSubmit={handleSubmit} isLoading={isSubmitting} />
      </div>
    </div>
  );
};

export default CreateBlog;
