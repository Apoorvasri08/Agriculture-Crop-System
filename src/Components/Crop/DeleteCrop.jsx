import  { useState, useEffect } from 'react';
import axios from 'axios'; // Import CSS file for styling
import './DeleteCrop.css'

const API_URL = 'http://localhost:8080/crops'; // Replace this with your backend API URL

const getAllCrops = async () => {
    try {
        const response = await axios.get(`${API_URL}/GetAllCrops`);
        return response.data;
    } catch (error) {
        console.error('Error fetching crops:', error);
        throw error;
    }
};

const deleteCrop = async (cropId) => {
    try {
        await axios.delete(`${API_URL}/Delete/${cropId}`);
        console.log(`Crop ${cropId} deleted`);
    } catch (error) {
        console.error('Error deleting crop:', error);
        throw error;
    }
};

const DeleteCrops = () => {
    const [crops, setCrops] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getAllCrops();
                setCrops(data);
            } catch (error) {
                console.error('Error fetching crops:', error);
            }
        };

        fetchData();
    }, []);

    const handleDelete = async (cropId) => {
        try {
            await deleteCrop(cropId);
            setCrops(crops.filter(crop => crop.cropId !== cropId));
        } catch (error) {
            console.error('Error deleting crop:', error);
        }
    };

    return (
        <div className="delete-crops-page">
            <h1>Delete Crops</h1>
            <div className="crop-list">
                {crops.map(crop => (
                    <div key={crop.cropId} className='crop-card'>
                        <img src={crop.image} alt={crop.cropName} className="crop-image" />
                        <div className="crop-details">
                            <h3>{crop.cropName}</h3>
                            <p>Price: ₹{crop.price}</p>
                            <p>Quantity: {crop.quantity}</p>
                            <button className='delete-button' onClick={() => handleDelete(crop.cropId)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DeleteCrops;
