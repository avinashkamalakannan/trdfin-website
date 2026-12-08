import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, CheckCircle, Globe, CheckCircle2, Brain, Cloud, Cpu, LineChart, Shield } from 'lucide-react';
import trdfinLogo from '../assets/logo.png';
import consultantBannerImage from '../assets/authentic_consultant_banner.png';
import contactConsultantImage from '../assets/contact_consultant.png';
import './ContactPage.css';

gsap.registerPlugin(ScrollTrigger);

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', website: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animations can be tweaked here to fit the new design
      gsap.fromTo('.cp-hero-text', 
        { opacity: 0, x: -45, scale: 0.98 }, 
        { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'power3.out' }
      );
      gsap.fromTo('.cp-hero-image-side', 
        { opacity: 0, x: 45 }, 
        { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' }
      );

      // Get In Touch is immediately below the fold. Animate on load to prevent ScrollTrigger miscalculation.
      gsap.fromTo('.cp-git-left, .cp-git-right',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out', stagger: 0.15 }
      );

      gsap.fromTo('.cp-consult-left, .cp-consult-right',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15, scrollTrigger: { trigger: '.cp-consult-banner', start: 'top 85%' } }
      );

      // Separate the text from the cards so the cards can have a dedicated 3D animation
      gsap.fromTo('.cp-offices-section .cp-section-subtitle, .cp-offices-section .cp-section-title, .cp-offices-section .cp-section-desc, .cp-offices-right',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.cp-offices-section', start: 'top 85%' } }
      );

      // High-end 3D Shuffle animation for the cards
      gsap.fromTo('.cp-office-card',
        {
          opacity: 0,
          rotationY: 60,
          rotationX: 15,
          z: -400,
          x: 100,
          transformPerspective: 1200
        },
        {
          opacity: 1,
          rotationY: 0,
          rotationX: 0,
          z: 0,
          x: 0,
          duration: 1.4,
          ease: 'power4.out',
          stagger: 0.25,
          scrollTrigger: {
            trigger: '.cp-offices-cards',
            start: 'top 85%'
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (loading) return;
  setLoading(true);
  try {
     const response = await fetch('/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(formData),
     });
    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(data.error || 'Failed to send message');
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', website: '', message: '' });
    }, 4000);
  } catch (err) {
    alert('Server connection failed. Make sure backend is running.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="contact-page-v2" ref={containerRef}>

      {/* ── HERO BANNER ── */}
      <div className="cp-hero new-cp-hero">
        <div className="cp-container cp-hero-container">
          <div className="cp-hero-text">
            <h1 className="cp-hero-title">Contact <span style={{ color: 'var(--cp-primary)' }}>Us</span></h1>
            <div className="cp-breadcrumbs">
              <span>Home</span> / <span className="cp-current-page">Contact Us</span>
            </div>
            <p className="cp-hero-desc">
              Connect with our experts to discuss AI, cloud infrastructure, payment solutions, enterprise software, and digital transformation services tailored to your business needs.
            </p>
            <a href="#get-in-touch" className="cp-hero-btn">Request a Quote</a>
          </div>
          <div className="cp-hero-image-side">
            <div className="cp-image-circle">
              <img src={trdfinLogo} alt="TRDFIN Logo" className="cp-photo" style={{ objectFit: 'contain', padding: '90px' }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── GET IN TOUCH SECTION ── */}
      <section id="get-in-touch" className="cp-get-in-touch">
        <div className="cp-container">
          <div className="cp-git-left">
            <span className="cp-section-subtitle">CONTACT US</span>
            <h2 className="cp-section-title">Get In <span>Touch</span></h2>
            <p className="cp-section-desc">
              Ready to take your business to the next level? Reach out to our team of experts. We typically respond within 2 hours during business days.
            </p>

            <div className="cp-contact-grid">
              <div className="cp-contact-item">
                <div className="cp-contact-icon">
                  <Phone size={20} />
                </div>
                <div className="cp-contact-text">
                  <h4>Phone Number</h4>
                  <p>+91-44-40544100 / 200</p>
                </div>
              </div>
              <div className="cp-contact-item">
                <div className="cp-contact-icon">
                  <Mail size={20} />
                </div>
                <div className="cp-contact-text">
                  <h4>Email Address</h4>
                  <p>info@trdfin.in</p>
                </div>
              </div>
              <div className="cp-contact-item">
                <div className="cp-contact-icon">
                  <Globe size={20} />
                </div>
                <div className="cp-contact-text">
                  <h4>Websites</h4>
                  <p>www.trdfin.in</p>
                </div>
              </div>
              <div className="cp-contact-item">
                <div className="cp-contact-icon">
                  <MapPin size={20} />
                </div>
                <div className="cp-contact-text">
                  <h4>Address</h4>
                  <p>Kovilambakkam, Chennai-600129</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cp-git-right">
            {submitted ? (
              <div className="cp-success-state">
                <CheckCircle size={64} color="#53C8ED" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for contacting us. One of our specialists will be in touch shortly.</p>
              </div>
            ) : (
              <div className="cp-form-card">
                <div className="cp-form-header">
                  <h3>Get in Touch</h3>
                  <p>Leave your message and we'll get back to you shortly.</p>
                </div>
                <form className="cp-form" onSubmit={handleSubmit}>
                  <div className="cp-form-grid">
                    <div className="cp-input-group">
                      <label htmlFor="name">Your name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name" 
                        placeholder="Enter your name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="cp-input-group">
                      <label htmlFor="email">Email address</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email" 
                        placeholder="Enter your email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="cp-input-group">
                      <label htmlFor="phone">Phone</label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone" 
                        placeholder="Enter phone number" 
                        value={formData.phone} 
                        onChange={handleChange} 
                      />
                    </div>
                    <div className="cp-input-group">
                      <label htmlFor="website">Website URL</label>
                      <input 
                        type="url" 
                        id="website"
                        name="website" 
                        placeholder="Enter website URL" 
                        value={formData.website} 
                        onChange={handleChange} 
                      />
                    </div>
                  </div>
                  <div className="cp-input-group cp-full-width-group">
                    <label htmlFor="message">Message</label>
                    <textarea 
                      id="message"
                      name="message" 
                      placeholder="Enter your message" 
                      value={formData.message} 
                      onChange={handleChange} 
                      required 
                      rows={4}
                    />
                  </div>
                  <button type="submit" className="cp-form-submit-btn" disabled={loading}>
  {loading ? 'Sending...' : 'Submit'}
</button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CONSULT BANNER SECTION ── */}
      <section className="cp-consult-banner">
        <div className="cp-consult-left">
          <img src={consultantBannerImage} alt="Consultant team working together" />
        </div>
        <div className="cp-consult-right">
          <h2>Consult the services you<br /><span>need now!</span></h2>
          <p>We provide professional consulting services to help your business achieve its goals. Ensure fast and reliable support with our dedicated team.</p>
          <div className="cp-features">
            <div className="cp-feature"><CheckCircle2 size={16} color="#53C8ED" /> Fast delivery</div>
            <div className="cp-feature"><CheckCircle2 size={16} color="#53C8ED" /> Competitive Price</div>
            <div className="cp-feature"><CheckCircle2 size={16} color="#53C8ED" /> Wide Delivery Area</div>
          </div>
          <button className="cp-btn-primary cp-btn-banner">Contact Us</button>
        </div>
      </section>

      {/* ── OFFICES SECTION ── */}
      <section className="cp-offices-section">
        <div className="cp-container">
          <div className="cp-offices-left">
            <span className="cp-section-subtitle">OUR OFFICE</span>
            <h2 className="cp-section-title">Our Offices <span>Located</span> All<br />Over The World</h2>
            <p className="cp-section-desc">Reach out to us at any of our primary branch locations. We are always ready to assist you globally.</p>

            <div className="cp-offices-cards">
              {[
                { city: 'Chennai', title: 'Head Office', addr: '5/375, S.Kolathur, Indirapuri, Kovilambakkam, Tambaram, Tamil Nadu 600129', phone: '+91-44-40544100 / 200', email: 'info@trdfin.in' },
              ].map((office, idx) => (
                <div key={idx} className="cp-office-card">
                  <h3>{office.city}</h3>
                  <p className="cp-office-title">{office.title}</p>

                  <div className="cp-office-details-list">
                    <div className="cp-office-detail">
                      <div className="cp-office-icon"><MapPin size={16} /></div>
                      <div>
                        <strong>Address</strong>
                        <p>{office.addr}</p>
                      </div>
                    </div>
                    <div className="cp-office-detail">
                      <div className="cp-office-icon"><Phone size={16} /></div>
                      <div>
                        <strong>Phone Number</strong>
                        <p>{office.phone}</p>
                      </div>
                    </div>
                    <div className="cp-office-detail">
                      <div className="cp-office-icon"><Mail size={16} /></div>
                      <div>
                        <strong>Email Address</strong>
                        <p>{office.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cp-offices-right">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Team" />
          </div>
        </div>
      </section>

      {/* ── MAP SECTION ── */}
      <section className="cp-map-section" style={{ width: '100%', lineHeight: 0 }}>
        <iframe
          src="https://maps.google.com/maps?width=100%25&height=450&hl=en&q=Trdfin%20Support%20Service%20Private%20Limited,%205/375,%20S.Kolathur,%20Indirapuri,%20Kovilambakkam,%20Chennai,%20Tambaram,%20Tamil%20Nadu%20600129+(TRDFIN)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
          width="100%"
          height="450"
          style={{ border: 0, display: 'block' }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="TRDFIN Location Map"
        ></iframe>
      </section>

    </div>
  );
};

export default ContactPage;
