// client/src/App.js
import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import BlogShowcase from "./components/BlogShowcase";
import "./App.css";
import { logout } from "./utils/auth";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

function ScrollIndicator() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop;
      const winHeight = doc.scrollHeight - doc.clientHeight;
      const scrolled = winHeight > 0 ? (scrollTop / winHeight) * 100 : 0;
      setScrollPercent(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        right: "10px",
        top: "10%",
        height: "80%",
        width: "8px",
        background: "rgba(255,255,255,0.3)",
        borderRadius: "4px",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: `${scrollPercent}%`,
          transform: "translateY(-50%)",
          width: "100%",
          height: "40px",
          background: "#1976d2",
          borderRadius: "4px",
          transition: "top 0.2s ease-out",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "#fff",
          fontSize: "10px",
        }}
      >
        <span style={{ animation: "arrowUpDown 1s infinite" }}>▲</span>
        <span style={{ animation: "arrowUpDown 1s infinite reverse" }}>▼</span>
      </div>

      <style>{`
        @keyframes arrowUpDown {
          0% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const isLoginRoute = location.pathname === "/login";
  const isRegisterRoute = location.pathname === "/register";
  const isAuthPage = isLoginRoute || isRegisterRoute;

  const showLogout = location.pathname.startsWith("/dashboard") && token;

  // 🔹 Change here: Auth pages ko alag class
  const containerClass = isAuthPage ? "auth-container" : `${theme}-theme app-main`;

  const handleLogout = () => {
    logout(navigate);
  };

  return (
    <div className={containerClass}>
      {/* Logout button */}
      {showLogout && !isAuthPage && (
        <button
          onClick={handleLogout}
          style={{
            position: "absolute",
            top: 24,
            right: 32,
            background: "#d7263d",
            color: "#fff",
            border: "none",
            padding: "8px 22px",
            borderRadius: 7,
            fontWeight: "bold",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 2px 8px #a1191915",
          }}
        >
          Logout
        </button>
      )}

      {/* Toggle buttons for auth pages */}
      {isAuthPage && (
        <div className="toggle-btns" style={{ marginTop: 40 }}>
          <button
            className={isRegisterRoute ? "active" : ""}
            onClick={() => navigate("/register")}
          >
            Register
          </button>
          <button
            className={isLoginRoute ? "active" : ""}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      )}

      {/* Scroll indicator only non-auth */}
      {!isAuthPage && <ScrollIndicator />}

      {/* Routes */}
      <Routes>
        <Route
          path="/register"
          element={
            <div className="page-wrapper">
              <RegisterForm onSuccess={() => navigate("/dashboard")} />
            </div>
          }
        />
        <Route
          path="/login"
          element={
            <div className="page-wrapper">
              <LoginForm onSuccess={() => navigate("/dashboard")} />
            </div>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <div className="page-wrapper">
                <Dashboard theme={theme} setTheme={setTheme} />
              </div>
            </PrivateRoute>
          }
        />
        <Route
          path="/blogs"
          element={
            <PrivateRoute>
              <div className="page-wrapper">
                <BlogShowcase />
              </div>
            </PrivateRoute>
          }
        />
        <Route
          path="*"
          element={
            token ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;
