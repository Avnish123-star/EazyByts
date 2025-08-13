import React, { useState } from "react";

export default function ProjectForm() {
  const [form, setForm] = useState({
    userId: "",     // User ka _id, login ke baad set karo ya manually daalo
    title: "",
    description: "",
    demoLink: ""
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("Submitting...");
    try {
      const res = await fetch("http://localhost:5000/api/projects/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) setMsg("Project added!");
      else setMsg(data.message || "Error!");
    } catch (err) {
      setMsg("Network error: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", background: "#fafafa", padding: 24, borderRadius: 10 }}>
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit}>
        {/* UserId field for quick test, future: hide & set automatically after login */}
        <input placeholder="UserId" name="userId" value={form.userId} onChange={handleChange} required style={{ width: "100%", marginBottom: 12, padding: 8 }} />
        <input placeholder="Title" name="title" value={form.title} onChange={handleChange} required style={{ width: "100%", marginBottom: 12, padding: 8 }} />
        <input placeholder="Demo Link" name="demoLink" value={form.demoLink} onChange={handleChange} style={{ width: "100%", marginBottom: 12, padding: 8 }} />
        <textarea placeholder="Description" name="description" value={form.description} onChange={handleChange} required style={{ width: "100%", marginBottom: 12, padding: 8 }} />
        <button type="submit" style={{ width: "100%", padding: 10 }}>Add Project</button>
      </form>
      {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
    </div>
  );
}
