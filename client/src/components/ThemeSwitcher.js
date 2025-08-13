import React from "react";

export default function ThemeSwitcher({ theme, setTheme }) {
  const isDark = theme === "dark";
  return (
    <div style={{ margin: "14px 0", textAlign: "center" }}>
      <button
        style={{
          background: isDark ? "#222" : "#eee",
          color: isDark ? "#fafafa" : "#1976d2",
          border: "1px solid #aaa",
          borderRadius: 4,
          padding: "8px 14px",
          cursor: "pointer",
        }}
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
      </button>
      <div
        style={{
          background: isDark ? "#181818" : "#fafafa",
          color: isDark ? "#fafafa" : "#222",
          marginTop: 8,
          padding: 6,
          borderRadius: 4,
        }}
      >
        Current theme: <b>{isDark ? "Dark" : "Light"}</b>
      </div>
    </div>
  );
}
