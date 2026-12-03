import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Users, Headset, FileText, Megaphone, Server,
  Wallet, Scale, ShieldCheck, TrendingUp, Brain,
  CreditCard, ShoppingCart, ArrowRight, Search, Landmark, GraduationCap
} from 'lucide-react';
import CTA from '../components/CTA';
import './ServicesPage.css';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    title: "Technology & Innovation",
    desc: "Next-generation digital infrastructure and intelligent systems.",
    services: [
      { id: 5, icon: <Server size={32} />, title: 'IT Hardware & Software', desc: 'End-to-end technology solutions ranging from expert IT consulting and infrastructure setup to scalable Cloud architecture, encompassing both Backend (BaaS) and Platform (PaaS) solutions.', accent: '#8b5cf6', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop' },
      { id: 10, icon: <Brain size={32} />, title: 'Artificial Intelligence', desc: 'Transform your business with cutting-edge AI-as-a-Service (AIaaS). We build intelligent bots, leverage NLP, implement workflow automation, and fortify your systems with AI-driven security.', accent: '#ef4444', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600&auto=format&fit=crop' },
      { id: 11, icon: <CreditCard size={32} />, title: 'Payment Gateway', desc: 'Secure and frictionless payment processing ecosystems tailored for the banking, investment, and insurance sectors to guarantee safe, compliant, and instantaneous transactions.', accent: '#14b8a6', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    title: "Operations & Growth",
    desc: "Scalable manpower, revenue acceleration, and operational efficiency.",
    services: [
      { id: 1, icon: <Users size={32} />, title: 'Human Resources', desc: 'Comprehensive staffing solutions from strategic manpower and specialized freelancer hiring to seamless payroll administration. We also offer robust Voice & Non-Voice BPO services to scale your operations efficiently.', accent: '#6366f1', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=600&auto=format&fit=crop' },
      { id: 2, icon: <Headset size={32} />, title: 'CRM & BPO', desc: 'Elevate your customer journey with dedicated client query handling and proactive customer success management, ensuring high satisfaction, loyalty, and long-term retention.', accent: '#eab308', img: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=600&auto=format&fit=crop' },
      { id: 4, icon: <Megaphone size={32} />, title: 'Marketing', desc: 'Data-driven marketing strategies encompassing deep market research, advanced SEO optimization, and master execution of the 5 Ps, 7 As, and 7 Cs to amplify your digital presence.', accent: '#3b82f6', img: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=600&auto=format&fit=crop' },
      { id: 9, icon: <TrendingUp size={32} />, title: 'Sales', desc: 'Accelerate your revenue growth through targeted inbound and outbound sales campaigns, utilizing advanced methodologies for high-conversion lead generation and pipeline management.', accent: '#f97316', img: 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=600&auto=format&fit=crop' },
      { id: 12, icon: <ShoppingCart size={32} />, title: 'Procurement', desc: 'Optimized supply chain operations featuring an extensive product database, dynamic effective pricing models, and a commitment to flawless, on-time execution.', accent: '#f43f5e', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    title: "Corporate Governance",
    desc: "Strategic legal counsel, financial management, and absolute compliance.",
    services: [
      { id: 6, icon: <Wallet size={32} />, title: 'Finance & Accounting', desc: 'Strategic financial management tailored for modern enterprises, covering sophisticated banking integrations, insightful investment planning, and comprehensive insurance risk mitigation.', accent: '#0ea5e9', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop' },
      { id: 7, icon: <Scale size={32} />, title: 'Legal', desc: 'Expert legal counsel and strategic guidance across multiple domains including complex corporate litigation, criminal defense, family disputes, civil matters, and environmental compliance.', accent: '#a855f7', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop' },
      { id: 8, icon: <ShieldCheck size={32} />, title: 'Compliance', desc: 'Rigorous compliance frameworks designed to protect your enterprise. We conduct thorough client audits and meticulous document verification to ensure absolute regulatory adherence.', accent: '#ec4899', img: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600&auto=format&fit=crop' },
      { id: 3, icon: <FileText size={32} />, title: 'Drafts Creation', desc: 'Precision-driven document drafting emphasizing clarity, strict confidentiality, and strategic negotiation parameters, all meticulously aligned with current legal frameworks.', accent: '#10b981', img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600&auto=format&fit=crop' },
      { id: 13, icon: <Landmark size={32} />, title: 'Compliance Services', desc: 'Offers advisory services for compliances under Foreign Exchange Management Act, 1999 on Export & Import transactions, Foreign Direct Investments, Overseas Direct Investments, External Commercial Borrowing and NRI business and personal transactions in India. For any contraventions of FEMA Regulations, we provide professional guidance for compounding the contraventions before RBI and facilitate continuance of business without any hang of non-compliance. Complications will get multiplied unless resolved at early stage. We offer solutions for such non-compliances and provide direction and guidance to obtain necessary clearance from RBI/ Government.', accent: '#f43f5e', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop' },
      { id: 14, icon: <GraduationCap size={32} />, title: 'Training', desc: 'We believe in dissemination of knowledge and inculcation of skill for exhibiting better performance. Training is a platform for continuous learning. We offer module based training on Exports& Imports, Foreign Direct Investment, Overseas Direct Investments, External Commercial Borrowing, Compounding of Contraventions and also facilitate customised and need based training modules.', accent: '#06b6d4', img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop' }
    ]
  }
];

const ServicesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  // Filter the pillars data based on activeFilter and searchQuery
  const filteredPillars = pillars.map(pillar => {
    // If a specific pillar is selected and this isn't it, empty it out
    if (activeFilter !== "All" && pillar.title !== activeFilter) {
      return { ...pillar, services: [] };
    }

    // Filter by search query
    const q = searchQuery.toLowerCase();
    const filteredServices = pillar.services.filter(svc =>
      svc.title.toLowerCase().includes(q) || svc.desc.toLowerCase().includes(q)
    );

    return { ...pillar, services: filteredServices };
  }).filter(pillar => pillar.services.length > 0);

  // 1. Heading GSAP animation (run once on mount)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: -50, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // 2. Cards GSAP animation (re-run whenever filters change)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.gsap-card') as HTMLDivElement[];
      if (cards.length === 0) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      cards.forEach((card, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);

        const xFrom = col === 0 ? -(vw + 100) : col === 2 ? (vw + 100) : 0;
        const yFrom = col === 1 ? -(vh * 0.8) : 0;

        const delay = col * 0.15 + row * 0.08;

        gsap.fromTo(
          card,
          { opacity: 0, x: xFrom, y: yFrom, scale: 0.9, rotation: col === 0 ? -6 : col === 2 ? 6 : 0 },
          {
            opacity: 1, x: 0, y: 0, scale: 1, rotation: 0,
            duration: 1.0,
            ease: 'power4.out',
            delay,
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );

        const iconEl = card.querySelector('.card-icon-container');
        if (iconEl) {
          gsap.fromTo(
            iconEl,
            { scale: 0, rotate: -25, opacity: 0 },
            {
              scale: 1, rotate: 0, opacity: 1,
              duration: 0.6,
              ease: 'back.out(1.7)',
              delay: col * 0.12 + row * 0.05 + 0.25,
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                toggleActions: 'play none none none',
              },
            }
          );
        }

      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter, searchQuery]);

  return (
    <div className="services-page" ref={sectionRef}>
      <div className="services-pattern-wrap">
        <div className="services-page-header" ref={headingRef}>
          <div className="services-eyebrow-row">
            <span className="services-eyebrow-line" />
            <span className="services-eyebrow-text">Our Services</span>
            <span className="services-eyebrow-line" />
          </div>
          <h1>Accelerate Your Enterprise with <span className="text-gradient">End-to-End Solutions</span></h1>
          <p>Explore our comprehensive suite of cutting-edge technology, recruitment, and management solutions designed to propel your business forward.</p>

          <div className="services-trust-strip">
            <span className="trust-badge">Trusted by 200+ Global Enterprises</span>
            <span className="trust-badge">Fortune 500 Partners</span>
          </div>
        </div>

        {/* ── Filter Bar Feature ── */}
        <div className="services-filter-bar">
          <div className="filter-pills">
            {["All", "Technology & Innovation", "Operations & Growth", "Corporate Governance"].map(filterName => (
              <button
                key={filterName}
                className={`filter-pill ${activeFilter === filterName ? 'active' : ''}`}
                onClick={() => setActiveFilter(filterName)}
              >
                {filterName}
              </button>
            ))}
          </div>
          <div className="filter-search">
            <Search size={18} className="filter-search-icon" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="services-pillars-container">
          {filteredPillars.map((pillar, pillarIndex) => (
            <div key={pillarIndex} className="service-pillar">
              <div className="pillar-header">
                <h2>{pillar.title}</h2>
                <p>{pillar.desc}</p>
              </div>

              <div className="services-grid-premium">
                {pillar.services.map((svc) => {
                  return (
                    <div
                      key={svc.id}
                      className="premium-service-card gsap-card"
                      style={{ 
                        '--service-color': svc.accent,
                        '--service-bg-image': `url('${svc.img}')`
                      } as React.CSSProperties}
                    >
                      <div className="card-icon-container">
                        <div className="icon-solid">
                          {svc.icon}
                        </div>
                      </div>

                      <h3 className="card-title">{svc.title}</h3>
                      <p className="card-desc">{svc.desc}</p>

                      <div className="card-footer">
                        <span>Learn more</span>
                        <ArrowRight size={15} className="arrow-icon" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {filteredPillars.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
              No services found matching your criteria.
            </div>
          )}
        </div>
      </div>

      <CTA />
    </div>
  );
};

export default ServicesPage;
