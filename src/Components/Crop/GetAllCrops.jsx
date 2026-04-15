import axios from 'axios';

const API_URL = 'http://localhost:8080'; // Replace this with your backend API URL

const getAllCrops = async () => {
    try {
        const response = await axios.get(`${API_URL}/crops/GetAllCrops`);
        return response.data;
    } catch (error) {
        console.error('Error fetching crops:', error);
        throw error;
    }
};

export { getAllCrops };
