import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Register.css'; // Import the CSS file

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSignup = async () => {
    try {
      const response = await axios.post('http://localhost:9003/auth/addNewUser', {
        name: name,
        email: email,
        password: password,
        roles: role // Include the selected role in the request
      });
      setSuccessMessage(response.data);
    } catch (error) {
      setError('Failed to create user');
      console.log('Signup error:', error);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-form">
        <h2>Signup</h2>
        <div>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
        </div>
        <div>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
        </div>
        <div>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
        </div>
        <div>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="farmer">Farmer</option>
            <option value="dealer">Dealer</option>
          </select>
        </div>
        {error && <div className="error-message">{error}</div>}
        {successMessage && <div className="success-message">{successMessage}</div>}
        <button onClick={handleSignup}>Signup</button>
        <Link to="/login" className="login-link">Go to Login</Link>
      </div>
    </div>
  );
};

export default Signup;
