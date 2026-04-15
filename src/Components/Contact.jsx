import { useState } from 'react';
import './Contact.css';
import gmailIcon from './images/gmail.png';
import instagramIcon from './images/Instagram.png';
import facebookIcon from './images/facebook.png';

const Contact = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        // Here you would typically handle form submission, e.g., send data to the backend
        setIsSubmitted(true);
    };

    return (
        <div className="contact-page">
            <h1>Contact Us</h1>
            {!isSubmitted ? (
                <form className="contact-form" onSubmit={handleSubmit}>
                    <label>
                        Name:
                        <input type="text" name="name" required />
                    </label>
                    <label>
                        Email:
                        <input type="email" name="email" required />
                    </label>
                    <label>
                        Message:
                        <textarea name="message" rows="5" required></textarea>
                    </label>
                    <button type="submit">Submit</button>
                </form>
            ) : (
                <div className="thank-you-message">
                    <h2>Thank you for your feedback!</h2>
                    <p>We will get back to you as soon as possible.</p>
                </div>
            )}
            <div className="social-media">
                <h2>Follow Us</h2>
                <div className="social-media-links">
                    <a href="mailto:your-email@example.com" target="_blank" rel="noopener noreferrer">
                        <img src={gmailIcon} alt="Gmail" />
                    </a>
                    <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">
                        <img src={instagramIcon} alt="Instagram" />
                    </a>
                    <a href="https://www.facebook.com/yourprofile" target="_blank" rel="noopener noreferrer">
                        <img src={facebookIcon} alt="Facebook" />
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Contact;
