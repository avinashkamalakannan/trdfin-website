import React from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import './Footer.css';

const Footer: React.FC = () => {
  const mapsRef = React.useRef<HTMLAnchorElement>(null);

  const handleMapsHover = () => {
    const arrowSvg = mapsRef.current?.querySelector('.nm-full-arrow');
    if (arrowSvg) {
      gsap.killTweensOf(arrowSvg);
      gsap.to(arrowSvg, { x: 4, y: -4, duration: 0.3, ease: 'power2.out' });
    }
  };

  const handleMapsLeave = () => {
    const arrowSvg = mapsRef.current?.querySelector('.nm-full-arrow');
    if (arrowSvg) {
      gsap.killTweensOf(arrowSvg);
      gsap.to(arrowSvg, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  };

  return (
    <footer className="new-footer">
      {/* Background glow using logo colors */}
      <div className="nf-glow"></div>
      
      <div className="nf-container">
        
        {/* Top Info Section */}
        <div className="nf-top-row">
          
          {/* Left: Quick Links */}
          <div className="nf-col nf-nav">
            <span className="nf-label">Company</span>
            <Link to="/">Home</Link>
            <a href="/about">About us</a>
            <Link to="/services">Services</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Center: Legal */}
          <div className="nf-col nf-nav">
            <span className="nf-label">Legal Notices</span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>

          {/* Center-Right: Contact */}
          <div className="nf-col nf-address">
            <span className="nf-label">Contact</span>
            <p>+91-44-40544100 / 200</p>
            <p className="nf-email">info@trdfin.in</p>
          </div>

          {/* Right: Address */}
          <div className="nf-col nf-address">
            <span className="nf-label">Address</span>
            <p>
              Trdfin Support Service Private Limited<br/>
              5/375, S.Kolathur, Indirapuri,<br/>
              Kovilambakkam, Chennai, Tambaram,<br/>
              Tamil Nadu 600129
            </p>
            <a 
              href="https://maps.app.goo.gl/hsSF5zqX7FXutwV57" 
              target="_blank"
              rel="noopener noreferrer"
              className="nf-maps-sketch-link" 
              ref={mapsRef}
              onMouseEnter={handleMapsHover}
              onMouseLeave={handleMapsLeave}
              style={{ position: 'relative', width: '64px', display: 'inline-block', paddingRight: 0 }}
            >
              <span className="nm-text" style={{ padding: 0 }}>MAPS</span>
              <svg 
                className="nm-full-arrow" 
                width="64" 
                height="18" 
                style={{ position: 'absolute', bottom: '-4px', left: 0, overflow: 'visible' }}
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Underline (Tail) */}
                <line x1="0" y1="18" x2="48" y2="18" stroke="currentColor" strokeWidth="1.5" />
                {/* Angled line to arrow head */}
                <line x1="48" y1="18" x2="62" y2="4" stroke="currentColor" strokeWidth="1.5" />
                {/* Arrow Head */}
                <polyline points="54,4 62,4 62,12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
              </svg>
            </a>
          </div>

        </div>

      </div>

      {/* Bottom Huge Text (True edge-to-edge) */}
      <div className="nf-bottom-text-wrapper">
        <h1 className="nf-huge-text">TRDFIN</h1>
      </div>

      <div className="nf-container">
        {/* Footer Bottom Links */}
        <div className="nf-bottom-links">
          <span>&copy; {new Date().getFullYear()} TRDFIN Support Services Pvt Ltd</span>
          {/* <span>Made by Monakin Studio</span> */}
        </div>

      </div>
    </footer>
  );
};

export default Footer;
