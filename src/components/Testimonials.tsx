import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';
import cardBg from '../assets/image copy 9.png';

const testimonialsData = [
  {
    id: 1,
    name: 'Josephine',
    text: 'Lorem Ipsum is simply dummy the industrystandard toes galley type and scrambled but also.',
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 2,
    name: 'James Brown',
    text: 'Lorem Ipsum is simply dummy the industrystandard toes galley type and scrambled but also.',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 3,
    name: 'Victoria Wetton',
    text: 'Lorem Ipsum is simply dummy the industrystandard toes galley type and scrambled but also.',
    image: 'https://randomuser.me/api/portraits/women/68.jpg'
  },
  {
    id: 4,
    name: 'Hindley Earnshaw',
    text: 'Lorem Ipsum is simply dummy the industrystandard toes galley type and scrambled but also.',
    image: 'https://randomuser.me/api/portraits/men/22.jpg'
  },
  {
    id: 5,
    name: 'Lyda B.',
    text: 'Lorem Ipsum is simply dummy the industrystandard toes galley type and scrambled but also.',
    image: 'https://randomuser.me/api/portraits/women/33.jpg'
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isHovered, nextSlide]);

  return (
    <section className="custom-testimonials-section">
      <div className="ct-container">
        <h2 className="ct-section-heading">What our <span>clients say!</span></h2>
        
        <div 
          className="ct-carousel-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button className="ct-nav-btn prev" onClick={prevSlide} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>

          <div className="ct-carousel">
            {testimonialsData.map((item, index) => {
              // Calculate relative position (-1, 0, 1) to determine class
              let position = 'hidden';
              if (index === activeIndex) position = 'active';
              else if (index === (activeIndex - 1 + testimonialsData.length) % testimonialsData.length) position = 'prev';
              else if (index === (activeIndex + 1) % testimonialsData.length) position = 'next';

              return (
                <div 
                  key={item.id} 
                  className={`ct-carousel-card ${position}`}
                  style={{ 
                    backgroundImage: `url("${cardBg}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="ct-card-content">
                    <img src={item.image} alt={item.name} className="ct-avatar" />
                    
                    <div className="ct-quote-icon ct-quote-top">
                      <Quote size={20} color="#063994" fill="#063994" />
                    </div>
                    
                    <div className="ct-text-body">
                      <h4>{item.name}</h4>
                      <p>{item.text}</p>
                    </div>

                    <div className="ct-quote-icon ct-quote-bottom">
                      <Quote size={20} color="#063994" fill="#063994" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="ct-nav-btn next" onClick={nextSlide} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
