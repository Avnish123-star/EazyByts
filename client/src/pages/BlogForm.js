import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { notifyError, notifySuccess } from "../utils/notify";
import { extractError, extractZodDetails } from "../utils/httpErrors";

export default function BlogForm({ initial = null, onSaved }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",      // keep if you want to capture it
    coverImage: "",
    tags: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Pre-fill when editing
  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || "",
        content: initial.content || "",
        author: initial.author || "",
        coverImage: initial.coverImage || "",
        tags: Array.isArray(initial.tags) ? initial.tags.join(", ") : (initial.tags || ""),
      });
    } else {
      setForm({
        title: "",
        content: "",
        author: "",
        coverImage: "",
        tags: "",
      });
    }
  }, [initial]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const toPayload = () => {
    const payload = {
      title: form.title.trim(),
      content: form.content.trim(),
    };
    if (form.author.trim()) payload.author = form.author.trim();
    if (form.coverImage.trim()) payload.coverImage = form.coverImage.trim();
    if (form.tags) {
      const tags = form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      if (tags.length) payload.tags = tags;
    }
    return payload;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = toPayload();
      const token = localStorage.getItem("token");
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      let res;
      if (initial?._id || initial?.id) {
        const id = initial._id || initial.id;
        res = await api.put(`/blogs/${id}`, payload, config);
        notifySuccess("Blog updated");
      } else {
        res = await api.post("/blogs", payload, config);
        notifySuccess("Blog created");
      }

      onSaved && onSaved(res.data);
      if (!initial) {
        setForm({ title: "", content: "", author: "", coverImage: "", tags: "" });
      }
    } catch (err) {
      const base = extractError(err, "Failed to save blog");
      const details = extractZodDetails(err);
      const msg = details ? `${base}: ${details}` : base;
      setError(msg);
      notifyError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="content"
        placeholder="Content"
        rows={6}
        value={form.content}
        onChange={handleChange}
        required
      />
      <input
        name="author"
        placeholder="Author (optional)"
        value={form.author}
        onChange={handleChange}
      />
      <input
        name="coverImage"
        placeholder="Cover image URL (optional)"
        value={form.coverImage}
        onChange={handleChange}
      />
      <input
        name="tags"
        placeholder="tags (comma separated)"
        value={form.tags}
        onChange={handleChange}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : initial ? "Update" : "Create"}
      </button>
      {error && <div className="error-msg">{error}</div>}
    </form>
  );
}
