import React, { useState } from 'react';
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/users/login', { username, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError("Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" required/>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required/>
      <button type="submit">Login</button>
      {error && <p>{error}</p>}
    </form>
  );
};
export default Login;
