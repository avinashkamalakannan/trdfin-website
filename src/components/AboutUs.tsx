import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutUs.css';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", value: 100, suffix: '+', label: 'Projects Completed', cat: 'ACHIEVEMENT' },
  { img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", value: 90, suffix: '+', label: 'Trusted Partners', cat: 'NETWORK' },
  { img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", value: 350, suffix: '+', label: 'Guidelines Created', cat: 'STRATEGY' },
  { img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", value: 8, suffix: '+', label: 'Years of Experience', cat: 'EXPERTISE' },
];

const AboutUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Stagger animate the cards fading in and moving up
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // 2. Animate the numbers counting up
      numbersRef.current.forEach((el, index) => {
        if (!el) return;

        const targetValue = stats[index].value;

        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: targetValue,
            duration: 2,
            ease: 'power3.out',
            snap: { innerText: 1 }, // Round to integers
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="ca-section" ref={sectionRef}>
      {/* Background elements */}
      <div className="ca-glow ca-glow--tl" />
      <div className="ca-glow ca-glow--br" />

      <div className="ca-wrap">
        <div className="ca-box">

          {/* ── Top Eyebrow ── */}
          <div className="ca-eyebrow-row">
            <span className="ca-eyebrow-line" />
            <span className="ca-eyebrow-text">About Us</span>
            <span className="ca-eyebrow-line" />
          </div>

          {/* ── Main Header ── */}
          <div className="ca-header">
            <div className="ca-header__left">
              <h2 className="ca-title">
                Creative Strategy<br />
                For <span className="ca-title--accent">Unique Brands</span>
              </h2>
            </div>
            <div className="ca-header__right">
              <p className="ca-desc">
                We combine design and strategy to help brands stand out. Our solutions turn ideas into experiences that connect, inspire, and leave a lasting impact.
              </p>
              <Link to="/about" className="ca-cta">
                Discover Our Story
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* ── Divider ── */}
          <div className="ca-divider" />

          {/* ── Stats Grid ── */}
          <div className="ca-stats">
            {stats.map((s, i) => (
              <div
                key={i}
                className={`ca-card-wrapper ${i % 2 === 0 ? 'ca-card--up' : 'ca-card--down'}`}
                ref={(el) => { cardsRef.current[i] = el; }}
              >
                <div className="ca-card">
                  <div className="ca-card__img" style={{ backgroundImage: `url(${s.img})` }} />
                  <div className="ca-card__content">
                    <div className="ca-card__top">
                      <span className="ca-card__cat">{s.cat}</span>
                      <span className="ca-card__date">2026</span>
                    </div>
                    <div className="ca-card__body">
                      <h3 className="ca-card__title">
                        <span ref={(el) => { numbersRef.current[i] = el; }}>{s.value}</span>{s.suffix}
                      </h3>
                      <p className="ca-card__desc">{s.label}</p>
                    </div>
                    <div className="ca-card__footer">
                      <div className="ca-card__arrow">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="M12 16l4-4-4-4M8 12h8"></path>
                        </svg>
                      </div>
                      <span>DISCOVER MORE</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
