import React, { useState } from "react";
import { z } from "zod";
import { notifyError, notifySuccess } from "../utils/notify";
import { api } from "../api/api";

// Zod schema for validation
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const parsed = contactSchema.safeParse(form);
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path?.[0];
      if (key) fieldErrors[key] = issue.message;
    }
    setErrors(fieldErrors);
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    const ok = validate();
    if (!ok) {
      notifyError("Please fix the highlighted errors");
      return;
    }

    setLoading(true);
    try {
      // ✅ Sahi endpoint call — baseURL me /api nahi hai isliye yahan add kiya
      const res = await api.post("/api/contact", form);

      if (res.data.success) {
        setMsg(res.data.message || "Your message is received. We'll get in touch soon!");
        notifySuccess("Message sent!");
        setForm({ name: "", email: "", message: "" });
      } else {
        notifyError(res.data.error || "Failed to send");
      }
    } catch (err) {
      notifyError(err?.response?.data?.error || "Failed to send");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="slide-up">
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={{ width: "100%", marginBottom: 6, padding: 9 }}
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <div className="error-msg scale-in" style={{ marginBottom: 8 }}>
            {errors.name}
          </div>
        )}

        <input
          style={{ width: "100%", marginBottom: 6, padding: 9 }}
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <div className="error-msg scale-in" style={{ marginBottom: 8 }}>
            {errors.email}
          </div>
        )}

        <textarea
          style={{ width: "100%", marginBottom: 6, padding: 9 }}
          name="message"
          rows={3}
          placeholder="Your message..."
          value={form.message}
          onChange={handleChange}
          required
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <div className="error-msg scale-in" style={{ marginBottom: 8 }}>
            {errors.message}
          </div>
        )}

        <button type="submit" style={{ padding: "10px 18px" }} disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>

      {msg && <div style={{ marginTop: 14, color: "#2e7d32" }}>{msg}</div>}
    </section>
  );
}
