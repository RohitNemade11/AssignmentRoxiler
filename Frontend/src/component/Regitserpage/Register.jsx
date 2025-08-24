import { useState } from "react";
import axios from "axios";
import "./Register.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", address: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const res = await axios.post("http://localhost:5000/register", formData, { withCredentials: true });
      if (res.data?.success) {
        setSuccess("Registered successfully.");
        navigate("/login");
      } else {
        setError(res.data?.message || "Registration failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
      <div className="register-container">
    <div className="register-form">
      <h2 style={{ marginBottom: 16 }}>Register</h2>
      {error && <div style={{ color: "red", marginBottom: 12 }}>{error}</div>}
      {success && <div style={{ color: "green", marginBottom: 12 }}>{success}</div>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Full Name</label>
          <input name="name" value={formData.name} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Address</label>
          <input name="address" value={formData.address} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }} />
        </div>
        <button type="submit" style={{ width: "100%", padding: 12, borderRadius: 10, border: "none", cursor: "pointer" }}>Create Account</button>
        <a href="/login" style={{ display: "block", marginTop: 12, textAlign: "center", color: "#555", textDecoration: "underline", cursor: "pointer" }}>Already have an account? Login</a> 
      </form>
    </div>
    </div>
  );
}

export default Register;
