
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  const fetchStores = async () => {
    try {
      const res = await axios.get('http://localhost:5000/stores/with-ratings', { withCredentials: true });
      setStores(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchStores(); }, []);

  const filtered = stores.filter(s => 
    s.name?.toLowerCase().includes(query.toLowerCase()) ||
    s.address?.toLowerCase().includes(query.toLowerCase())
  );

  const submitRating = async (storeId, rating) => {
    try {
      await axios.post('http://localhost:5000/rate', { storeId, rating }, { withCredentials: true });
      await fetchStores();
      alert('Rating saved');
    } catch (e) {
      alert('Failed to save rating');
    }
  };

  if (loading) return <div>Loading stores...</div>;

  return (
    <div className="store-list">
      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:16}}>
        <input placeholder="Search by name or address" value={query} onChange={e=>setQuery(e.target.value)} />
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Store</th>
            <th>Address</th>
            <th>Avg Rating</th>
            <th>Your Rating</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(st => (
            <tr key={st.id}>
              <td>{st.name}</td>
              <td>{st.address}</td>
              <td>{st.avgRating ?? '-'}</td>
              <td>{st.myRating ?? '-'}</td>
              <td>
                <select defaultValue={st.myRating || ''} onChange={e=>submitRating(st.id, Number(e.target.value))}>
                  <option value="" disabled>Pick 1-5</option>
                  {[1,2,3,4,5].map(n=>(<option key={n} value={n}>{n}</option>))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
