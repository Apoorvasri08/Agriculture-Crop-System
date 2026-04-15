import  { useEffect, useState } from 'react';
import axios from 'axios';
import './Notification.css';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await axios.get('http://localhost:8800/notifications');
                setNotifications(response.data);
            } catch (error) {
                console.error('Error fetching notifications:', error);
            }
        };

        fetchNotifications();
    }, []);

    return (
        <div className="notifications-page">
            <h1>Notifications</h1>
            <ul className="notifications-list">
                {notifications.map((notification) => (
                    <li key={notification.id} className="notification-item">
                        <p>{notification.message}</p>
                        <span>{notification.timestamp}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Notifications;
