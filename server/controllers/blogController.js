const Blog = require("../models/Blog");

// Get all blogs (newest first)
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    return res.json(blogs);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Failed to fetch blogs" });
  }
};

// Create a new blog
exports.createBlog = async (req, res) => {
  try {
    // If Zod validator is wired in routes, req.body is already validated
    const blog = await Blog.create(req.body);
    return res.status(201).json(blog);
  } catch (e) {
    console.error(e);
    // 400 for validation-like errors, else 500
    const status = e.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ error: "Failed to create blog" });
  }
};

// Update existing blog
exports.updateBlog = async (req, res) => {
  try {
    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true, // ensure Mongoose validators run on update
    });
    if (!updated) {
      return res.status(404).json({ error: "Blog not found" });
    }
    return res.json(updated);
  } catch (e) {
    console.error(e);
    const status = e.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ error: "Failed to update blog" });
  }
};

// Delete a blog
exports.deleteBlog = async (req, res) => {
  try {
    const deleted = await Blog.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Blog not found" });
    }
    // Consistent success response (instead of 204), optional but clearer for clients
    return res.json({ ok: true, id: deleted._id });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Failed to delete blog" });
  }
};
