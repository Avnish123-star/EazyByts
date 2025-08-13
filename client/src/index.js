import React from "react";
import ReactDOM from "react-dom/client"; // ✅ React 18 style import
import { BrowserRouter } from "react-router-dom";
import App from "./App";

// Root element fetch karo
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render app inside BrowserRouter
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
