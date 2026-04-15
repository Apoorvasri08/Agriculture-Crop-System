import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import { Link } from 'react-router-dom';
import bellIcon from './images/bell.png'; // Import bell icon
import './Page.css';
import CropTypeSelector from './Crop/CropTypeSelector'; // Import the CropTypeSelector component

const API_URL = 'http://localhost:8080/crops/GetAllCrops';

const getAllCrops = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching crops:', error);
    throw error;
  }
};

const Home = ({ searchQuery }) => {
  const [crops, setCrops] = useState([]);
  const [notifications, setNotifications] = useState(() => {
    const storedNotifications = localStorage.getItem('notifications');
    return storedNotifications ? JSON.parse(storedNotifications) : [];
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedCropType, setSelectedCropType] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cropsData = await getAllCrops();
        setCrops(cropsData);

        // Generate notifications from crop data
        const cropNotifications = cropsData.map(crop => ({
          id: crop.cropId, // You can generate a unique ID here
          message: `New crop available: ${crop.cropName} - Price: ₹${crop.price}`,
          isRead: false, // Add isRead property to track read status
        }));

        // Update notifications state with generated notifications
        setNotifications([...notifications, ...cropNotifications]);
        localStorage.setItem('notifications', JSON.stringify([...notifications, ...cropNotifications]));
      } catch (error) {
        console.error('Error fetching crops:', error);
      }
    };

    fetchData();
  }, [notifications]);

  const handleBellClick = () => {
    setShowNotifications(!showNotifications);
  };

  const markAsRead = (notificationId) => {
    const updatedNotifications = notifications.map(notification =>
      notification.id === notificationId ? { ...notification, isRead: true } : notification
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  };

  const deleteNotification = (notificationId) => {
    const updatedNotifications = notifications.filter(notification => notification.id !== notificationId);
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  };

  const handleDeleteNotification = (notificationId) => {
    deleteNotification(notificationId);
  };

  const filteredCrops = crops.filter(crop => 
    crop.cropName.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedCropType === '' || crop.cropType.toLowerCase() === selectedCropType.toLowerCase())
  );
  

  const cropTypes = [...new Set(crops.map(crop => crop.cropType))]; // Get unique crop types

  return (
    <div className="page">
      <CropTypeSelector
        cropTypes={cropTypes}
        selectedCropType={selectedCropType}
        onCropTypeChange={setSelectedCropType}
      />
      
      <h1>Welcome to AgroCrop</h1>
      <p>Harvesting Prosperity, One Crop at a Time!</p>

      <div className="crop-list">
        {filteredCrops.map(crop => (
          <div key={crop.cropId} className="unique-crop-card">
            <Link to={`/crop/${crop.cropId}`} className="unique-link">
              <img
                src={crop.image}
                alt={crop.cropName}
                className="unique-crop-image"
              />
            </Link>
            <div className="crop-details">
              <h3>{crop.cropName}</h3>
              <p>Price: ₹{crop.price}</p>
              <Link to={`/crop/${crop.cropId}`} className="view-details-link">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="notification-bell" onClick={handleBellClick}>
        <img src={bellIcon} alt="Notifications" />
      </div>
      {showNotifications && (
        <div className="notifications-dropdown">
          <h2>Notifications</h2>
          <div className="notifications-container">
            <ul>
              {notifications.map(notification => (
                <li key={notification.id}>
                  <p>{notification.message}</p>
                  {!notification.isRead && (
                    <button onClick={() => markAsRead(notification.id)} className='mark_as_read'>Mark as Read</button>
                  )}
                  <button onClick={() => handleDeleteNotification(notification.id)} className='delete'>Delete</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

Home.propTypes = {
  searchQuery: PropTypes.string.isRequired,
};

export default Home;
