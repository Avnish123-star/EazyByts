// client/src/components/Navbar.js
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/dashboard">Dashboard</Link>
      {!token ? <Link to="/login">Login</Link> : null}
      <Link to="/contact">Contact</Link>
      {token && (
        <button style={{ marginLeft: 12 }} onClick={() => logout(navigate)}>
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;
