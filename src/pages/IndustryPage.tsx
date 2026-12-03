import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Blocks, ShieldAlert, Map, Cloud, BarChart3, ArrowRight, CheckCircle2,
  AlertCircle, Mail, Building2, User, Send
} from 'lucide-react';
import './IndustryPage.css';
import consultantBanner from '../assets/consultant_banner.png';
import industryCloud from '../assets/industry_cloud.png';

// Import client logos
import delusciaLogo from '../assets/clients/Deluscia.png';
import nexusLogo from '../assets/clients/Nexus.png';
import bfcLogo from '../assets/clients/bfc.png';
import consulvenLogo from '../assets/clients/consulven.png';
import eebedcsLogo from '../assets/clients/eebedcs.png';
import elslegalLogo from '../assets/clients/elslegal.svg';
import fastapizzaLogo from '../assets/clients/fastapizza.png';
import linkworldLogo from '../assets/clients/linkworld.png';
import qqwLogo from '../assets/clients/qqw.png';
import synergistLogo from '../assets/clients/synergist.png';
import hbdLogo from '../assets/clients/hbd.jpg';

const clientLogos = [
  { src: delusciaLogo, name: 'Deluscia' },
  { src: nexusLogo, name: 'Nexus' },
  { src: bfcLogo, name: 'BFC' },
  { src: consulvenLogo, name: 'Consulven' },
  { src: eebedcsLogo, name: 'EEBEDCS' },
  { src: elslegalLogo, name: 'ELS Legal' },
  { src: fastapizzaLogo, name: 'Fast A Pizza' },
  { src: linkworldLogo, name: 'Linkworld' },
  { src: qqwLogo, name: 'QQW' },
  { src: synergistLogo, name: 'Synergist' },
  { src: hbdLogo, name: 'HBD' }
];

gsap.registerPlugin(ScrollTrigger);

interface IndustryDetail {
  id: string;
  title: string;
  tag: string;
  icon: React.ReactNode;
  metricNum: string;
  metricLabel: string;
  metricSecNum: string;
  metricSecLabel: string;
  pains: string[];
  solutions: string[];
  caseStudy: string;
  ctaText: string;
}

