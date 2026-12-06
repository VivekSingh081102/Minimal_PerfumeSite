import { useState } from 'react';

function Contact({ showToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-content">
          <div className="eyebrow">Get in Touch</div>
          <h1 className="serif">Contact Us</h1>
          <p>We'd love to hear from you</p>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-info-card">
            <h3>Visit Our Boutique</h3>
            <p>123 Rue de la Parfumerie</p>
            <p>06130 Grasse, France</p>
          </div>

          <div className="contact-info-card">
            <h3>Call Us</h3>
            <p>+33 4 93 36 00 00</p>
            <p>Mon-Sat: 10am - 7pm</p>
          </div>

          <div className="contact-info-card">
            <h3>Email</h3>
            <p>hello@scentrix.com</p>
            <p>support@scentrix.com</p>
          </div>

          <div className="contact-info-card">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2 className="serif">Send us a Message</h2>
          
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
