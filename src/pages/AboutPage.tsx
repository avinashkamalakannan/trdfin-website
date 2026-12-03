import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');

  const content = {
    mission: {
      heading: "TO EMPOWER BUSINESSES WITH INNOVATIVE SUPPORT SOLUTIONS,",
      text: "DRIVING MEASURABLE GROWTH AND OPERATIONAL EXCELLENCE ACROSS ALL INDUSTRIES WE SERVE."
    },
    vision: {
      heading: "TO BECOME THE GLOBALLY TRUSTED PARTNER FOR ENTERPRISE SUPPORT,",
      text: "TRANSFORMING HOW COMPANIES OPERATE AND SUCCEED IN THE MODERN DIGITAL ERA."
    }
  };

  return (
    <div className="ap-wrapper">
      
      {/* ─── HERO SECTION ───────────────────────────────── */}
      <section className="ap-hero">
        <div className="ap-hero-header">
          <h1>ABOUT <span>US</span></h1>
          <p>We help businesses unlock their full potential through strategy, innovation, and results</p>
        </div>
        
        {/* Horizontal Staggered Masonry Images */}
        <div className="ap-hero-gallery">
          <div className="ap-hg-item hg-text-card">
            <h2>TEAM<br/>WORK</h2>
          </div>
          <div className="ap-hg-item hg-img-1">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" alt="Team meeting" />
          </div>
          <div className="ap-hg-item hg-img-2">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" alt="Brainstorming" />
          </div>
          <div className="ap-hg-item hg-img-3">
            <div className="hg-overlay-text">
              <ArrowUpRight size={20} />
            </div>
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=400&q=80" alt="Phone focus" />
          </div>
          <div className="ap-hg-item hg-img-4">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80" alt="Office desk" />
          </div>
          <div className="ap-hg-item hg-img-5">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" alt="Smiling worker" />
          </div>
        </div>
      </section>

      {/* ─── STORY SECTION (Right-Aligned) ───────────────── */}
      <section className="ap-story-section">
        <div className="ap-container">
          <div className="ap-story-grid">
            
            {/* Left Image (Overlap) */}
            <div className="ap-story-img-col">
              <div className="ap-story-img-wrapper">
                <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=600&q=80" alt="Team high five" />
                <div className="ap-play-btn">
                  <div className="play-triangle"></div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="ap-story-text-col">
              <span className="ap-label">✦ ABOUT US</span>
              <h2 className="ap-section-title">
                HOW YOUR COMPANY STARTED, <span className="text-gray">YOUR JOURNEY, AND MILESTONES.</span>
              </h2>
              
              <div className="ap-story-avatars">
                <div className="ap-avatar-group">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team member" />
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Team member" />
                  <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Team member" />
                </div>
                <ArrowUpRight size={20} className="ap-avatar-arrow" />
              </div>

              <div className="ap-story-desc">
                <h3>FOUNDED WITH A PASSION FOR HELPING BUSINESSES GROW, WE'VE PARTNERED</h3>
                <p>WITH CLIENTS ACROSS INDUSTRIES TO SOLVE REAL CHALLENGES AND ACHIEVE MEASURABLE RESULTS.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── VISION SECTION (Left-Aligned) ────────────────── */}
      <section className="ap-vision-section">
        <div className="ap-container">
          <div className="ap-vision-grid">
            
            {/* Left Text */}
            <div className="ap-vision-text-col">
              <span className="ap-label">✦ OUR MISSION / VISION</span>
              <h2 className="ap-section-title">
                DRIVEN BY <span className="text-gray">PURPOSE, GUIDED BY VISION</span>
              </h2>

              <div className="ap-vision-buttons">
                <button 
                  className={`ap-pill ${activeTab === 'mission' ? 'active' : ''}`}
                  onClick={() => setActiveTab('mission')}
                >
                  Mission
                </button>
                <button 
                  className={`ap-pill ${activeTab === 'vision' ? 'active' : ''}`}
                  onClick={() => setActiveTab('vision')}
                >
                  Vision
                </button>
              </div>

              <div className="ap-vision-desc">
                <h3>{content[activeTab].heading}</h3>
                <p>{content[activeTab].text}</p>
              </div>
            </div>

            {/* Right Images (Bottom Grid) */}
            <div className="ap-vision-bottom-grid">
              <div className="ap-vb-card">
                <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=400&q=80" alt="Guy at laptop" />
              </div>
              <div className="ap-vb-card">
                <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80" alt="Guy on phone" />
              </div>
              <div className="ap-vb-card ap-blue-card">
                <h2>TRDFIN</h2>
                <div className="ap-blue-overlay-icon">
                  <ArrowUpRight size={32} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
