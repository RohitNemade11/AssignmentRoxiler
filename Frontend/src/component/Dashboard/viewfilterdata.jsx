import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './viewfilterdata.css';
export default function ViewFilterData() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');

  
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (searchTerm = '') => {
    try {
      let url = 'http://localhost:5000/users'; 
      if (searchTerm) {
        url += `?search=${searchTerm}`;
      }
      const res = await axios.get(url);
      setData(res.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchData(value); 
  };

  return (
    <div className='edit-data-container'>
      <h2>User Data</h2>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={handleSearchChange}
      />
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            {data.length > 0 &&
              Object.keys(data[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr key={index}>
                {Object.values(item).map((val, i) => (
                  <td key={i}>{val}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="100%">No data found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
