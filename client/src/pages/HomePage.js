import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import ThemeSwitcher from '../components/ThemeSwitcher';

const HomePage = () => {
  const [projects, setProjects] = useState([]);
  const [theme, setTheme] = useState("light");

  useEffect(()=>{
    api.get("/projects").then(res=>setProjects(res.data));
  }, []);

  useEffect(()=>{
    document.body.className = theme;
  },[theme]);

  return (
    <div>
      <ThemeSwitcher theme={theme} setTheme={setTheme} />
      <h1>My Portfolio</h1>
      <section>
        <h2>Projects</h2>
        {projects.map(p=>(
          <div key={p._id} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={p.live} target="_blank" rel="noreferrer">Live</a>
          </div>
        ))}
      </section>
    </div>
  )
};
export default HomePage;
