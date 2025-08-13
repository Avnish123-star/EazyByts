import React, { useState } from "react";
import { api } from "../api/api";
import { notifyError, notifySuccess } from "../utils/notify";

export default function LoginForm({ onSuccess }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setError("");
    try {
      const res = await api.post("/auth/login", form);

      if (res.data?.token) localStorage.setItem("token", res.data.token);
      if (res.data?.user?.username) localStorage.setItem("name", res.data.user.username);
      if (res.data?.user?.imageUrl) localStorage.setItem("image", res.data.user.imageUrl);

      setMsg("Login successful!");
      notifySuccess("Login successful");
      onSuccess && onSuccess();
    } catch (err) {
      const msgText =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Login failed. Please check credentials.";
      setError(msgText);
      setMsg("");
      notifyError(msgText);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Login</h2>
      <form onSubmit={handleLogin}>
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
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      {msg && <div className="success-msg">{msg}</div>}
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
