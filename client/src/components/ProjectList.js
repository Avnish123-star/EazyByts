import React, { useState } from "react";

export default function ProjectList() {
  const [userId, setUserId] = useState(""); // User ka _id
  const [projects, setProjects] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchProjects = async () => {
    setMsg("Loading...");
    try {
      const res = await fetch(`http://localhost:5000/api/projects/list?userId=${userId}`);
      const data = await res.json();
      if (res.ok) setProjects(data);
      else setMsg(data.message || "Error loading!");
    } catch (err) {
      setMsg("Network error: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", background: "#fafafa", padding: 24, borderRadius: 10 }}>
      <h2>My Projects</h2>
      <input placeholder="UserId" value={userId} onChange={e => setUserId(e.target.value)} style={{ width: "100%", marginBottom: 10, padding: 8 }} />
      <button onClick={fetchProjects} style={{ width: "100%", marginBottom: 15, padding: 10 }}>Load Projects</button>
      {msg && <div style={{ color: "red" }}>{msg}</div>}
      <ul>
        {projects.map(p => (
          <li key={p._id} style={{ marginBottom: 10 }}>
            <b>{p.title}</b> &nbsp; <a href={p.demoLink} target="_blank" rel="noreferrer">Demo</a><br />
            {p.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