const IndustryPage: React.FC = () => {
  // Active industry in the solution matrix
  const [activeTab, setActiveTab] = useState<string>('software');

  // ROI Calculator states
  const [calcIndustry, setCalcIndustry] = useState<string>('cloud');
  const [calcSpend, setCalcSpend] = useState<number>(150000);
  const [calcTeam, setCalcTeam] = useState<number>(25);
  const [calcEmail, setCalcEmail] = useState<string>('');
  const [calcCompany, setCalcCompany] = useState<string>('');
  const [calcSubmitted, setCalcSubmitted] = useState<boolean>(false);
  const [calcSubmitting, setCalcSubmitting] = useState<boolean>(false);

  // Consultation booking form states
  const [formName, setFormName] = useState<string>('');
  const [formEmail, setFormEmail] = useState<string>('');
  const [formCompany, setFormCompany] = useState<string>('');
  const [formIndustry, setFormIndustry] = useState<string>('Cloud Architecture');
  const [formMsg, setFormMsg] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);

  // Refs for animations
  const pageRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const calcRef = useRef<HTMLDivElement>(null);
  const consultRef = useRef<HTMLDivElement>(null);

  // Industry Matrix static data
  const industries: IndustryDetail[] = [
    {
      id: 'software',
      title: 'Software Implementation',
      tag: '01 / Deployment',
      icon: <Blocks size={20} />,
      metricNum: '99.9%',
      metricLabel: 'Migration Success Rate',
      metricSecNum: '40%',
      metricSecLabel: 'Faster Launch Velocity',
      pains: [
        'Unintegrated tools creating operational silos',
        'Legacy data formatting issues & migration errors',
        'High staff resistance due to training gaps'
      ],
      solutions: [
        'Robust middleware & API integration pipelines',
        'Automated ETL pipelines with validation layers',
        'Comprehensive post-launch onboarding programs'
      ],
      caseStudy: 'Engineered custom CRM/ERP synchronization for a mid-market logistics fleet, successfully unifying operations without a single hour of pipeline downtime.',
      ctaText: 'Request Integration Blueprint'
    },
    {
      id: 'security',
      title: 'Cybersecurity Consulting',
      tag: '02 / Protection',
      icon: <ShieldAlert size={20} />,
      metricNum: '100%',
      metricLabel: 'Breach Protection Standard',
      metricSecNum: 'SOC 2',
      metricSecLabel: 'Compliance Accelerator',
      pains: [
        'Increasing ransomware & phishing threats',
        'Vague access controls & dynamic attack vectors',
        'Fear of failing regulatory security audits'
      ],
      solutions: [
        'Zero-trust structural network policies',
        '24/7 security auditing & threat scanning tools',
        'Rapid compliance blueprint generation'
      ],
      caseStudy: 'Hardened network architecture and designed key access controls for an emerging fintech product, clearing security protocols for compliance within 45 days.',
      ctaText: 'Schedule Security Audit'
    },
    {
      id: 'strategy',
      title: 'IT Strategy & Planning',
      tag: '03 / Management',
      icon: <Map size={20} />,
      metricNum: '3.2x',
      metricLabel: 'Average Return on IT Spend',
      metricSecNum: '$1.2M',
      metricSecLabel: 'Saved in Stack Optimization',
      pains: [
        'Fragmented tool licensing inflating TCO',
        'Outdated hardware holding back team output',
        'IT spending disconnected from business objectives'
      ],
      solutions: [
        'Full software inventory & redundancy pruning',
        'Comprehensive 5-year technology growth roadmaps',
        'Strategic allocation of infrastructure investments'
      ],
      caseStudy: 'Conducted a deep tech stack optimization for a global manufacturing brand, consolidating SaaS licenses to redirect capital to cloud automation.',
      ctaText: 'Request IT Audit'
    },
    {
      id: 'cloud',
      title: 'Cloud Consulting',
      tag: '04 / Elasticity',
      icon: <Cloud size={20} />,
      metricNum: '45%',
      metricLabel: 'Infrastructure Savings',
      metricSecNum: '99.99%',
      metricSecLabel: 'Guaranteed System Uptime',
      pains: [
        'Unpredictable server bill spikes on demand',
        'Slow database queries hurting conversion',
        'Vulnerability to sudden server crashes'
      ],
      solutions: [
        'Serverless refactoring & resource auto-throttling',
        'Multi-region database read/write replicas',
        'Automated cost monitoring and capping alerts'
      ],
      caseStudy: 'Migrated a premium e-commerce marketplace from on-prem to AWS, boosting concurrent page throughput to 50k users/minute while slashing monthly fees.',
      ctaText: 'Get Cloud Cost Review'
    },
    {
      id: 'analytics',
      title: 'Data Analytics Consulting',
      tag: '05 / Intelligence',
      icon: <BarChart3 size={20} />,
      metricNum: '14x',
      metricLabel: 'Faster Report Assembly',
      metricSecNum: '18%',
      metricSecLabel: 'Boost in Pipeline Sales',
      pains: [
        'Siloed user logs scattered across databases',
        'Hours wasted copying data to spreadsheets manually',
        'Inability to trace the user journey accurately'
      ],
      solutions: [
        'Centralized cloud data warehouse setups (Snowflake)',
        'Automated dbt modeling and analytics layers',
        'High-performance Looker / PowerBI executive views'
      ],
      caseStudy: 'Aggregated client interaction records for a major regional bank, establishing automated analytics dashboards that instantly highlighted churn bottlenecks.',
      ctaText: 'Request Analytics Blueprint'
    }
  ];


  // ROI Calculations
  const calculateROI = () => {
    let savings = 0;
    let metricText = '';
    let metricSec = '';

    switch (calcIndustry) {
      case 'software':
        savings = (calcSpend * 0.16) + (calcTeam * 3500);
        metricText = '40% shorter development cycles';
        metricSec = 'Deployment speed optimized';
        break;
      case 'security':
        savings = (calcSpend * 0.12) + (calcTeam * 1200);
        metricText = '0 breaches post-launch';
        metricSec = 'Avoids typical $350k breach penalty';
        break;
      case 'strategy':
        savings = calcSpend * 0.22;
        metricText = '3.2x software asset ROI';
        metricSec = 'Tool redundancy resolved';
        break;
      case 'cloud':
        savings = calcSpend * 0.38;
        metricText = '45% server overhead savings';
        metricSec = '99.99% high-availability setup';
        break;
      case 'analytics':
        savings = (calcSpend * 0.14) + (calcTeam * 5500);
        metricText = '14x faster data querying';
        metricSec = 'Automated executive reporting';
        break;
      default:
        savings = 50000;
        metricText = 'Highly optimized workflow';
        metricSec = 'Increased team capacity';
    }

    return { savings, metricText, metricSec };
  };

  const { savings, metricText, metricSec } = calculateROI();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animations
      const tlHero = gsap.timeline();
      tlHero.fromTo(
        heroTextRef.current ? heroTextRef.current.children : [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
      );

      tlHero.fromTo(
        heroVisualRef.current ? heroVisualRef.current.children : [],
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
        '-=0.5'
      );

      // Section triggers
      gsap.fromTo(
        matrixRef.current ? matrixRef.current.querySelector('.ind-section-header') : null,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: matrixRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(
        matrixRef.current ? matrixRef.current.querySelector('.ind-matrix-layout') : null,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          scrollTrigger: {
            trigger: matrixRef.current ? matrixRef.current.querySelector('.ind-matrix-layout') : null,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Scrollspy active tab triggers for vertical scroll pinning
      industries.forEach((item) => {
        ScrollTrigger.create({
          trigger: `#panel-${item.id}`,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveTab(item.id),
          onEnterBack: () => setActiveTab(item.id)
        });
      });

      gsap.fromTo(
        calcRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          scrollTrigger: {
            trigger: calcRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(
        consultRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          scrollTrigger: {
            trigger: consultRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToPanel = (id: string) => {
    const el = document.getElementById(`panel-${id}`);
    if (el) {
      const offset = 125; // accounts for top navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveTab(id);
    }
  };

  const handleCalcSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calcEmail || !calcCompany) return;
    setCalcSubmitting(true);
    setTimeout(() => {
      setCalcSubmitting(false);
      setCalcSubmitted(true);
    }, 1200);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formCompany) return;
    setFormSubmitting(true);
    setTimeout(() => {
      setFormSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  return (
    <div className="ind-page-scope" ref={pageRef}>
      {/* Background Glowing Orbs */}
      <div className="ind-bg-glow ind-bg-glow-1"></div>
      <div className="ind-bg-glow ind-bg-glow-2"></div>
      <div className="ind-bg-glow ind-bg-glow-3"></div>

      {/* 1. HERO SECTION */}
      <section className="ind-hero-section">
        <div className="ind-section-container">

          {/* Split Header Row */}
          <div className="ind-hero-header-split" ref={heroTextRef}>
            <div className="ind-hero-left-col">
              <h1>
                You Deserve Absolute Reliability.<br />
                <span className="ind-gradient-text">Performance Starts with Us.</span>
              </h1>
            </div>

            <div className="ind-hero-right-col">
              <p>
                We offer results-driven, personalized technical consulting and infrastructure engineering to help you scale your business safely.
              </p>
              <div className="ind-hero-ctas">
                <a href="#booking" className="ind-btn ind-btn-primary">
                  Start your free audit
                </a>
                <a href="#domains" className="ind-btn ind-btn-secondary">
                  Learn More
                </a>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="ind-hero-cards-grid" ref={heroVisualRef}>

            {/* Card 1: Results Info & Social Proof */}
            <div className="ind-hero-card">
              <div className="ind-hero-card-left">
                <div className="ind-card-left-header">
                  <h3>You Deserve Results</h3>
                  <p>We deliver powerful, custom technical solutions designed around your operations.</p>
                </div>

                <a href="#booking" className="ind-card-play-link">
                  <span className="ind-play-button">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                    </svg>
                  </span>
                  How we consult
                </a>

                <div className="ind-card-avatars-row">
                  <div className="ind-avatar-stack">
                    <span className="ind-avatar-circle circle-1">TF</span>
                    <span className="ind-avatar-circle circle-2">AWS</span>
                    <span className="ind-avatar-circle circle-3">MS</span>
                  </div>
                  <span className="ind-avatar-text">50+ Enterprises scaled with TRDFIN</span>
                </div>
              </div>
            </div>

            {/* Card 2: Strategic Consulting Cover Image */}
            <div className="ind-hero-card">
              <div className="ind-hero-card-img-wrap">
                <img src={consultantBanner} alt="Strategic Consulting" className="ind-hero-card-img" />
              </div>
            </div>

            {/* Card 3: Cloud Consulting & Tag Overlays */}
            <div className="ind-hero-card">
              <div className="ind-hero-card-img-wrap">
                <img src={industryCloud} alt="Cloud Architecture" className="ind-hero-card-img" />
                <div className="ind-hero-card-pills-overlay">
                  <span className="ind-hero-pill-badge">Cloud Elasticity</span>
                  <span className="ind-hero-pill-badge">Zero-Trust</span>
                  <span className="ind-hero-pill-badge">Data Integrity</span>
                  <span className="ind-hero-pill-badge">BI & Analytics</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. INFINITE PARTNER TRUST MARQUEE */}
      <section className="ind-brand-marquee-section">
        <div className="ind-marquee-wrapper">
          <div className="ind-marquee-title">Trusted By Industry Leaders Worldwide</div>
          <div className="ind-marquee-track">
            {/* Repeated three times for seamless marquee loop across wide viewports */}
            {[1, 2, 3].map((loopIdx) => (
              <React.Fragment key={loopIdx}>
                {clientLogos.map((client, idx) => (
                  <div key={`${loopIdx}-${idx}`} className="ind-marquee-item">
                    <img src={client.src} alt={`${client.name} Logo`} className={`ind-marquee-logo ${client.name.toLowerCase().replace(/\s+/g, '')}`} />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INDUSTRY SOLUTIONS MATRIX */}
      <section className="ind-matrix-section" id="domains" ref={matrixRef}>
        <div className="ind-section-container">
          <div className="ind-section-header">
            <h2>Proven Architectural Domains</h2>
            <p>We execute deep-tier engineering adjustments across five critical technological disciplines.</p>
          </div>

          <div className="ind-matrix-layout">

            {/* Left Tabs Selection */}
            <div className="ind-matrix-tabs">
              {industries.map((item) => (
                <button
                  key={item.id}
                  className={`ind-matrix-tab-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => scrollToPanel(item.id)}
                >
                  <div className="ind-tab-icon-box">
                    {item.icon}
                  </div>
                  <div className="ind-tab-btn-content">
                    <span className="ind-tab-btn-title">{item.title}</span>
                    <span className="ind-tab-btn-tag">{item.tag}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Stacked Panels for vertical scroll spy pinning */}
            <div className="ind-matrix-panels-col">
              {industries.map((item) => (
                <div
                  key={item.id}
                  id={`panel-${item.id}`}
                  className="ind-matrix-panel"
                >
                  <div className="ind-panel-header">
                    <span className="ind-panel-eyebrow">{item.tag}</span>
                    <div className="ind-panel-title-row">
                      <h3>{item.title}</h3>
                    </div>
                  </div>

                  {/* Stat Cards */}
                  <div className="ind-panel-metrics">
                    <div className="ind-metric-stat-card">
                      <div className="ind-metric-stat-num">{item.metricNum}</div>
                      <div className="ind-metric-stat-desc">{item.metricLabel}</div>
                    </div>
                    <div className="ind-metric-stat-card">
                      <div className="ind-metric-stat-num">{item.metricSecNum}</div>
                      <div className="ind-metric-stat-desc">{item.metricSecLabel}</div>
                    </div>
                  </div>

                  {/* Lists */}
                  <div className="ind-panel-details-grid">
                    <div className="ind-detail-col">
                      <h4>Common Friction Points</h4>
                      <ul className="ind-detail-list pain">
                        {item.pains.map((p, idx) => (
                          <li key={idx}>
                            <AlertCircle size={15} />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="ind-detail-col">
                      <h4>Our Resolution Engine</h4>
                      <ul className="ind-detail-list sol">
                        {item.solutions.map((s, idx) => (
                          <li key={idx}>
                            <CheckCircle2 size={15} />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Mini Case Study Case Quote */}
                  <div className="ind-panel-case-study">
                    <span className="ind-case-study-label">Realized Success Case Study</span>
                    <p className="ind-case-study-text">
                      "{item.caseStudy}"
                    </p>
                  </div>

                  {/* Matrix Panel Actions */}
                  <div className="ind-panel-cta-row">
                    <a href="#booking" className="ind-btn ind-btn-primary" style={{ padding: '0.75rem 1.6rem', fontSize: '0.88rem' }}>
                      {item.ctaText} <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 4. ROI CALCULATOR / VALUE ESTIMATOR SECTION */}
      <section className="ind-calculator-section" id="calculator" ref={calcRef}>
        <div className="ind-section-container">
          <div className="ind-calc-card">

            {/* Calculator Inputs Left */}
            <div className="ind-calc-inputs">
              <div className="ind-calc-title-box">
                <h3>ROI & Efficiency Estimator</h3>
                <p>Select your targeted discipline and team scale to estimate direct structural savings.</p>
              </div>

              {/* Dropdown Industry */}
              <div className="ind-calc-group">
                <div className="ind-calc-label-row">
                  <label htmlFor="calc-domain">Focus Domain</label>
                </div>
                <select
                  id="calc-domain"
                  className="ind-calc-select"
                  value={calcIndustry}
                  onChange={(e) => setCalcIndustry(e.target.value)}
                >
                  <option value="cloud">Cloud Cost Architecture</option>
                  <option value="security">Cybersecurity Implementation</option>
                  <option value="software">Core Software Engineering</option>
                  <option value="strategy">Strategic Tech Stack Consolidation</option>
                  <option value="analytics">Business Analytics Automation</option>
                </select>
              </div>

              {/* Range 1: IT Spend */}
              <div className="ind-calc-group">
                <div className="ind-calc-label-row">
                  <label htmlFor="calc-spend">Annual Cloud/IT Spend</label>
                  <span className="ind-calc-value-badge">
                    {Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(calcSpend)}
                  </span>
                </div>
                <input
                  id="calc-spend"
                  type="range"
                  min="20000"
                  max="500000"
                  step="10000"
                  className="ind-calc-slider"
                  value={calcSpend}
                  onChange={(e) => setCalcSpend(parseInt(e.target.value))}
                />
              </div>

              {/* Range 2: Team size */}
              <div className="ind-calc-group">
                <div className="ind-calc-label-row">
                  <label htmlFor="calc-team">Engineering / Operations Team Size</label>
                  <span className="ind-calc-value-badge">{calcTeam} Members</span>
                </div>
                <input
                  id="calc-team"
                  type="range"
                  min="2"
                  max="100"
                  step="1"
                  className="ind-calc-slider"
                  value={calcTeam}
                  onChange={(e) => setCalcTeam(parseInt(e.target.value))}
                />
              </div>
            </div>

            {/* Calculator Result Box Right */}
            <div className="ind-calc-results-wrap">
              {!calcSubmitted ? (
                <>
                  <div className="ind-calc-output-block">
                    <span className="ind-calc-output-label">Estimated First-Year Optimization Savings</span>
                    <span className="ind-calc-output-amount">
                      {Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(savings)}
                    </span>
                  </div>

                  <div className="ind-calc-mini-stats">
                    <div className="ind-calc-stat-item">
                      <span className="ind-calc-stat-title">Velocity Metric</span>
                      <span className="ind-calc-stat-val">{metricText}</span>
                    </div>
                    <div className="ind-calc-stat-item">
                      <span className="ind-calc-stat-title">Compliance / Security</span>
                      <span className="ind-calc-stat-val">{metricSec}</span>
                    </div>
                  </div>

                  {/* Calculator Lead Form */}
                  <form onSubmit={handleCalcSubmit} className="ind-calc-lead-form">
                    <span className="ind-calc-lead-title">Email the custom architectural savings PDF report:</span>
                    <div className="ind-calc-lead-inputs">
                      <input
                        type="text"
                        placeholder="Company Name"
                        className="ind-calc-input"
                        value={calcCompany}
                        onChange={(e) => setCalcCompany(e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        placeholder="Work Email"
                        className="ind-calc-input"
                        value={calcEmail}
                        onChange={(e) => setCalcEmail(e.target.value)}
                        required
                      />
                      <button type="submit" className="ind-calc-submit-btn" disabled={calcSubmitting}>
                        {calcSubmitting ? 'Compiling...' : 'Send PDF'}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="ind-calc-success">
                  <div className="ind-calc-success-icon">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4>Report Dispatched</h4>
                  <p>
                    We have compiled your cost estimates for <strong>{calcCompany}</strong> and sent the complete blueprint breakdown to <strong>{calcEmail}</strong>.
                  </p>
                  <button
                    onClick={() => { setCalcSubmitted(false); setCalcEmail(''); setCalcCompany(''); }}
                    className="ind-btn ind-btn-secondary"
                    style={{ marginTop: '1.5rem', width: '100%', fontSize: '0.85rem' }}
                  >
                    Reset Estimator
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 5. LEAD GEN CONVERSION BOOKING */}
      <section className="ind-booking-section" id="booking" ref={consultRef}>
        <div className="ind-section-container ind-consult-grid">

          {/* Booking Form Left */}
          <div className="ind-consult-form-wrap">
            {!formSubmitted ? (
              <>
                <div className="ind-form-title-row">
                  <h3>Initiate Discovery</h3>
                  <p>Submit your parameters. Receive a dedicated feasibility audit blueprint in 24 hours.</p>
                </div>

                <form onSubmit={handleConsultSubmit} className="ind-booking-form">

                  {/* Two Column Row for Name & Email */}
                  <div className="ind-form-row-2col">
                    <div className="ind-form-group">
                      <label htmlFor="user-name">Full Name</label>
                      <div className="ind-form-input-wrapper">
                        <User size={16} className="ind-form-input-icon" />
                        <input
                          id="user-name"
                          type="text"
                          className="ind-form-input-field"
                          placeholder="Enter your name"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="ind-form-group">
                      <label htmlFor="user-email">Business Email</label>
                      <div className="ind-form-input-wrapper">
                        <Mail size={16} className="ind-form-input-icon" />
                        <input
                          id="user-email"
                          type="email"
                          className="ind-form-input-field"
                          placeholder="Enter your email"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="ind-form-group">
                    <label htmlFor="user-company">Company Name</label>
                    <div className="ind-form-input-wrapper">
                      <Building2 size={16} className="ind-form-input-icon" />
                      <input
                        id="user-company"
                        type="text"
                        className="ind-form-input-field"
                        placeholder="Enter company name"
                        value={formCompany}
                        onChange={(e) => setFormCompany(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Interactive Button Grid instead of Select dropdown */}
                  <div className="ind-form-group">
                    <label>Required Focus Area</label>
                    <div className="ind-form-focus-grid">
                      {[
                        { key: 'Cloud Architecture', label: 'Cloud' },
                        { key: 'Cybersecurity Audit', label: 'Cybersecurity' },
                        { key: 'Software Deployment', label: 'Software' },
                        { key: 'IT Redundancy Review', label: 'IT Strategy' },
                        { key: 'Data Pipelines setup', label: 'Data Analytics' }
                      ].map((area) => (
                        <button
                          key={area.key}
                          type="button"
                          className={`ind-form-focus-card-btn ${formIndustry === area.key ? 'active' : ''}`}
                          onClick={() => setFormIndustry(area.key)}
                        >
                          {area.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="ind-form-group">
                    <label htmlFor="user-msg">Scope Description (Optional)</label>
                    <div className="ind-form-textarea-wrapper">
                      <textarea
                        id="user-msg"
                        className="ind-form-textarea-field"
                        placeholder="Briefly describe your existing database scale or compliance goals..."
                        value={formMsg}
                        onChange={(e) => setFormMsg(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" className="ind-form-submit-btn" disabled={formSubmitting}>
                    {formSubmitting ? 'Transmitting Request...' : (
                      <>
                        Request Feasibility Blueprint <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="ind-form-success">
                <div className="ind-form-success-icon">
                  <CheckCircle2 size={32} />
                </div>
                <h3>Consultation Queued</h3>
                <p>
                  Thank you, <strong>{formName}</strong>. Your scope details regarding <strong>{formIndustry}</strong> have been securely logged for <strong>{formCompany}</strong>.
                </p>
                <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: '#64748b' }}>
                  A senior cloud architect will compile your custom feasibility report and contact you at <strong>{formEmail}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => { setFormSubmitted(false); setFormName(''); setFormEmail(''); setFormCompany(''); setFormMsg(''); }}
                  className="ind-btn ind-btn-secondary"
                  style={{ marginTop: '1.5rem', width: '100%' }}
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>

          {/* Timeline Right */}
          <div className="ind-blueprint-wrap">
            <h3 className="ind-blueprint-title">Discovery Timeline</h3>
            <div className="ind-blueprint-steps">

              <div className="ind-blueprint-step-card">
                <div className="ind-blueprint-num">01</div>
                <div className="ind-blueprint-content">
                  <h4>Initial Scope Discovery</h4>
                  <p>A 30-minute structured technical interview with a principal engineer to map existing servers and operational friction.</p>
                </div>
              </div>

              <div className="ind-blueprint-step-card">
                <div className="ind-blueprint-num">02</div>
                <div className="ind-blueprint-content">
                  <h4>Custom Feasibility Audit</h4>
                  <p>Our team builds a personalized optimization model detailing licensing redundancies, security holes, and server consolidation.</p>
                </div>
              </div>

              <div className="ind-blueprint-step-card">
                <div className="ind-blueprint-num">03</div>
                <div className="ind-blueprint-content">
                  <h4>Proposal Delivery</h4>
                  <p>We present the exact technical architecture roadmap with clear milestone pricing, timeline commitments, and SLA assurances.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default IndustryPage;
