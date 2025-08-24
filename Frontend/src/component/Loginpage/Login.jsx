import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";
function Login() {
  const [formData, setFormData] = useState({ email: "", password: "", role: "Normal" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  try {
    const res = await axios.post("http://localhost:5000/login", formData, { 
      withCredentials: true 
    });
    
    if (res.data.success) {
      if (res.data.user.role === formData.role) {
        
        if (res.data.user.role === "Admin") {
          navigate("/adminDashboard");
          alert("Welcome Admin");
        } else if (res.data.user.role === "StoreOwner") {
          navigate("/ownerDashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError("Role mismatch. Please select the correct role.");
      }
    }
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="login-container">
      <div className="login-form">
        <h2 style={{ marginBottom: 16 }}>Login</h2>
        {error && <div style={{ color: "red", marginBottom: 12 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", marginBottom: 6 }}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="user@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", marginBottom: 6 }}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6 }}>Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
            >
              <option value="Normal">Normal</option>
              <option value="Admin">Admin</option>
              <option value="StoreOwner">StoreOwner</option>
            </select>
          </div>

          <button type="submit" style={{ width: "100%", padding: 12, borderRadius: 10, border: "none", cursor: "pointer" }}>
            Sign In
          </button>
          <a href="/register" style={{ display: "block", marginTop: 12, textAlign: "center", color: "#555", textDecoration: "underline", cursor: "pointer" }}>Don't have an account? Register</a>
        </form>
      </div>
    </div>
  );
}

export default Login;
