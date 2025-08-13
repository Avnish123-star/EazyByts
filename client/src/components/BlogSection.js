// src/components/BlogSection.js
import React from "react";

const blogs = [
  { title: "How I Built My Portfolio", body: "Step by step process..." },
  { title: "Why React for Web Apps?", body: "Reasons to pick React..." },
];

export default function BlogSection() {
  return (
    <section>
      <h2>Blog</h2>
      <ul style={{paddingLeft: 16}}>
        {blogs.map((blog, idx) => (
          <li key={idx} style={{marginBottom: 14}}>
            <strong>{blog.title}</strong>
            <div>{blog.body}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
