import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Blocks, ShieldAlert, Map, Cloud, BarChart3, ArrowRight } from 'lucide-react';
import softwareImg from '../assets/industry_software.png';
import cyberImg from '../assets/industry_cybersecurity.png';
import strategyImg from '../assets/industry_strategy.png';
import cloudImg from '../assets/industry_cloud.png';
import analyticsImg from '../assets/industry_analytics.png';
import './Industry.css';

gsap.registerPlugin(ScrollTrigger);

const industries = [
  {
    title: 'Software Implementation',
    icon: <Blocks size={28} />,
    desc: 'We assist businesses in the deployment and integration of new software solutions. Our IT consultants work closely with organizations to ensure a smooth transition, minimizing disruption to operations and maximizing the effectiveness of the new tools.',
    color: '#063994',
    accent: 'rgba(6, 57, 148, 0.08)',
    img: softwareImg,
    tag: '01 / Implementation',
  },
  {
    title: 'Cybersecurity Consulting',
    icon: <ShieldAlert size={28} />,
    desc: 'In an era where digital threats are ever-present, our cybersecurity consulting provides strategies to safeguard sensitive data and protect business assets — from risk assessments to security audits and robust security policy creation.',
    color: '#ef4444',
    accent: 'rgba(239, 68, 68, 0.08)',
    img: cyberImg,
    tag: '02 / Security',
  },
  {
    title: 'IT Strategy & Planning',
    icon: <Map size={28} />,
    desc: 'We guide organizations in aligning IT initiatives with broader business strategies. This involves assessing current capabilities, identifying gaps, and creating a technology roadmap that ensures IT investments drive real business growth.',
    color: '#8b5cf6',
    accent: 'rgba(139, 92, 246, 0.08)',
    img: strategyImg,
    tag: '03 / Strategy',
  },
  {
    title: 'Cloud Consulting',
    icon: <Cloud size={28} />,
    desc: 'As businesses increasingly move to the cloud, our consulting services provide expert guidance on cloud adoption, migration, and ongoing management — helping organizations capitalize on scalability, cost efficiency, and performance.',
    color: '#0ea5e9',
    accent: 'rgba(14, 165, 233, 0.08)',
    img: cloudImg,
    tag: '04 / Cloud',
  },
  {
    title: 'Data Analytics Consulting',
    icon: <BarChart3 size={28} />,
    desc: 'In a data-driven world, leveraging analytics is crucial. We help businesses interpret data to derive actionable insights, improve performance, and gain a competitive edge — turning raw information into powerful strategic decisions.',
    color: '#10b981',
    accent: 'rgba(16, 185, 129, 0.08)',
    img: analyticsImg,
    tag: '05 / Analytics',
  },
];

const Industry: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation — fade up with a stagger
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Each zigzag card animates in from its respective side
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const isEven = i % 2 === 0;
        const imgEl = card.querySelector('.ind-zig-img-wrap');
        const contentEl = card.querySelector('.ind-zig-content');
        const lineEl = card.querySelector('.ind-zig-line');

        // Slide image in from the outside edge
        gsap.fromTo(
          imgEl,
          { opacity: 0, x: isEven ? -80 : 80, scale: 0.92 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Slide content in from the opposite side
        gsap.fromTo(
          contentEl,
          { opacity: 0, x: isEven ? 80 : -80 },
          {
            opacity: 1,
            x: 0,
            duration: 1.1,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Animate the accent line width
        gsap.fromTo(
          lineEl,
          { width: 0 },
          {
            width: '60px',
            duration: 0.8,
            delay: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="industry" className="industry" ref={sectionRef}>
      <div className="ind-container">
        {/* Header */}
        <div className="ind-header" ref={headerRef}>
          <span className="ind-eyebrow">What We Do</span>
          <h2>Our <span className="text-gradient">Industrial Expertise</span></h2>
          <p>Delivering specialized IT consulting and strategic implementations across key technological domains.</p>
        </div>

        {/* Zigzag Cards */}
        <div className="ind-zigzag">
          {industries.map((item, index) => (
            <div
              key={index}
              className={`ind-zig-card ${index % 2 !== 0 ? 'ind-zig-reversed' : ''}`}
              ref={(el) => { cardRefs.current[index] = el; }}
            >
              {/* Image Side */}
              <div className="ind-zig-img-wrap">
                <img src={item.img} alt={item.title} className="ind-zig-img" />
                <div className="ind-zig-img-overlay" style={{ background: `linear-gradient(135deg, ${item.color}44, transparent)` }} />
                <div className="ind-zig-tag" style={{ background: item.color }}>{item.tag}</div>
              </div>

              {/* Content Side */}
              <div className="ind-zig-content">
                <div className="ind-zig-icon" style={{ color: item.color, background: item.accent }}>
                  {item.icon}
                </div>
                <div className="ind-zig-line" style={{ background: item.color }} />
                <h3 className="ind-zig-title">{item.title}</h3>
                <p className="ind-zig-desc">{item.desc}</p>
                <a href="#" className="ind-zig-cta" style={{ color: item.color }}>
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industry;
