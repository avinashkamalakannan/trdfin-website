import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Globe } from 'lucide-react';
import './Hero.css';

import imgHero1 from '../assets/clients/image.png';
import imgHero2 from '../assets/image copy 5.png';
import imgHero3 from '../assets/image copy 6.png';
import imgHero4 from '../assets/image copy 7.png';
import imgHero5 from '../assets/image copy 8.png';

const projects = [
  { id: 1, title: 'Executive Search', location: 'C-Suite & Leadership', image: imgHero1 },
  { id: 2, title: 'IT Consulting', location: 'Cloud & Infrastructure', image: imgHero2 },
  { id: 3, title: 'Global BPO', location: 'Voice & Non-Voice', image: imgHero3 },
  { id: 4, title: 'Legal Counsel', location: 'Corporate & Compliance', image: imgHero4 },
  { id: 5, title: 'Campus Hiring', location: 'Freshers & BGV', image: imgHero5 }
];

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Background scale animation (continuous)
      gsap.to(bgRef.current, {
        scale: 1.05,
        duration: 20,
        ease: 'none',
        repeat: -1,
        yoyo: true
      });

      // Entry Animations
      tl.fromTo(heroTextRef.current?.children || [],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }
      );

      // Arc layout math & entry
      const totalCards = projects.length;
      const centerIndex = Math.floor(totalCards / 2);

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const offset = i - centerIndex;

        // 3D Math for arc
        const rotY = offset * -15; // Side cards tilt away
        const transZ = -Math.abs(offset) * 120; // Slightly less push back
        const transX = offset * 210; // Reduced spread so cards don't hide off-screen
        const transY = Math.abs(offset) * 30; // Arch curve downward

        // Set initial state for entrance
        gsap.set(card, {
          x: transX,
          y: transY + 150, // Start lower for animation
          z: transZ,
          rotationY: rotY,
          opacity: 0
        });

        // Animate into arc position
        tl.to(card, {
          y: transY,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          delay: Math.abs(offset) * 0.1 // Center comes first, then radiates outward
        }, "-=0.8");

        // Hover Effects managed by GSAP
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            scale: 1.08,
            z: transZ + 50,
            filter: 'brightness(1.2)',
            duration: 0.4,
            ease: 'power2.out',
            zIndex: 50
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            scale: 1,
            z: transZ,
            filter: 'brightness(1)',
            duration: 0.4,
            ease: 'power2.out',
            zIndex: 10 - Math.abs(offset)
          });
        });
      });

      // Mouse Parallax Effect across the whole scene
      const handleMouseMove = (e: MouseEvent) => {
        const { innerWidth, innerHeight } = window;
        // Normalize mouse coordinates from -1 to 1
        const xPos = (e.clientX / innerWidth - 0.5) * 2;
        const yPos = (e.clientY / innerHeight - 0.5) * 2;

        // Move background slightly opposite to mouse
        gsap.to(bgRef.current, {
          x: xPos * -20,
          y: yPos * -20,
          rotationY: xPos * 2,
          rotationX: yPos * -2,
          duration: 1.5,
          ease: 'power2.out'
        });

        // Move hero text slightly with mouse
        gsap.to(heroTextRef.current, {
          x: xPos * 15,
          y: yPos * 15,
          duration: 1.5,
          ease: 'power2.out'
        });

        // Parallax and 3D rotation on the cards container
        gsap.to('.hero-gallery-container', {
          x: xPos * -30,
          y: yPos * -15,
          rotationY: xPos * 10,
          rotationX: yPos * -5,
          duration: 1.5,
          ease: 'power2.out'
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="immersive-hero" ref={containerRef}>
      {/* Cinematic Background */}
      <div className="hero-bg-wrapper">
        <div
          className="hero-bg-image"
          ref={bgRef}
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000')` }}
        />
        <div className="hero-bg-overlay" />
      </div>

      {/* Hero Content */}
      <div className="hero-content" ref={heroTextRef}>
        <h1 className="hero-title">
          Globally Trusted <br />
          <span className="text-gradient">Consultancy</span>
        </h1>
        <div className="hero-actions">
          <a href="#services" className="btn-primary hero-btn">
            Explore Services <ArrowRight size={20} />
          </a>
          <button className="btn-secondary hero-btn">
            <Globe size={20} /> 1 Lakh+ Onboarded
          </button>
        </div>
      </div>

      {/* 3D Arc Gallery */}
      <div className="hero-gallery-perspective">
        <div className="hero-gallery-container">
          {projects.map((project, index) => {
            const offset = index - Math.floor(projects.length / 2);
            return (
              <div
                key={project.id}
                className="hero-card"
                ref={(el) => { cardsRef.current[index] = el; }}
                style={{ zIndex: 10 - Math.abs(offset) }}
              >
                <div className="hero-card-image-wrapper">
                  <img src={project.image} alt={project.title} className="hero-card-image" />
                  <div className="hero-card-glare" />
                </div>
                <div className="hero-card-info">
                  <h3>{project.title}</h3>
                  <p>{project.location}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
