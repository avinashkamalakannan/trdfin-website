import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './RecruitmentServices.css';

import img1 from '../assets/image.png';
import img2 from '../assets/image copy.png';
import img3 from '../assets/image copy 2.png';

gsap.registerPlugin(ScrollTrigger);

const featuredServices = [
  {
    title: 'Human Resources',
    subtitle: 'Talent Acquisition',
    desc: 'Streamline your hiring process with our advanced talent acquisition strategies, ensuring you find the right fit for your organizational culture.',
    link: 'Explore Now',
    image: img1,
    type: 'tall'
  },
  {
    title: 'Marketing & Sales',
    subtitle: 'Growth Strategy',
    desc: 'Drive revenue and brand awareness through data-driven marketing campaigns and comprehensive sales pipeline optimization.',
    link: 'Explore Now',
    image: img2,
    type: 'short'
  },
  {
    title: 'Legal & Compliance',
    subtitle: 'Corporate Advisory',
    desc: 'Navigate complex regulatory landscapes confidently with our expert corporate advisory and dedicated compliance monitoring services.',
    link: 'Explore Now',
    image: img3,
    type: 'tall'
  }
];

const RecruitmentServices: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);

    cards.forEach((card, index) => {
      let startProps: { x: number; y: number; opacity: number } = { x: 0, y: 0, opacity: 0 };
      
      // Calculate off-screen starting positions
      if (index === 0) {
        startProps = { x: -window.innerWidth / 1.5, y: 0, opacity: 0 }; // Left outscreen
      } else if (index === 1) {
        startProps = { x: 0, y: -window.innerHeight / 1.5, opacity: 0 }; // Top outscreen
      } else if (index === 2) {
        startProps = { x: window.innerWidth / 1.5, y: 0, opacity: 0 }; // Right outscreen
      }

      gsap.fromTo(
        card,
        startProps,
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="services" className="services-showcase" ref={sectionRef}>
      <div className="services-showcase-container">
        
        <div className="rs-section-header-centered">
          <span className="rs-eyebrow-line"></span>
          <h2 className="rs-eyebrow-text">OUR SERVICES</h2>
          <span className="rs-eyebrow-line"></span>
        </div>

        <div className="showcase-grid">
          {featuredServices.map((service, index) => (
          <div
            key={index}
            ref={(el) => { cardRefs.current[index] = el; }}
            className={`showcase-card ${service.type}`}
          >
            <div className="showcase-image-wrapper">
              <img src={service.image} alt={service.title} />
            </div>
            <div className="showcase-content">
              <h3>{service.title}</h3>
              <p className="showcase-subtitle">{service.subtitle}</p>
              <p className="showcase-desc">{service.desc}</p>
              <a href="#services" className="showcase-link">{service.link}</a>
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
};

export default RecruitmentServices;
