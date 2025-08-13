import React, { useState, useEffect } from "react";
import { api } from "../api/api";
import { notifyError, notifySuccess } from "../utils/notify";
import { extractError, extractZodDetails } from "../utils/httpErrors";

export default function BlogForm({ initial = null, onSaved }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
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
        coverImage: initial.coverImage || "",
        tags: Array.isArray(initial.tags) ? initial.tags.join(", ") : (initial.tags || ""),
      });
    }
  }, [initial]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const toPayload = () => {
    const payload = {
      title: form.title.trim(),
      content: form.content.trim(),
      coverImage: form.coverImage.trim(),
      tags: form.tags
        ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    };
    if (!payload.coverImage) delete payload.coverImage;
    return payload;
    // userId is NOT required here; backend should derive author from token if needed
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = toPayload();
      let res;
      if (initial?.id || initial?._id) {
        const id = initial.id || initial._id;
        res = await api.put(`/blogs/${id}`, payload);
        notifySuccess("Blog updated");
      } else {
        res = await api.post("/blogs", payload);
        notifySuccess("Blog created");
      }
      onSaved && onSaved(res.data);
      // Optionally clear form on create
      if (!initial) {
        setForm({ title: "", content: "", coverImage: "", tags: "" });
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
