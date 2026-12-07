import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import { getBlogById, updateBlog } from '../services/blogApi';
import { useToast } from '../hooks/useToast';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './CreateBlog.css';

const EditBlog = ({ onBlogsMutated }) => {
  const { id } = useParams();
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { addToast } = useToast();

  const loadBlog = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getBlogById(id);
      setInitialData(data);
    } catch {
      setError('Unable to load the story for editing.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBlog();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadBlog]);

  const handleSubmit = async (blogData) => {
    setIsSubmitting(true);
    try {
      await updateBlog(id, blogData);
      addToast('Story updated successfully');
      onBlogsMutated?.();
      navigate(`/blog/${id}`);
    } catch {
      addToast('Failed to update story', 'error');
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <Loading text="Opening editor..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadBlog} />;
  }

  return (
    <div className="create-page">
      <div className="page-header">
        <span className="page-eyebrow">Revision Desk</span>
        <h1 className="page-title">Edit Story</h1>
        <p className="page-subtitle">Refine headlines, formatting, tags, or media below.</p>
      </div>
      <div className="form-container">
        <BlogForm
          key={initialData?.id}
          initialData={initialData}
          onSubmit={handleSubmit}
          isLoading={isSubmitting}
          isEdit={true}
        />
      </div>
    </div>
  );
};

export default EditBlog;
