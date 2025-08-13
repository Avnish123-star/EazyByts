// client/src/utils/auth.js
export function logout(navigate) {
  try {
    // Clear all user-related storage
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("image");
    // Add more keys if you store them per user
    // localStorage.removeItem("role");

    // Navigate to login
    if (typeof navigate === "function") navigate("/login");
  } catch (e) {
    console.error("Logout failed", e);
  }
}
