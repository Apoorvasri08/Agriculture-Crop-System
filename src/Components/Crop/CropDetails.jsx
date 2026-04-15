import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams} from 'react-router-dom';
import './CropDetails.css';

const CropDetails = () => {
  const { cropId } = useParams();
  const [crop, setCrop] = useState(null);
  const [cartId] = useState('defaultCartId'); // You can use a static cart ID or retrieve it dynamically


  useEffect(() => {
    const fetchCropDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/crops/GetById/${cropId}`);
        setCrop(response.data);
      } catch (error) {
        console.error('Error fetching crop details:', error);
      }
    };

    fetchCropDetails();
  }, [cropId]);

  const addToCart = async () => {
    try {
      const response = await axios.post(`http://localhost:8100/cart/AddToCart/${cartId}/${cropId}`);
      console.log(response.data); // Handle success response
      alert('Crop added to cart successfully!');
    } catch (error) {
      console.error('Error adding crop to cart:', error); // Handle error response
    }
  };

  if (!crop) {
    return <div>Loading...</div>;
  }

  return (
    <div className="crop-details-page">
      <h1>Crop Details</h1>
      <div className="crop-details-container">
        <img src={crop.image} alt={crop.cropName} className="crop-details-image" />
        <h2>{crop.cropName}</h2>
        <p>Quantity: {crop.quantity}</p>
        <p>Price: ₹{crop.price}/Kg</p>
        <p>Location: {crop.location}</p>
        <p>Status: {crop.status}</p>
        <button className="add-to-cart-button" onClick={addToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default CropDetails;
