import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

import Register from './component/Regitserpage/Register';
import Login from './component/Loginpage/Login';
import Dashboard from './component/Dashboard/Dashboard';
import AdminDashboard from './component/Dashboard/adminDashboars';
import OwnerDashboard from './component/Dashboard/ownerDashboard';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get('http://localhost:5000/me', { withCredentials: true });
        setUser(res.data.loggedIn ? res.data.user : null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;

  
  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (!user) return <Navigate to="/login" />;
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return <Navigate to="/dashboard" />;
    }
    return children;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          user ? (
            user.role === 'Admin' ? 
              <Navigate to="/adminDashboard" /> : 
              <Navigate to="/dashboard" />
          ) : (
            <Navigate to="/register" />
          )
        } />
        <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/ownerDashboard" element={
          <ProtectedRoute allowedRoles={['StoreOwner']}>
            <OwnerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/adminDashboard" element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;