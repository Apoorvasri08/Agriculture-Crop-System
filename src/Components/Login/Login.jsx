import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css'; // Import CSS file for Login component

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(''); // State for role selection
  const [error, setError] = useState(null); // State for error message

  const handleSubmit = (e) => {
  e.preventDefault();

  // Hardcoded users
  const users = [
    { username: "farmer123", password: "farmerpass", role: "farmer" },
    { username: "dealer123", password: "dealerpass", role: "dealer" }
  ];

  // Find matching user
  const loggedInUser = users.find(
    (user) => user.username === username && user.password === password
  );

  if (!loggedInUser) {
    setError("Invalid username or password");
    return;
  }

  // Set role in localStorage (optional)
  localStorage.setItem("role", loggedInUser.role);

  // Redirect based on role
  if (loggedInUser.role === "farmer") {
    navigate("/FarmerDashboard");
  } else if (loggedInUser.role === "dealer") {
    navigate("/");
  }
};


  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Login</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Username:</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />

          <label>Password:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          <label>Select Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="">Select</option>
            <option value="farmer">Farmer</option>
            <option value="dealer">Dealer</option>
          </select>

          <button type="submit">Login</button>
        </form>
        <div className="register-link">
          <p>Do not have an account?</p>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
