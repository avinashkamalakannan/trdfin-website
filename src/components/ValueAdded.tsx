import React from 'react';
import { Shield, MonitorSmartphone, Gift } from 'lucide-react';
import './ValueAdded.css';

const ValueAdded: React.FC = () => {
  return (
    <section className="value-added">
      <div className="va-container">
        <div className="va-header">
          <h2>Beyond Hiring – <span className="text-gradient">Value-Added Services</span></h2>
        </div>
        
        <div className="va-grid">
          <div className="va-card glass">
            <Shield size={40} className="va-icon" />
            <h3>Digital Background Verification</h3>
            <p>Comprehensive checks including KYC, HR Compliance, and Indian Digital Locker integration to ensure secure hiring.</p>
          </div>
          
          <div className="va-card glass">
            <MonitorSmartphone size={40} className="va-icon" />
            <h3>Employee Productivity Tools</h3>
            <p>Live tracking, idle time monitoring, screen capture, and attendance logs to boost engagement and transparency.</p>
            <div className="va-result">
              <strong>RESULT:</strong> Improved team performance and retention.
            </div>
          </div>
        </div>

        <div className="referral-banner">
          <div className="rb-icon">
            <Gift size={40} />
          </div>
          <div className="rb-content">
            <h3>Want to Refer a Company?</h3>
            <p>Earn <strong>10% commission</strong> for referring companies needing Recruitment, BGV, Bulk Hiring, or Monitoring Tools.</p>
            <span className="rb-note">* Paid after successful invoice clearance.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueAdded;
