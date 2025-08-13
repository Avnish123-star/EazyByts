import React, { useState } from "react";
import { api } from "../api/api";

const initialState = {
  title: "",
  description: "",
  github: "",
  live: "",
  techStack: "",
  image: "",
};

const ProjectForm = ({ onProjectSaved }) => {
  const [project, setProject] = useState(initialState);

  const handleChange = e => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await api.post("/projects", { 
        ...project, 
        techStack: project.techStack.split(",") // comma separated tags
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProject(initialState);
      if (onProjectSaved) onProjectSaved();
    } catch (err) {}
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Project</h2>
      <input name="title" placeholder="Title" required value={project.title} onChange={handleChange} />
      <textarea name="description" placeholder="Description" required value={project.description} onChange={handleChange} />
      <input name="github" placeholder="GitHub Link" value={project.github} onChange={handleChange} />
      <input name="live" placeholder="Live Link" value={project.live} onChange={handleChange} />
      <input name="techStack" placeholder="Tech Stack (comma separated)" value={project.techStack} onChange={handleChange} />
      <input name="image" placeholder="Image URL" value={project.image} onChange={handleChange} />
      <button type="submit">Save Project</button>
    </form>
  );
};
export default ProjectForm;
