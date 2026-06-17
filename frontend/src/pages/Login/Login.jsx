import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5050/api/auth/login",
        {
          email,
          password,
        }
      );

      const user = res.data.user;
      const token = res.data.token;

      // save auth data
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("name", user.name);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("email", user.email);

      if (res.data.teacherProfile) {
  localStorage.setItem(
    "teacherId",
    res.data.teacherProfile._id
  );
}

      // ROLE BASED LOGIN REDIRECT
      if (user.role === "admin") {
        navigate("/dashboard");

      } else if (user.role === "teacher") {
        navigate("/dashboard");

      } else if (user.role === "student") {
        navigate("/dashboard");

      } else {
        navigate("/");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };
  

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>School Management System</h1>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button className="login-btn" type="submit">
            Login
          </button>

          {/* OPTIONAL ONLY IF YOU STILL WANT PASSWORD SET FLOW */}
          <p style={{ marginTop: "10px", fontSize: "12px" }}>
            Forgot password? Contact admin
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;