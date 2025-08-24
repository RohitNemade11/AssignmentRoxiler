
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const [selected, setSelected] = useState(null);
  const [raters, setRaters] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOwned = async () => {
    try {
      const res = await axios.get('http://localhost:5000/owner/stores', { withCredentials: true });
      setStores(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchOwned(); }, []);

  const loadRaters = async (storeId) => {
    try {
      const res = await axios.get(`http://localhost:5000/owner/store/${storeId}/ratings`, { withCredentials: true });
      setRaters(res.data || []);
      setSelected(storeId);
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div style={{padding:20}}>Loading...</div>;

  return (
    <div style={{padding:20}}>
      <h2>Your Stores</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Average</th>
            <th>Ratings</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(s=>(
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{s.avgRating ?? '-'}</td>
              <td>{s.ratingCount}</td>
              <td><button onClick={()=>loadRaters(s.id)}>View Raters</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div style={{marginTop:24}}>
          <h3>Ratings for Store #{selected}</h3>
          <table className="table">
            <thead>
              <tr><th>User</th><th>Email</th><th>Rating</th><th>When</th></tr>
            </thead>
            <tbody>
              {raters.map(r => (
                <tr key={r.id}>
                  <td>{r.userName}</td>
                  <td>{r.email}</td>
                  <td>{r.rating}</td>
                  <td>{new Date(r.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
