import React, { useState } from "react";
import { api } from "../api/api";

const Contact = () => {
  const [info, setInfo] = useState({name:"",email:"",message:""});
  const [sent,setSent]=useState(false);

  const handleChange = e => setInfo({...info, [e.target.name]: e.target.value});
  const handleSubmit = (e)=>{
    e.preventDefault();
    api.post('/contact', info).then(()=>setSent(true));
  }
  if(sent) return <div>Message sent!</div>
  return (
    <form onSubmit={handleSubmit}>
      <input name="name" onChange={handleChange} placeholder="Name" required />
      <input name="email" type="email" onChange={handleChange} placeholder="Email" required/>
      <textarea name="message" onChange={handleChange} placeholder="Message" required/>
      <button type="submit">Send</button>
    </form>
  );
};
export default Contact;
