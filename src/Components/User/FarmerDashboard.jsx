import './Page.css';
import axios from 'axios';
import './FarmerDashboard.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    image: '',
    cropType: '',
    cropName: '',
    quantity: 0,
    price: 0.0,
    location: '',
    status: '',
  });

  const cropTypes = ['Vegetables', 'Fruits', 'Grains', 'Millets', 'Pulses']; // Add your crop types here

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/crops/AddCrops', formData);
      console.log(res.data); // Handle success response
    } catch (error) {
      console.error('Error:', error); // Handle error response
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h2>Add New Crop</h2>
        <form onSubmit={handleSubmit} className="dashboard-form">
          <label>Image URL:</label>
          <input type="text" name="image" value={formData.image} onChange={handleChange} />

          <label>Crop Type:</label>
          <select name="cropType" value={formData.cropType} onChange={handleChange}>
            <option value="">Select Crop Type</option>
            {cropTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <label>Crop Name:</label>
          <input type="text" name="cropName" value={formData.cropName} onChange={handleChange} />

          <label>Quantity:</label>
          <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} />

          <label>Price:</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} />

          <label>Location:</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange} />

          <label>Status:</label>
          <input type="text" name="status" value={formData.status} onChange={handleChange} />

          <button type="submit">Add Crop</button>
        </form>
        <div className="button-container">
          <button className="delete-page-button" onClick={() => handleNavigate('/DeleteCrops')}>
            Delete Crops
          </button>
          <button className="update-crop-button" onClick={() => handleNavigate('/UpdateCrops')}>
            Update Crops
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
