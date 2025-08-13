import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ProjectShowcase from "./ProjectShowcase";
import ContactForm from "./ContactForm";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Dashboard({ theme, setTheme }) {
  const [activeTab, setActiveTab] = useState("home");
  const [userName, setUserName] = useState("");
  const [userImage, setUserImage] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const name = localStorage.getItem("name");
    const image = localStorage.getItem("image");
    if (name) setUserName(name);
    if (image) setUserImage(image);
  }, []);

 
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setUserImage(reader.result);
      localStorage.setItem("image", reader.result);
    };
    reader.readAsDataURL(file);
  };

  
  const handleProfileImageClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleTabClick = (tabKey) => {
    if (tabKey === "blog") {
      navigate("/blogs");
    } else {
      setActiveTab(tabKey);
    }
  };

  const tabs = [
    { label: "Home", key: "home" },
    { label: "Projects", key: "projects" },
    { label: "Blog", key: "blog" },
    { label: "Contact", key: "contact" },
  ];

  const renderBackToHome = () => {
    if (activeTab === "projects" || activeTab === "contact") {
      return (
        <button
          onClick={() => setActiveTab("home")}
          style={{
            background: "#1976d2",
            color: "#fff",
            padding: "8px 16px",
            border: "none",
            borderRadius: 6,
            marginBottom: 16,
            cursor: "pointer"
          }}
        >
          ← Back to Home
        </button>
      );
    }
    return null;
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 32 }}>

      {/* Name + Profile Image */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        marginBottom: 24
      }}>
        <div
          onClick={handleProfileImageClick}
          style={{
            cursor: "pointer",
            position: "relative",
            width: 48,
            height: 48
          }}
          title="Click to change profile image"
        >
          {userImage ? (
            <img
              src={userImage}
              alt="Profile"
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #1976d2"
              }}
            />
          ) : (
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: "#ccc",
                border: "2px solid #1976d2"
              }}
            />
          )}
          {/* Small pencil icon */}
          <div style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 16,
            height: 16,
            backgroundColor: "#1976d2",
            borderRadius: "50%",
            border: "2px solid white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 12,
            fontWeight: "bold",
            userSelect: "none"
          }}>
            ✎
          </div>
        </div>

        <h1 style={{ margin: 0 }}>
          {userName ? `Welcome, ${userName}!` : "Welcome to your Dashboard!"}
        </h1>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageChange}
        style={{ display: "none" }}
      />

      <ThemeSwitcher theme={theme} setTheme={setTheme} />

      {/* Tabs */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "16px",
        margin: "32px 0 24px 0"
      }}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => handleTabClick(tab.key)}
            style={{
              padding: "10px 24px",
              borderRadius: 6,
              border: "none",
              fontWeight: "bold",
              background: activeTab === tab.key ? "#1976d2" : "#e3e3e3ff",
              color: activeTab === tab.key ? "#fff" : "#1976d2",
              cursor: "pointer",
              boxShadow: activeTab === tab.key ? "0 2px 8px #1976d220" : "none",
              fontSize: "1.05rem",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {renderBackToHome()}

      <div style={{ marginTop: 16 }}>
        {activeTab === "home" && (
          <div style={{ textAlign: "center", padding: 20 }}>
            <h2>Dashboard Home</h2>
            <p>Select a section above to view its details.</p>
          </div>
        )}
        {activeTab === "projects" && <ProjectShowcase />}
        {activeTab === "contact" && <ContactForm />}
      </div>
    </div>
  );
}
