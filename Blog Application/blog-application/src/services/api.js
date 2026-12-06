import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

// Get all blogs
export const getBlogs = () => API.get("/blogs");

// Add a new blog
export const addBlog = (blog) => API.post("/blogs", blog);

// Update a blog
export const updateBlog = (id, blog) =>
  API.put(`/blogs/${id}`, blog);

// Delete a blog
export const deleteBlog = (id) =>
  API.delete(`/blogs/${id}`);