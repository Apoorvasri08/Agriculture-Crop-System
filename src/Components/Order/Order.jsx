
import { useNavigate } from 'react-router-dom';
import './Order.css';

const Order = () => {
  const navigate = useNavigate();

  const redirectToHome = () => {
    navigate('/');
  };

  return (
    <div className="order-page">
      <h1>Order Successfully Placed</h1>
      <p>Your order has been placed successfully. Thank you for shopping with us!</p>
      <button onClick={redirectToHome}>Go to Home</button>
    </div>
  );
};

export default Order;
