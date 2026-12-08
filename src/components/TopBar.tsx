import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './TopBar.css';

const TopBar: React.FC = () => {
  return (
    <div className="topbar">
      <div className="topbar-container">
        <div className="topbar-left">
          <div className="topbar-item">
            <Mail size={14} />
            <span>info@trdfin.in</span>
          </div>
          <div className="topbar-item">
            <Phone size={14} />
            <span>+91-44-40544100 / 200</span>
          </div>
          <div className="topbar-item hide-mobile">
            <MapPin size={14} />
            <span>Kovilambakkam, Chennai-600129</span>
          </div>
        </div>
        <div className="topbar-right">
          <a href="https://www.linkedin.com/company/trdfin-support-services-pvt-ltd" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect width="4" height="12" x="2" y="9"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a href="https://www.instagram.com/trdfin/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
