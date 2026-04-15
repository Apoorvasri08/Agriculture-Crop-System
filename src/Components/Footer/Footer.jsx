
import './Footer.css'; // Import CSS file for footer styling

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} AgroCrop. All rights reserved.</p>
                <p>Contact: AgroCrop@email.com</p>
            </div>
        </footer>
    );
}

export default Footer;
