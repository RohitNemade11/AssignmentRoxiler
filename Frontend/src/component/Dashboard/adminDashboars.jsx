import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./adminDashboard.css";
import AddStore from "../Forms/Addstore";
import AddUser from "../Forms/AddUser";
import ViewData from "./ViewData";
import EditData from "./viewfilterdata"; // Add this import

function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeForm, setActiveForm] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/me", { 
          withCredentials: true 
        });
        if (res.data.loggedIn && res.data.user.role === "Admin") {
          setUser(res.data.user);
        } else {
          navigate("/login");
        }
      } catch (err) {
        console.error("Session check failed:", err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/logout", {}, { 
        withCredentials: true 
      });
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleFormChange = (formName) => {
    setActiveForm(activeForm === formName ? null : formName);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav">
        <h1>Admin Dashboard</h1>
        <div>
          <span>Welcome, {user.name}</span>
          <button onClick={handleLogout}>
            <i className="fa-solid fa-power-off"></i>&nbsp;Logout
          </button>
        </div>
      </nav>
      
      <main className="admin-main">
        <div className="admin-controls">
          <h2>Admin Controls</h2>
          <button 
            onClick={() => handleFormChange('store')} 
            id="first"
            className={activeForm === 'store' ? 'active' : ''}
          >
            <i className="fas fa-plus"></i> Add Store
          </button>
          <button 
            onClick={() => handleFormChange('user')}
            className={activeForm === 'user' ? 'active' : ''}
          >
            <i className="fas fa-users-cog"></i> Add Users 
          </button>
          <button 
            onClick={() => handleFormChange('view')}
            className={activeForm === 'view' ? 'active' : ''}
          >
            <i className="fas fa-table"></i> View Data
          </button>
          <button 
            onClick={() => handleFormChange('edit')}
            className={activeForm === 'edit' ? 'active' : ''}
          >
            <i className="fas fa-edit"></i> Search Data
          </button>
        </div>

        <div className="adminmaindashboard">
          {activeForm === 'store' && (
            <AddStore onClose={() => setActiveForm(null)} />
          )}
          {activeForm === 'user' && (
            <AddUser onClose={() => setActiveForm(null)} />
          )}
          {activeForm === 'view' && (
            <ViewData onClose={() => setActiveForm(null)} />
          )}
          {activeForm === 'edit' && (
            <EditData onClose={() => setActiveForm(null)} />
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;