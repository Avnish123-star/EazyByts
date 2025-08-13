import React, { useState } from "react";

export default function BlogList() {
  const [userId, setUserId] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchBlogs = async () => {
    setMsg("Loading...");
    try {
      const res = await fetch(`http://localhost:5000/api/blogs/list?userId=${userId}`);
      const data = await res.json();
      if (res.ok) setBlogs(data);
      else setMsg(data.message || "Error loading!");
    } catch (err) {
      setMsg("Network error: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", background: "#fafafa", padding: 24, borderRadius: 10 }}>
      <h2>My Blogs</h2>
      <input placeholder="UserId" value={userId} onChange={e => setUserId(e.target.value)} style={{ width: "100%", marginBottom: 10, padding: 8 }} />
      <button onClick={fetchBlogs} style={{ width: "100%", marginBottom: 15, padding: 10 }}>Load Blogs</button>
      {msg && <div style={{ color: "red" }}>{msg}</div>}
      <ul>
        {blogs.map(b => (
          <li key={b._id} style={{ marginBottom: 10 }}>
            <b>{b.title}</b> <br />
            {b.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
