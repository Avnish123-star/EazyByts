import React, { useState } from "react";
import { api } from "../api/api";
import { notifyError, notifySuccess } from "../utils/notify";

export default function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    // Client-side checks
    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      const m = "All fields are required";
      setError(m);
      notifyError(m);
      return;
    }
    if (form.password !== form.confirmPassword) {
      const m = "Passwords do not match";
      setError(m);
      notifyError(m);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        username: form.username,
        email: form.email,
        password: form.password,
      };
      const res = await api.post("/auth/register", payload, {
        headers: { "Content-Type": "application/json" },
      });

      // Save token/user if provided by backend
      if (res.data?.token) localStorage.setItem("token", res.data.token);
      if (res.data?.user?.username) {
        localStorage.setItem("name", res.data.user.username);
      } else {
        localStorage.setItem("name", form.username);
      }
      if (res.data?.user?.imageUrl) {
        localStorage.setItem("image", res.data.user.imageUrl);
      }

      const successMsg =
        res.data?.message || "Registration successful!";
      setMsg(successMsg);
      setError("");
      notifySuccess("Registration successful");

      onSuccess && onSuccess();
    } catch (err) {
      const m =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Registration failed. Please try again.";
      setError(m);
      setMsg("");
      notifyError(m);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      {msg && <div className="success-msg">{msg}</div>}
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
