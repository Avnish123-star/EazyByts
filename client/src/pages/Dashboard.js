// import React, { useEffect, useState } from 'react';
// import { api } from "../api/api";
// import Modal from '../components/Modal';
// import Loader from '../components/Loader';

// const Dashboard = () => {
//   const [projects, setProjects] = useState([]);
//   const [loading,setLoading] = useState(false);
//   const [modalOpen, setModalOpen]= useState(false);
//   const [newProject, setNewProject] = useState({title:"",description:"",github:"",live:"",image:""});

//   useEffect(()=>{
//     setLoading(true);
//     api.get('/projects').then(res=>{ setProjects(res.data); setLoading(false); });
//   },[]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const token = localStorage.getItem('token');
//     await api.post('/projects', newProject, { headers:{Authorization:`Bearer ${token}`} });
//     setModalOpen(false);
//     setLoading(false);
//     api.get('/projects').then(res=> setProjects(res.data));
//   }

//   return (
//     <div>
//       <h1>Dashboard (Manage Content)</h1>
//       <button onClick={()=>setModalOpen(true)}>Add Project</button>
//       {loading && <Loader />}
//       {projects.map(p=>(
//         <div key={p._id}>
//           <h3>{p.title}</h3>
//           <p>{p.description}</p>
//           {/* Edit/Delete logic can go here */}
//         </div>
//       ))}
//       <Modal show={modalOpen} onClose={()=>setModalOpen(false)}>
//         <form onSubmit={handleSubmit}>
//           <input type="text" placeholder="Title" required onChange={e=>setNewProject({...newProject,title:e.target.value})}/>
//           <textarea placeholder="Description" required onChange={e=>setNewProject({...newProject,description:e.target.value})}/>
//           <input type="text" placeholder="GitHub" onChange={e=>setNewProject({...newProject,github:e.target.value})}/>
//           <input type="text" placeholder="Live Link" onChange={e=>setNewProject({...newProject,live:e.target.value})}/>
//           <button type="submit">Save</button>
//         </form>
//       </Modal>
//     </div>
//   );
// };
// export default Dashboard;




import React, { useEffect, useState } from 'react';
import { api } from "../api/api";
import Modal from '../components/Modal';
import BlogForm from '../BlogForm';
import ProjectForm from './ProjectForm';
import Loader from '../components/Loader';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [blogModalOpen, setBlogModalOpen] = useState(false);

  // Fetch projects & blogs
  useEffect(() => {
    setLoading(true);
    api.get('/projects').then(res => { setProjects(res.data); setLoading(false); });
    api.get('/blogs').then(res => setBlogs(res.data));
  }, []);

  return (
    <div>
      <h1>Dashboard (Manage Content)</h1>
      <button onClick={() => setProjectModalOpen(true)}>Add Project</button>
      <button onClick={() => setBlogModalOpen(true)}>Add Blog</button>
      {loading && <Loader />}
      <h2>Projects</h2>
      {projects.map(p => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
      ))}
      <h2>Blogs</h2>
      {blogs.map(b => (
        <div key={b._id}>
          <h3>{b.title}</h3>
          <p>{b.content}</p>
        </div>
      ))}
      <Modal show={projectModalOpen} onClose={() => setProjectModalOpen(false)}>
        <ProjectForm onProjectSaved={() => setProjectModalOpen(false)} />
      </Modal>
      <Modal show={blogModalOpen} onClose={() => setBlogModalOpen(false)}>
        <BlogForm onBlogSaved={() => setBlogModalOpen(false)} />
      </Modal>
    </div>
  );
};
export default Dashboard;
