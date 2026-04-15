import { useState, useEffect } from 'react';
import axios from 'axios';
import './UpdateCrops.css'; // Import CSS file for styling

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

const updateCrop = async (cropId, updatedData) => {
    try {
        await axios.put(`${API_URL}/Update/${cropId}`, updatedData);
        console.log(`Crop ${cropId} updated`);
    } catch (error) {
        console.error('Error updating crop:', error);
        throw error;
    }
};

const UpdateCrops = () => {
    const [crops, setCrops] = useState([]);
    const [editCropId, setEditCropId] = useState(null);
    const [formData, setFormData] = useState({
        quantity: 0,
        price: 0.0,
        location: '',
        status: '',
    });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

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

    const handleUpdateClick = (crop) => {
        setEditCropId(crop.cropId);
        setFormData({
            quantity: crop.quantity,
            price: crop.price,
            location: crop.location,
            status: crop.status,
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e, cropId) => {
        e.preventDefault();
        try {
            await updateCrop(cropId, formData);
            const updatedCrops = crops.map(crop => {
                if (crop.cropId === cropId) {
                    return { ...crop, ...formData };
                }
                return crop;
            });
            setCrops(updatedCrops); // Update crops state with new data
            setEditCropId(null);
            setFormData({
                quantity: 0,
                price: 0.0,
                location: '',
                status: '',
            });
            setMessage('Crop details updated successfully');
            setIsError(false);
        } catch (error) {
            console.error('Error updating crop:', error);
            setMessage('Error updating crop details');
            setIsError(true);
        }
    };

    return (
        <div className="update-crops-page">
            <h1>Update Crops</h1>
            {message && (
                <div className={isError ? 'error-message' : 'success-message'}>
                    {message}
                </div>
            )}
            <div className="crop-list">
                {crops.map(crop => (
                    <div key={crop.cropId} className='crop-card'>
                        <img src={crop.image} alt={crop.cropName} className="crop-image" />
                        <div className="crop-details">
                            <h3>{crop.cropName}</h3>
                            <p>Price: ₹{crop.price}</p>
                            <p>Quantity: {crop.quantity}</p>
                            <p>Location: {crop.location}</p>
                            <p>Status: {crop.status}</p>
                            {editCropId === crop.cropId ? (
                                <form onSubmit={(e) => handleSubmit(e, crop.cropId)} className="update-form">
                                    <label>Quantity:</label>
                                    <input
                                        type="number"
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleChange}
                                        placeholder="Enter new quantity"
                                    />
                                    <label>Price:</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="Enter new price"
                                    />
                                    <label>Location:</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="Enter new location"
                                    />
                                    <label>Status:</label>
                                    <input
                                        type="text"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        placeholder="Enter new status"
                                    />
                                    <button type="submit" className="update-button">Save</button>
                                </form>
                            ) : (
                                <button onClick={() => handleUpdateClick(crop)} className="update-button">Update</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UpdateCrops;
