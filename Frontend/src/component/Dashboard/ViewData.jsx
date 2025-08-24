import { useState, useEffect } from 'react';
import axios from 'axios';
import './ViewData.css';

function ViewData({ onClose }) {
  const [dataType, setDataType] = useState('users');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
  setLoading(true);
  try {
    let endpoint = '';
    switch(dataType) {
      case 'admins':
        endpoint = '/admins';
        break;
      case 'owners':
        endpoint = '/owners';
        break;
      case 'users':
        endpoint = '/normalusers';
        break;
      case 'stores':
        endpoint = '/stores';
        break;
      default:
        endpoint = '/users';
    }
    
    const res = await axios.get(`http://localhost:5000${endpoint}`, {
      withCredentials: true
    });
    setData(res.data);
  } catch (err) {
    console.error(`Failed to fetch ${dataType}:`, err);
  } finally {
    setLoading(false);
  }
};

    fetchData();
  }, [dataType]);

  const renderData = () => {
    if (loading) return <p>Loading...</p>;
    
    if (data.length === 0) return <p>No {dataType} found</p>;

    return (
      <table className="data-table">
        <thead>
          <tr>
            {Object.keys(data[0]).map(key => (
              <th key={key}>{key}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              {Object.values(item).map((value, i) => (
                <td key={i}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div className="view-data-container">
      <h2>View Data</h2>
      <div className="data-controls">
        <select 
          value={dataType} 
          onChange={(e) => setDataType(e.target.value)}
        >
          <option value="users">Users</option>
          <option value="stores">Stores</option>
          <option value="owners">Store Owners</option>
          <option value="admins">Admins</option>
        </select>
      </div>
      <div className="data-display">
        {renderData()}
      </div>
    </div>
  );
}

export default ViewData;