import React, { useEffect, useState, useMemo, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import Footer from './Footer';
import './MarketplaceUI.css';

gsap.registerPlugin(ScrollTrigger);

import imgClient1 from '../assets/clients/image.png';
import imgCopy5 from '../assets/image copy 5.png';
import imgCopy6 from '../assets/image copy 6.png';
import imgCopy7 from '../assets/image copy 7.png';
import imgCopy8 from '../assets/image copy 8.png';
import imgCopy9 from '../assets/image copy 9.png';
import imgCopy10 from '../assets/image copy 10.png';
import heroVideo from '../assets/create_a_video_which_i_will_u.mp4';
import laptopMacbook from '../assets/laptop_macbook.png';
import laptopWindows from '../assets/laptop_windows.png';

const inventoryItems = [
  { id: 1, name: 'MacBook Air M3', cat: 'MacBooks', type: 'Thin & Light Apple Silicon', basePrice: 150, img: laptopMacbook },
  { id: 2, name: 'Dell Precision 5000', cat: 'Windows Laptops', type: 'Windows Workstation', basePrice: 180, img: laptopWindows },
  { id: 3, name: 'MacBook Pro 14"', cat: 'MacBooks', type: 'M3 Pro, 36GB RAM', basePrice: 250, img: laptopMacbook },
  { id: 4, name: 'Surface Laptop Studio', cat: 'Windows Laptops', type: 'Creator Workstation', basePrice: 220, img: laptopWindows },
  { id: 5, name: 'iPad Pro M4', cat: 'Tablets', type: '13" OLED Tablet', basePrice: 120, img: laptopMacbook },
  { id: 6, name: 'ThinkPad X1 Carbon', cat: 'Windows Laptops', type: 'Ultraportable Business', basePrice: 160, img: laptopWindows },
  { id: 7, name: 'Mac Studio M2 Ultra', cat: 'Workstations', type: 'Heavy Compute', basePrice: 450, img: laptopMacbook },
  { id: 8, name: 'ASUS ROG Zephyrus', cat: 'Gaming Laptops', type: 'High Performance', basePrice: 200, img: laptopWindows },
  { id: 9, name: 'MacBook Pro 16" M3 Max', cat: 'MacBooks', type: 'Ultimate Pro Laptop', basePrice: 350, img: laptopMacbook },
  { id: 10, name: 'HP ZBook Fury', cat: 'Windows Laptops', type: 'Mobile Workstation', basePrice: 280, img: laptopWindows },
  { id: 11, name: 'Razer Blade 16', cat: 'Gaming Laptops', type: 'Premium Gaming', basePrice: 260, img: laptopWindows },
  { id: 12, name: 'LG UltraFine 5K', cat: 'Displays', type: 'Pro Display', basePrice: 80, img: laptopWindows },
];

const categories = ['All', 'MacBooks', 'Windows Laptops', 'Workstations', 'Gaming Laptops', 'Tablets', 'Displays'];

export const MarketplaceUI: React.FC = () => {
  const [activeCat, setActiveCat] = useState('All');
  const [sortOrder, setSortOrder] = useState('none');
  const [durations, setDurations] = useState<Record<number, string>>({});
  const [favorites, setFavorites] = useState<Set<string | number>>(new Set());
  const [selectedItemToBook, setSelectedItemToBook] = useState<{name: string, price?: number} | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    
    // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
    const SERVICE_ID = 'service_m88h2hc';
    const TEMPLATE_ID = 'template_vtxwqe9';
    const PUBLIC_KEY = '2S2ZlDBcfcLqjxrQ3';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
      publicKey: PUBLIC_KEY,
    })
      .then(() => {
        setShowSuccess(true);
      })
      .catch((err) => {
        console.error('EmailJS Error:', err);
        alert('EmailJS Error: ' + (err.text || err.message || JSON.stringify(err)));
      });
  };

  const toggleFavorite = (id: string | number) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    // Simple fade in for sections on mount
    gsap.fromTo('.mp-section', 
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    );
  }, []);

  const getPrice = (item: typeof inventoryItems[0], durationType: string) => {
    if (durationType === 'yearly') return Math.floor(item.basePrice * 0.8);
    if (durationType === '6month') return Math.floor(item.basePrice * 0.9);
    return item.basePrice;
  };

  const filteredAndSorted = useMemo(() => {
    let result = inventoryItems.filter(item => activeCat === 'All' || item.cat === activeCat);

    if (sortOrder !== 'none') {
      result = [...result].sort((a, b) => {
        const priceA = getPrice(a, durations[a.id] || 'monthly');
        const priceB = getPrice(b, durations[b.id] || 'monthly');
        return sortOrder === 'low-to-high' ? priceA - priceB : priceB - priceA;
      });
    }

    return result;
  }, [activeCat, sortOrder, durations]);

  const handleDurationChange = (id: number, val: string) => {
    setDurations(prev => ({ ...prev, [id]: val }));
  };

  return (
    <div className="marketplace-wrapper">
      
      {/* SECTION 1: HERO */}
      <section className="mp-hero-fullscreen">
        <video src={heroVideo} autoPlay loop muted playsInline className="mp-hero-bg-vid" />
        <div className="mp-hero-overlay"></div>
        <div className="mp-hero-content">
          <h1>Rent Premium Tech.<br/>Instantly.</h1>
          <p>Access high-end laptops, workstations, and displays from verified enterprise vendors. Delivered to your office securely and instantly.</p>
          <button className="mp-btn-primary">Browse Laptops</button>
        </div>
      </section>

      {/* SECTION 2: FEATURED WIDE CARDS */}
      <section className="mp-section mp-featured-wide">
        <div className="mp-wide-card">
          <img src={laptopMacbook} alt="MacBook Pro" />
          <div className="mp-wide-card-text">
            <h3>MacBook Pro M3 Max</h3>
            <p>Unmatched performance for heavy rendering, coding, and production.</p>
            <span className="mp-link" onClick={() => setSelectedItemToBook({ name: 'MacBook Pro M3 Max' })} style={{ cursor: 'pointer' }}>Rent Now →</span>
          </div>
        </div>
        <div className="mp-wide-card">
          <img src={laptopWindows} alt="Dell XPS" />
          <div className="mp-wide-card-text">
            <h3>Dell XPS 17 OLED</h3>
            <p>The ultimate Windows workstation for creatives and engineers.</p>
            <span className="mp-link" onClick={() => setSelectedItemToBook({ name: 'Dell XPS 17 OLED' })} style={{ cursor: 'pointer' }}>Rent Now →</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: GRID + SIDEBAR */}
      <section className="mp-section mp-grid-sidebar-layout">
        <div className="mp-main-grid">
          <h2 className="mp-section-title">Top Categories</h2>
          <div className="mp-2x2-grid">
            <div className="mp-square-card" onClick={() => { setActiveCat('MacBooks'); document.getElementById('all-inventory')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <span className="mp-badge">Featured</span>
              <h4>MacBooks</h4>
              <img src={laptopMacbook} alt="MacBooks" />
            </div>
            <div className="mp-square-card" onClick={() => { setActiveCat('Windows Laptops'); document.getElementById('all-inventory')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <span className="mp-badge">Trending</span>
              <h4>Windows Laptops</h4>
              <img src={laptopWindows} alt="Windows Laptops" />
            </div>
            <div className="mp-square-card" onClick={() => { setActiveCat('Workstations'); document.getElementById('all-inventory')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <span className="mp-badge">New</span>
              <h4>Workstations</h4>
              <img src={laptopMacbook} alt="Workstations" />
            </div>
            <div className="mp-square-card" onClick={() => { setActiveCat('Displays'); document.getElementById('all-inventory')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <span className="mp-badge">Popular</span>
              <h4>Displays</h4>
              <img src={laptopWindows} alt="Displays" />
            </div>
          </div>
        </div>

        <aside className="mp-sidebar">
          <h3>Top Rated Items</h3>
          <ul className="mp-sidebar-list">
            <li>
              <img src={laptopMacbook} alt="Item" />
              <div>
                <h5>MacBook Air M2</h5>
                <p>$130/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopWindows} alt="Item" />
              <div>
                <h5>ThinkPad X1 Carbon</h5>
                <p>$160/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopMacbook} alt="Item" />
              <div>
                <h5>Apple Studio Display</h5>
                <p>$80/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopWindows} alt="Item" />
              <div>
                <h5>Logitech MX Master 3S</h5>
                <p>$15/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopMacbook} alt="Item" />
              <div>
                <h5>MacBook Pro 16" M2</h5>
                <p>$220/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopWindows} alt="Item" />
              <div>
                <h5>Razer Blade 15</h5>
                <p>$190/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopWindows} alt="Item" />
              <div>
                <h5>Dell XPS 15</h5>
                <p>$150/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopWindows} alt="Item" />
              <div>
                <h5>HP Spectre x360</h5>
                <p>$140/mo</p>
              </div>
            </li>
            <li>
              <img src={laptopWindows} alt="Item" />
              <div>
                <h5>LG Gram 17</h5>
                <p>$135/mo</p>
              </div>
            </li>
          </ul>
        </aside>
      </section>

      {/* SECTION 4: NEW ARRIVALS */}
      <section className="mp-section mp-new-arrivals">
        <div className="mp-arrivals-main">
          <h2 className="mp-section-title">New Arrivals</h2>
          <div className="mp-arrivals-grid">
            <div className="mp-portrait-card">
              <img src={laptopWindows} alt="Product" />
              <div className="mp-pcard-info">
                <h4>Surface Laptop Studio</h4>
                <p>Creator Workstation</p>
                <div className="mp-pcard-footer">
                  <span>$220/mo</span>
                  <button className="mp-icon-btn" onClick={() => toggleFavorite('new-1')} style={{ color: favorites.has('new-1') ? '#ef4444' : undefined }}>
                    {favorites.has('new-1') ? '♥' : '♡'}
                  </button>
                </div>
              </div>
            </div>
            <div className="mp-portrait-card">
              <img src={laptopMacbook} alt="Product" />
              <div className="mp-pcard-info">
                <h4>iPad Pro M4</h4>
                <p>13" OLED Tablet</p>
                <div className="mp-pcard-footer">
                  <span>$120/mo</span>
                  <button className="mp-icon-btn" onClick={() => toggleFavorite('new-2')} style={{ color: favorites.has('new-2') ? '#ef4444' : undefined }}>
                    {favorites.has('new-2') ? '♥' : '♡'}
                  </button>
                </div>
              </div>
            </div>
            <div className="mp-portrait-card">
              <img src={laptopMacbook} alt="Product" />
              <div className="mp-pcard-info">
                <h4>MacBook Pro 14"</h4>
                <p>M3 Pro, 36GB RAM</p>
                <div className="mp-pcard-footer">
                  <span>$250/mo</span>
                  <button className="mp-icon-btn" onClick={() => toggleFavorite('new-3')} style={{ color: favorites.has('new-3') ? '#ef4444' : undefined }}>
                    {favorites.has('new-3') ? '♥' : '♡'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mp-highlight-card">
          <img src={laptopMacbook} alt="Highlight" />
          <div className="mp-highlight-info">
            <h3>Staff Pick</h3>
            <p>The new Mac Studio M2 Ultra is now available for heavy compute workflows.</p>
            <div className="mp-pagination">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ALL INVENTORY */}
      <section className="mp-section mp-all-inventory" id="all-inventory">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
          <h2 className="mp-section-title" style={{ marginBottom: 0 }}>All Available Rentals</h2>
          
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
              style={{
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                background: '#fff',
                fontSize: '0.95rem',
                color: '#0f172a',
                outline: 'none',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              <option value="none">Sort: Featured</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '20px', marginBottom: '20px', scrollbarWidth: 'none' }}>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCat(cat)}
              style={{
                padding: '8px 20px',
                borderRadius: '99px',
                border: cat === activeCat ? '1px solid #063994' : '1px solid #e2e8f0',
                background: cat === activeCat ? '#063994' : '#fff',
                color: cat === activeCat ? '#fff' : '#64748b',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mp-inventory-grid">
          {filteredAndSorted.map((item) => {
            const currentDur = durations[item.id] || 'monthly';
            const price = getPrice(item, currentDur);
            
            return (
              <div key={item.id} className="mp-portrait-card">
                <img src={item.img} alt={item.name} />
                <div className="mp-pcard-info">
                  <h4>{item.name}</h4>
                  <p>{item.type}</p>
                  <div className="mp-pcard-footer" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.2rem' }}>${price}/mo</span>
                      <select 
                        value={currentDur}
                        onChange={(e) => handleDurationChange(item.id, e.target.value)}
                        style={{
                          fontSize: '0.8rem',
                          padding: '6px 8px',
                          borderRadius: '6px',
                          border: '1px solid #e2e8f0',
                          background: '#f8fafc',
                          color: '#0f172a',
                          outline: 'none',
                          cursor: 'pointer',
                          fontWeight: 700
                        }}
                      >
                        <option value="monthly">Monthly</option>
                        <option value="6month">6 Months</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mp-link" onClick={() => setSelectedItemToBook({ name: item.name, price })} style={{ fontSize: '0.75rem', cursor: 'pointer' }}>RENT NOW →</span>
                      <button className="mp-icon-btn" onClick={() => toggleFavorite(item.id)} style={{ color: favorites.has(item.id) ? '#ef4444' : undefined }}>
                        {favorites.has(item.id) ? '♥' : '♡'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {filteredAndSorted.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px', color: '#64748b', fontSize: '1.2rem' }}>
              No laptops found for this category.
            </div>
          )}
        </div>
      </section>

      {/* BOOKING MODAL */}
      {selectedItemToBook && (
        <div className="mp-booking-modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div className="mp-booking-modal" style={{
            background: 'white', padding: '40px', borderRadius: '16px',
            width: '100%', maxWidth: '500px', position: 'relative',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <button 
              onClick={() => { setSelectedItemToBook(null); setShowSuccess(false); }}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}
            >
              ×
            </button>
            
            {showSuccess ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ width: '64px', height: '64px', backgroundColor: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px', color: '#0f172a' }}>Request Sent!</h3>
                <p style={{ color: '#64748b', marginBottom: '24px' }}>We'll get back to you shortly with availability for the {selectedItemToBook.name}.</p>
                <button 
                  onClick={() => { setSelectedItemToBook(null); setShowSuccess(false); }}
                  style={{ padding: '12px 24px', backgroundColor: '#063994', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '20px', color: '#0f172a' }}>
                  Request to Rent
                </h3>
                <form 
                  ref={formRef}
                  onSubmit={sendEmail} 
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Full Name</label>
                    <input required name="user_name" type="text" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none' }} placeholder="John Doe" />
                  </div>
                  
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Contact No</label>
                      <input required name="contact_no" type="tel" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none' }} placeholder="+1 (555) 000-0000" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Email</label>
                      <input required name="user_email" type="email" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none' }} placeholder="john@company.com" />
                    </div>
                  </div>
                  
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Laptop Brand / Model</label>
                    <input required name="laptop_brand" type="text" readOnly value={selectedItemToBook.name} style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none', backgroundColor: '#f8fafc', color: '#64748b' }} />
                  </div>
                  
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Rental Duration</label>
                      <select required name="rental_duration" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none', backgroundColor: '#fff' }}>
                        <option value="">Select duration</option>
                        <option value="1 Month">1 Month</option>
                        <option value="6 Months">6 Months</option>
                        <option value="1 Year">1 Year</option>
                      </select>
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>Budget</label>
                      <select required name="budget" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none', backgroundColor: '#fff' }}>
                        <option value="">Select budget range</option>
                        <option value="Under $50/mo">Under $50/mo</option>
                        <option value="$50 - $100/mo">$50 - $100/mo</option>
                        <option value="$100 - $200/mo">$100 - $200/mo</option>
                        <option value="$200+/mo">$200+/mo</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" style={{ marginTop: '10px', width: '100%', padding: '14px', backgroundColor: '#063994', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer' }}>
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
