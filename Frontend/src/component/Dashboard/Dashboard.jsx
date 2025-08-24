import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

import StoreList from "./StoreList";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/me", { withCredentials: true });
        if (res.data.loggedIn) {
          setUser(res.data.user);
        } else {
          navigate("/login");
        }
      } catch (err) {
        navigate("/login");
      }
    };
    checkSession();
  }, [navigate]);

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/logout", {}, { withCredentials: true });
    navigate("/login");
  };

  return (
    <div className="dashboard-wrapper">
     
      <div className="dashboard-containerheader">
        {user ? (
          <p>Welcome, <strong>{user.name}</strong></p>
        ) : (
          <p>Loading...</p>
        )}
        <h2>Store Application</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      
      <div className="dashboard-bottom">
        <h3>Welcome To Our Application</h3>
          .<div className="datadisplay">
                <div clasName="menu">
  
                </div>
                <div className="dash">

                </div>
          </div>
      </div>
    </div>
  );
}

export default Dashboard;
