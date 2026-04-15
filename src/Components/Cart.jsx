import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState({ crops: [] });
  const [total, setTotal] = useState(0);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);
  const cartId = 'defaultCartId';
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(`http://localhost:8100/cart/GetCart/${cartId}`);
        const updatedCrops = response.data.crops.map(crop => ({ ...crop, quantity: 0 }));
        setCart({ ...response.data, crops: updatedCrops });
        calculateTotal(updatedCrops);
      } catch (error) {
        console.error('Error fetching cart:', error);
      }
    };

    fetchCart();
  }, [cartId]);

  const removeFromCart = async (cropId) => {
    try {
      await axios.delete(`http://localhost:8100/cart/RemoveFromCart/${cartId}/${cropId}`);
      setCart(cart => {
        const updatedCrops = cart.crops.filter(crop => crop.cropId !== cropId);
        calculateTotal(updatedCrops);
        return { ...cart, crops: updatedCrops };
      });
      alert('Crop removed from cart successfully!');
    } catch (error) {
      console.error('Error removing crop from cart:', error);
      alert('Failed to remove crop from cart.');
    }
  };

  const updateCartQuantity = async (cropId, newQuantity) => {
    try {
      const response = await axios.put(`http://localhost:8100/cart/UpdateCart/${cartId}/${cropId}`, { quantity: newQuantity });
      setCart(response.data);
      calculateTotal(response.data.crops);
      alert('Crop quantity updated successfully!');
    } catch (error) {
      console.error('Error updating crop quantity:', error);
    }
  };

  const handleQuantityChange = (cropId, newQuantity) => {
    setCart(cart => {
      const updatedCrops = cart.crops.map(crop =>
        crop.cropId === cropId ? { ...crop, quantity: newQuantity } : crop
      );
      calculateTotal(updatedCrops);
      return { ...cart, crops: updatedCrops };
    });
  };

  const calculateTotal = (crops) => {
    const total = crops.reduce((sum, crop) => sum + crop.quantity * crop.price, 0);
    setTotal(total);
  };

  const handlePayment = async () => {
    try {
      await axios.post(`http://localhost:8100/cart/SaveTotal/${cartId}`, { total });
      alert(`Total amount of ₹${total} saved successfully!`);
      setIsOrderConfirmed(true);
    } catch (error) {
      console.error('Error saving total amount:', error);
      alert('Failed to save total amount.');
    }
  };

  const downloadPDF = () => {
    const input = document.getElementById('order-details');
    html2canvas(input).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = canvas.height * imgWidth / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save('order-details.pdf');
    });
  };

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {!isOrderConfirmed ? (
        <>
          <div className="cart-container">
            {cart.crops.map(crop => (
              <div key={crop.cropId} className="cart-item">
                <img src={crop.image} alt={crop.cropName} className="cart-item-image" />
                <h2>{crop.cropName}</h2>
                <p>Price: ₹{crop.price}</p>
                <div className="quantity-control">
                  <input
                    type="number"
                    value={crop.quantity}
                    onChange={(e) => handleQuantityChange(crop.cropId, parseInt(e.target.value))}
                    onBlur={() => updateCartQuantity(crop.cropId, crop.quantity)}
                    min="0"
                    className="quantity-input"
                  />
                </div>
                <button className="remove-from-cart-button" onClick={() => removeFromCart(crop.cropId)}>Remove from Cart</button>
              </div>
            ))}
          </div>
          <div className="total-section">
            <h2>Total: ₹{total}</h2>
            <button className="payment-button" onClick={handlePayment}>Confirm Order</button>
          </div>
        </>
      ) : (
        <div className="order-container">
          <h1>Your Order Details</h1>
          <div id="order-details">
            <table className="order-table">
              <thead>
                <tr>
                  <th>Crop Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {cart.crops.map(crop => (
                  <tr key={crop.cropId}>
                    <td>{crop.cropName}</td>
                    <td>{crop.quantity}</td>
                    <td>₹{crop.price}</td>
                    <td>₹{crop.quantity * crop.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="total-section">
              <h2>Total Amount: ₹{total}</h2>
            </div>
          </div>
          <div className="total-section">
            <button className="download-button" onClick={downloadPDF}>Download as PDF</button>
            <button className="back-button" onClick={() => navigate('/order')}>Order</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
