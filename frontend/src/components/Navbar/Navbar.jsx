import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div
        className="navbar-logo"
        onClick={() => navigate("/home")}
      >
        🎓 School Portal
      </div>

      {/* LINKS */}
      <div className="navbar-links">
        <span onClick={() => navigate("/")}>Home</span>
        <span onClick={() => navigate("/news")}>News</span>
        <span onClick={() => navigate("/about")}>About</span>
        <span onClick={() => navigate("/contact")}>Contact</span>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-right">

        {token && (
  <div
    className="profile-icon"
    onClick={() => navigate("/profile")}
  >
     {name} 
  </div>
)}

        {token ? (
          <button
            className="nav-btn logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <button
            className="nav-btn login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>

    </nav>
  );
}

export default Navbar;