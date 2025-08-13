import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { notifySuccess, notifyError } from "../utils/notify";
import { validateProject } from "../utils/validation";

export default function ProjectShowcase() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ title: "", description: "", link: "" });
  const [showAddForm, setShowAddForm] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError("");
    api
      .get("/api/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => {
        const message = err.response?.data?.error || "API error: " + err.message;
        setError(message);
        notifyError(message);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    const errs = validateProject(newProject);
    if (Object.keys(errs).length) {
      const first = Object.values(errs)[0];
      setError(first);
      notifyError(first);
      return;
    }

    try {
      const res = await api.post("/api/projects", newProject);
      setProjects([res.data, ...projects]);
      setNewProject({ title: "", description: "", link: "" });
      setMsg("Project added!");
      notifySuccess("Project added!");
      setShowAddForm(false);
    } catch (err) {
      const message = err.response?.data?.error || "Add failed";
      setError(message);
      notifyError(message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    setMsg("");
    setError("");
    try {
      await api.delete(`/api/projects/${id}`);
      setProjects(projects.filter((x) => x._id !== id));
      setMsg("Project deleted!");
      notifySuccess("Project deleted!");
    } catch (err) {
      const message = err.response?.data?.error || "Delete failed";
      setError(message);
      notifyError(message);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button
          onClick={() => setShowAddForm((prev) => !prev)}
          style={{
            background: showAddForm ? "#d7263d" : "#1976d2",
            color: "#fff",
            padding: "8px 14px",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          {showAddForm ? "Cancel" : "+ Add Project"}
        </button>
      </div>

      <h2>Projects</h2>

      {showAddForm && (
        <form
          className="project-form" // custom class
          onSubmit={handleAdd}
          style={{ marginBottom: 12, background: "#4f1f1fff", padding: 12, borderRadius: 6 }}
        >
          <input
            value={newProject.title}
            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            placeholder="Title"
            required
          />
          <input
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            placeholder="Description"
            required
          />
          <input
            value={newProject.link}
            onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
            placeholder="Project Link (URL)"
          />
          <button type="submit">Add Project</button>
        </form>
      )}

      {msg && <div className="success-msg">{msg}</div>}
      {error && <div className="error-msg">{error}</div>}
      {loading && <p>Loading projects...</p>}
      {!loading && projects.length === 0 && <p>No projects yet</p>}

      <ul>
        {projects.map((p) => (
          <li
            key={p._id}
            style={{ margin: "8px 0", borderBottom: "1px solid #e3e3e3", padding: 6 }}
          >
            <b>{p.title}</b> - {p.description}
            {p.link && (
              <div>
                🔗{" "}
                <a href={p.link} target="_blank" rel="noreferrer">
                  {p.link}
                </a>
              </div>
            )}
            <button
              onClick={() => handleDelete(p._id)}
              style={{
                marginTop: 6,
                background: "#d7263d",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                padding: "4px 10px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
