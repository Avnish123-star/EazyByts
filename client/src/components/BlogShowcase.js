import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

function isNonEmpty(s) {
  return typeof s === "string" && s.trim().length > 0;
}

export default function BlogShowcase() {
  const [blogs, setBlogs] = useState([]);
  const [newBlog, setNewBlog] = useState({
    title: "",
    content: "",
    coverImage: "",
    author: "",
    tags: "",
  });
  const [editBlog, setEditBlog] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    setLoading(true);
    api
      .get("/api/blogs")
      .then((res) => setBlogs(res.data))
      .catch((err) =>
        setError(err.response?.data?.error || "Failed to load blogs")
      )
      .finally(() => setLoading(false));
  }, [token, navigate]);

  const handleChange = (e, forEdit = false) => {
    const { name, value } = e.target;
    if (forEdit) {
      setEditBlog({ ...editBlog, [name]: value });
    } else {
      setNewBlog({ ...newBlog, [name]: value });
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (!isNonEmpty(newBlog.title) || !isNonEmpty(newBlog.content)) {
      setError("Title and Content are required");
      return;
    }

    const formBlog = {
      ...newBlog,
      tags: newBlog.tags
        ? newBlog.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    };
    try {
      const res = await api.post("/api/blogs", formBlog);
      setBlogs([res.data, ...blogs]);
      setNewBlog({
        title: "",
        content: "",
        coverImage: "",
        author: "",
        tags: "",
      });
      setMsg("Blog added!");
      setShowAddForm(false);
    } catch (err) {
      setError(err.response?.data?.error || "Add failed");
    }
  };

  const startEdit = (blog) => {
    setEditBlog({
      ...blog,
      tags: blog.tags ? blog.tags.join(", ") : "",
    });
    setShowAddForm(false);
    setMsg("");
    setError("");
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (!isNonEmpty(editBlog.title) || !isNonEmpty(editBlog.content)) {
      setError("Title and Content are required");
      return;
    }

    try {
      const res = await api.put(`/api/blogs/${editBlog._id}`, {
        ...editBlog,
        tags: editBlog.tags
          ? editBlog.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : [],
      });
      setBlogs(
        blogs.map((b) => (b._id === res.data._id ? res.data : b))
      );
      setEditBlog(null);
      setMsg("Blog updated!");
    } catch (err) {
      setError(err.response?.data?.error || "Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) return;
    setMsg("");
    setError("");
    try {
      await api.delete(`/api/blogs/${id}`);
      setBlogs(blogs.filter((b) => b._id !== id));
      setMsg("Blog deleted!");
    } catch (err) {
      setError(err.response?.data?.error || "Delete failed");
    }
  };

  const handleCancelEdit = () => setEditBlog(null);

  return (
    <div>
      {/* Header buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "#f50000ff",
            color: "#fff",
            padding: "8px 14px",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>

        <button
          onClick={() => {
            setEditBlog(null);
            setShowAddForm((prev) => !prev);
          }}
          style={{
            background: showAddForm ? "#d7263d" : "#1976d2",
            color: "#fff",
            padding: "8px 14px",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          {showAddForm ? "Cancel" : "+ Add Blog"}
        </button>
      </div>

      <h2>Blogs</h2>

      {/* Add form */}
      {showAddForm && (
        <form
          className="blog-form" // custom class
          onSubmit={handleAdd}
          style={{
            marginBottom: 16,
            background: "#4f1f1fff",
            padding: 12,
            borderRadius: 6,
          }}
        >
          <input name="title" value={newBlog.title} onChange={handleChange} placeholder="Title" required />
          <textarea name="content" value={newBlog.content} onChange={handleChange} placeholder="Content" required />
          <input name="coverImage" value={newBlog.coverImage} onChange={handleChange} placeholder="Cover Image URL" />
          <input name="author" value={newBlog.author} onChange={handleChange} placeholder="Author" />
          <input name="tags" value={newBlog.tags} onChange={handleChange} placeholder="Tags (comma separated)" />
          <button type="submit">Add Blog</button>
        </form>
      )}

      {/* Edit form */}
      {editBlog && (
        <form
          className="blog-form" // custom class
          onSubmit={handleEdit}
          style={{
            marginBottom: 16,
            background: "#4f1f1fff",
            padding: 12,
            borderRadius: 6,
          }}
        >
          <input name="title" value={editBlog.title} onChange={(e) => handleChange(e, true)} placeholder="Title" required />
          <textarea name="content" value={editBlog.content} onChange={(e) => handleChange(e, true)} placeholder="Content" required />
          <input name="coverImage" value={editBlog.coverImage} onChange={(e) => handleChange(e, true)} placeholder="Cover Image URL" />
          <input name="author" value={editBlog.author} onChange={(e) => handleChange(e, true)} placeholder="Author" />
          <input name="tags" value={editBlog.tags} onChange={(e) => handleChange(e, true)} placeholder="Tags (comma separated)" />
          <button type="submit">Update Blog</button>
          <button type="button" onClick={handleCancelEdit}>Cancel</button>
        </form>
      )}

      {msg && <div className="success-msg">{msg}</div>}
      {error && <div className="error-msg">{error}</div>}
      {loading && <p>Loading blogs...</p>}
      {!loading && blogs.length === 0 && <p>No blogs yet</p>}

      {/* Blog list */}
      <ul>
        {blogs.map((b) => (
          <li
            key={b._id}
            style={{
              borderBottom: "1px solid #ccc",
              marginBottom: 12,
              paddingBottom: 8,
            }}
          >
            {b.coverImage && (
              <img
                src={b.coverImage}
                alt="cover"
                style={{
                  width: 70,
                  height: 70,
                  objectFit: "cover",
                  borderRadius: 6,
                }}
              />
            )}
            <div>
              <strong>{b.title}</strong>
              <div>{b.content}</div>
              <small>
                {b.tags?.length ? b.tags.join(", ") : null}
              </small>
            </div>
            <div style={{ marginTop: 8 }}>
              <button onClick={() => startEdit(b)}>Edit</button>
              <button
                onClick={() => handleDelete(b._id)}
                style={{
                  marginLeft: 8,
                  background: "#d7263d",
                  color: "#fff",
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
