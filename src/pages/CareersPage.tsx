import React, { useState, useLayoutEffect, useEffect } from 'react';
import { Search, Briefcase, UserPlus, HeartHandshake, LineChart, Stethoscope, Users, Building, Laptop, Heart, Megaphone, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import './CareersPage.css';

const jobsData = [
  { id: 1, dept: 'Finance', title: 'Financial Analyst', loc: 'San Diego, CA', type: 'Temporary', time: '1 year ago', salary: '$100k/y', company: 'Brivona', icon: Briefcase, accentColor: 'blue' },
  { id: 2, dept: 'Software Engineering', title: 'Fullstack Web Developer', loc: 'San Francisco, CA', type: 'Contract', time: '2 years ago', salary: '$120k/y', company: 'Syscraft', icon: Laptop, accentColor: 'pink' },
  { id: 3, dept: 'Human Resources', title: 'Human Resources Coordinator', loc: 'Los Angeles, CA', type: 'Internship', time: '4 years ago', salary: '$70k/y', company: 'Batata.', icon: Users, accentColor: 'yellow' },
  { id: 4, dept: 'Business Development', title: 'Technical Writer', loc: 'Los Angeles, CA', type: 'Full Time', time: '1 month ago', salary: '$80k/y', company: 'Trafgar.io', icon: Building, accentColor: 'blue' },
  { id: 5, dept: 'Software Engineering', title: 'Javascript Developer', loc: 'San Francisco, CA', type: 'Full Time', time: '2 months ago', salary: '$110k/y', company: 'Syscraft', icon: Laptop, accentColor: 'pink' },
  { id: 6, dept: 'Customer Service', title: 'Technical Support Engineer', loc: 'San Diego, CA', type: 'Full Time', time: '6 months ago', salary: '$75k/y', company: 'Bramanto Studio', icon: HeartHandshake, accentColor: 'yellow' },
  { id: 7, dept: 'Project Management', title: 'Software Engineering Team Leader', loc: 'Los Angeles, CA', type: 'Full Time', time: '1 year ago', salary: '$150k/y', company: 'Castadiva', icon: Users, accentColor: 'blue' },
  { id: 8, dept: 'Marketing & Communication', title: 'Senior Editor', loc: 'San Francisco, CA', type: 'Full Time', time: '2 years ago', salary: '$90k/y', company: 'Inlane Studio', icon: Briefcase, accentColor: 'pink' },
];

const categoriesData = [
  { name: 'Business Development', openings: 1, icon: Building },
  { name: 'Construction', openings: 0, icon: HeartHandshake },
  { name: 'Customer Service', openings: 1, icon: UserPlus },
  { name: 'Finance', openings: 1, icon: LineChart },
  { name: 'Healthcare', openings: 0, icon: Stethoscope },
  { name: 'Human Resources', openings: 1, icon: Users },
];

const popularSearches = ['Designer', 'Writer', 'Team Leader', 'Senior', 'Web Developer'];

const heroImages = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
];

const CareersPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentImageIdx((prev) => (prev + 1) % heroImages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isHovered]);

  useLayoutEffect(() => {
    // Force scroll to top on every render/hot-reload to ensure proper alignment viewing
    window.scrollTo(0, 0);
  }, []);

  const handlePopularSearch = (term: string) => {
    setSearchQuery(term);
    document.getElementById('job-listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredJobs = jobsData.filter(job => {
    const query = searchQuery.toLowerCase();
    const matchQuery = job.title.toLowerCase().includes(query) || 
                       job.dept.toLowerCase().includes(query) ||
                       job.company.toLowerCase().includes(query);
    const matchLocation = locationFilter === '' || job.loc.includes(locationFilter);
    return matchQuery && matchLocation;
  });

  return (
    <div className="careers-wrapper">
      
      {/* ─── HERO SECTION ───────────────────────────────── */}
      <section className="careers-hero">
        <div className="careers-hero-container">
          
          {/* Left Content */}
          <div className="careers-hero-left">
            <h1>Find the perfect<br/>job for you</h1>
            <p>Search your career opportunity through 12,800 jobs</p>
            
            <div className="careers-search-bar">
              <input 
                type="text" 
                placeholder="Job Title or Keyword" 
                className="careers-search-input" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    document.getElementById('job-listings')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              />
              <div className="careers-search-divider"></div>
              <select 
                className="careers-search-select"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <option value="">All Locations</option>
                <option value="San Diego">San Diego, CA</option>
                <option value="San Francisco">San Francisco, CA</option>
                <option value="Los Angeles">Los Angeles, CA</option>
              </select>
              <button 
                className="careers-search-btn"
                onClick={() => {
                  document.getElementById('job-listings')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Search size={18} />
              </button>
            </div>

            <div className="careers-popular-searches">
              <span>Popular Searches:</span>
              <div className="careers-tags">
                {popularSearches.map(term => (
                  <span 
                    key={term} 
                    className="careers-tag" 
                    onClick={() => handlePopularSearch(term)}
                    style={{ cursor: 'pointer' }}
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visuals */}
          <div className="careers-hero-right">
            <div 
              className="careers-hr-graphics"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              
              <div className="careers-diag-stack">
                {heroImages.map((src, i) => {
                  let positionClass = '';
                  if (i === currentImageIdx) {
                    positionClass = 'card-active';
                  } else if (i === (currentImageIdx - 1 + heroImages.length) % heroImages.length) {
                    positionClass = 'card-prev';
                  } else {
                    positionClass = 'card-next';
                  }

                  return (
                    <div key={i} className={`careers-diag-card ${positionClass}`}>
                      <img src={src} alt={`Professional environment ${i + 1}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── RECOMMENDED JOBS SECTION ───────────────────── */}
      <section id="job-listings" className="careers-recommended-section">
        <div className="careers-container">
          
          <div className="careers-rec-header">
            <div className="careers-rec-title-area">
              <h2>Recommended Jobs</h2>
              <p>Explore Suggested job searches</p>
            </div>
          </div>

          <div className="careers-rec-layout">
            
            {/* Left Column: Categories Sidebar */}
            <div className="careers-rec-sidebar">
              <div className="careers-sidebar-header">
                <h3>Jobs Categories</h3>
              </div>
              <div className="careers-sidebar-list">
                {categoriesData.map((cat, idx) => {
                  const Icon = cat.icon;
                  return (
                    <div 
                      key={idx} 
                      className={`careers-sidebar-item ${searchQuery === cat.name ? 'active' : ''}`}
                      onClick={() => handlePopularSearch(cat.name)}
                    >
                      <div className="careers-si-left">
                        <Icon size={20} className="careers-si-icon" />
                        <span className="careers-si-name">{cat.name}</span>
                      </div>
                      <span className="careers-si-count">{cat.openings} Opening{cat.openings !== 1 ? 's' : ''}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Job Cards */}
            <div className="careers-rec-main">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => {
                  const Icon = job.icon;
                  return (
                    <div key={job.id} className={`careers-rec-job-card theme-${job.accentColor}`}>
                      <div className="careers-rjc-top">
                        <div className="careers-rjc-icon-box">
                          <Megaphone size={20} />
                        </div>
                        <div className="careers-rjc-meta">
                          <span>Type: <strong>{job.type}</strong></span>
                          <span>Time: <strong>{job.time}</strong></span>
                        </div>
                        <button className="careers-rjc-save"><Heart size={20} /></button>
                      </div>
                      
                      <div className="careers-rjc-middle">
                        <h3>{job.title}</h3>
                        <p>{job.salary}</p>
                      </div>

                      <div className="careers-rjc-bottom">
                        <div className="careers-rjc-tags">
                          <span className="careers-rjc-tag">
                            <MapPin size={16} /> {job.loc}
                          </span>
                          <span className="careers-rjc-divider">|</span>
                          <span className="careers-rjc-tag">
                            <Icon size={16} /> {job.dept}
                          </span>
                        </div>
                        <button className="careers-rjc-apply">Apply Now</button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="careers-no-results" style={{ textAlign: 'center', padding: '4rem 0' }}>
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>No jobs found</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search criteria or location filter.</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setLocationFilter(''); }}
                    style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default CareersPage;
