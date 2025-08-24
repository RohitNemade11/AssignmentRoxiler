import { useState } from "react";
import axios from "axios";
import "./Addstore.css";

function AddStore({ onClose }) {
  const [storeData, setStoreData] = useState({
    name: "",
    ownerName: "",
    address: "",
    contact: "",
    description: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/stores", {
        name: storeData.name,
        owner: storeData.ownerName, 
        address: storeData.address,
        contact: storeData.contact,
        description: storeData.description
      }, { withCredentials: true });

      if (response.data.success) {
        alert("Store added successfully!");
        onClose();
      }
    } catch (err) {
      console.error("Failed to add store:", err);
      alert(err.response?.data?.message || "Failed to add store");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStoreData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="store-form-container">
      <h2>Add New Store</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Store Name:</label>
          <input
            type="text"
            name="name"
            value={storeData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Owner Name:</label>
          <input
            type="text"
            name="ownerName"
            value={storeData.ownerName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Address:</label>
          <input
            type="text"
            name="address"
            value={storeData.address}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Contact:</label>
          <input
            type="text"
            name="contact"
            value={storeData.contact}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={storeData.description}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-buttons">
          <button type="submit">Add Store</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default AddStore;