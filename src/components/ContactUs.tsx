import React, { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import './ContactUs.css';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
  };

  return (
    <section id="contact" className="contact-us">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In <span className="text-gradient">Touch</span></h2>
          <p>Ready to transform your business? Drop us a message and our team will connect with you.</p>
        </div>

        <div className="contact-content glass">
          <div className="contact-info-panel">
            <div className="ci-icon">
              <MessageSquare size={40} />
            </div>
            <h3>Let's Talk Business</h3>
            <p>
              Whether you need elite staffing, AI-driven HR tools, or global consulting, TRDFIN is here to help you scale.
            </p>
            <div className="ci-highlights">
              <ul>
                <li>✓ Rapid Response Team</li>
                <li>✓ Tailored Solutions</li>
                <li>✓ Global Expertise</li>
              </ul>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Work Email *</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Enter your email" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Enter company name" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">How can we help you? *</label>
              <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} placeholder="Enter your message"></textarea>
            </div>

            <button type="submit" className="btn-primary submit-btn">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
