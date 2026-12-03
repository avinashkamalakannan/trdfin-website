import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const featuredServices = [
  {
    title: 'HUMAN RESOURCES',
    subtitle: 'TALENT ACQUISITION',
    link: 'EXPLORE NOW!',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800',
    type: 'tall'
  },
  {
    title: 'MARKETING & SALES',
    subtitle: 'GROWTH STRATEGY',
    link: 'EXPLORE NOW!',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800',
    type: 'short'
  },
  {
    title: 'LEGAL & COMPLIANCE',
    subtitle: 'CORPORATE ADVISORY',
    link: 'EXPLORE NOW!',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    type: 'tall'
  }
];

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: index * 0.2,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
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
              <a href="#services" className="showcase-link">{service.link}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
