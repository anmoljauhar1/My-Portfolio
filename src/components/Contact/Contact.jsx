import { useState, useRef } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState(null);

  // Your EmailJS credentials (replace with your actual IDs)
  const EMAILJS_SERVICE_ID = 'service_mf1jf3i'; // Replace with your Service ID
  const EMAILJS_TEMPLATE_ID = 'template_pz6hn0p'; // Replace with your Template ID
  const EMAILJS_USER_ID = 'B7Pw1oMVyctjGQiIY'; // Replace with your Public Key

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear any previous errors when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Send email using EmailJS
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_USER_ID
      );

      if (result.text === 'OK') {
        setIsSubmitting(false);
        setIsSent(true);
        setFormData({
          from_name: '',
          from_email: '',
          subject: '',
          message: ''
        });
        
        // Reset success message after 5 seconds
        setTimeout(() => setIsSent(false), 5000);
      }
    } catch (error) {
      console.error('Email sending failed:', error);
      setIsSubmitting(false);
      setError('Failed to send message. Please try again or contact me directly at jauharanmol@gmail.com');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <h2>Get In Touch</h2>
          <p className="section-subtitle">Have a project in mind? Let's work together!</p>
        </div>

        <div className="contact-content">
          <div className="contact-info" data-aos="fade-right">
            <h3>Let's Connect!</h3>
            <p>
              I'm always open to discussing new opportunities, 
              interesting projects, or just chatting about tech.
              Feel free to reach out through the form or directly via email.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhone />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 9372242663</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:jauharanmol@gmail.com" className="email-link">
                    jauharanmol@gmail.com
                  </a>
                  <p className="contact-note">Typically replies within 48 hours</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Bhopal, India</p>
                  <p className="contact-note">Open to remote work & relocation</p>
                </div>
              </div>
            </div>

            <div className="availability">
              <h4>📅 Availability Status</h4>
              <p>Currently seeking:</p>
              <div className="opportunities">
                <span className="opportunity-tag">Full-time Roles</span>
                <span className="opportunity-tag">Freelance Projects</span>
              </div>
              <div className="status available">
                <span className="status-dot"></span>
                <div>
                  <strong>Available from June 2026</strong>
                  <p>Immediate start for exciting opportunities</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form" data-aos="fade-left">
            <h3 className="form-title">Send me a message</h3>
            <p className="form-subtitle">I'll get back to you as soon as possible</p>
            
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="from_name"
                  placeholder="Your Full Name *"
                  value={formData.from_name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
                <label htmlFor="from_name">Name</label>
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="from_email"
                  placeholder="Your Email Address *"
                  value={formData.from_email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
                <label htmlFor="from_email">Email</label>
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject *"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
                <label htmlFor="subject">Subject</label>
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message *"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                ></textarea>
                <label htmlFor="message">Message</label>
              </div>

              <button 
                type="submit" 
                className="btn submit-btn"
                disabled={isSubmitting}
              >
                <FaPaperPlane className="send-icon" />
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>

              {isSent && (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <div>
                    <h4>Message Sent Successfully!</h4>
                    <p>Thank you for reaching out. I'll get back to you at <strong>{formData.from_email}</strong> within 24 hours.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="error-message">
                  <div className="error-icon">!</div>
                  <div>
                    <h4>Message Failed to Send</h4>
                    <p>{error}</p>
                    <p>Please try again or contact me directly at <a href="mailto:jauharanmol@gmail.com">jauharanmol@gmail.com</a></p>
                  </div>
                </div>
              )}

              <p className="privacy-note">
                <small>
                  Your information is secure. I'll never share your details with anyone else.
                </small>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;