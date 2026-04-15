
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './Navbar.css';
import Logo from './Logo.png'; // Adjust the import path as needed

const Navbar = ({ searchQuery, setSearchQuery }) => {
    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value);
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">
                    <img src={Logo} alt="Logo" className="logo-image" />
                </Link>
            </div>
            <h1 className="navbar-heading">AgroCrop</h1>
            <div className="navbar-search">
                <input
                    type="text"
                    placeholder="Search crops..."
                    className="search-input"
                    value={searchQuery}
                    onChange={handleSearchChange}
                />
                <button className="search-button">Search</button>
            </div>
            <ul className="navbar-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/cart">Cart</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </nav>
    );
};

Navbar.propTypes = {
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired,
};

export default Navbar;
