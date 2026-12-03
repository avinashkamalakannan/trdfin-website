import React, { useState, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Wrench, 
  ChevronUp, 
  ChevronDown, 
  DollarSign, 
  Briefcase, 
  ShieldCheck, 
  Users 
} from 'lucide-react';
import './WhyChooseUs.css';

import wcuImgMain from '../assets/image copy 3.png';
import wcuImgFloat from '../assets/image copy 4.png';

gsap.registerPlugin(ScrollTrigger);

const accordionData = [
  {
    id: 1,
    title: "Transparent Pricing",
    content: "No hidden fees, no surprises—just clear, honest pricing. We provide upfront estimates for all of our services, so you know exactly what to expect from start to finish.",
    icon: <DollarSign size={18} color="#fff" />
  },
  {
    id: 2,
    title: "Experienced and Skilled Team",
    content: "Our team consists of highly trained professionals with years of industry experience, ensuring top-notch service quality.",
    icon: <Briefcase size={18} color="#fff" />
  },
  {
    id: 3,
    title: "Reliable and Trustworthy",
    content: "We pride ourselves on our dependability. When we commit to a project, we deliver on time and to the highest standards.",
    icon: <ShieldCheck size={18} color="#fff" />
  },
  {
    id: 4,
    title: "Customer-Focused Approach",
    content: "Your satisfaction is our priority. We listen to your needs and tailor our solutions to exceed your expectations.",
    icon: <Users size={18} color="#fff" />
  }
];

const WhyChooseUs: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const mainImgRef = useRef<HTMLImageElement>(null);
  const floatingImgRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mainImg = mainImgRef.current;
      const floatingImg = floatingImgRef.current;

      // Make the cards (images) move circularly into place by animating x, y, and rotation
      gsap.fromTo(mainImg, 
        {
          opacity: 0,
          x: 200,
          y: -150,
          rotation: 45,
          transformOrigin: "bottom left"
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );

      gsap.fromTo(floatingImg,
        {
          opacity: 0,
          x: -150,
          y: 200,
          rotation: -45,
          transformOrigin: "top right"
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.5,
          delay: 0.3, // Slight stagger for the smaller floating image
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (id: number) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section ref={sectionRef} className="why-choose-us-section">
      <div className="wcu-container">
        
        {/* Left Content Column */}
        <div className="wcu-left">
          <h2 className="wcu-title">
            Why <br /><span>Choose Us</span>
          </h2>
          
          <p className="wcu-description">
            Ready to tackle your business challenges? Whether you need executive search, project sourcing, or regular campus hiring, TRDFIN is here to help.
          </p>
          
          <div className="wcu-accordion">
            {accordionData.map((item) => {
              const isExpanded = expandedId === item.id;
              
              return (
                <div 
                  key={item.id} 
                  className={`wcu-accordion-item ${isExpanded ? 'expanded' : ''}`}
                >
                  <div 
                    className="wcu-accordion-header" 
                    onClick={() => toggleAccordion(item.id)}
                  >
                    <div className="wcu-accordion-icon-title">
                      <div className="wcu-item-icon">
                        {item.icon}
                      </div>
                      <h3 className="wcu-item-title">{item.title}</h3>
                    </div>
                    <div className={`wcu-accordion-toggle ${isExpanded ? 'active' : ''}`}>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  
                  <div className="wcu-accordion-body" style={{ maxHeight: isExpanded ? '200px' : '0' }}>
                    <div className="wcu-accordion-content">
                      <p>{item.content}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Images Column */}
        <div className="wcu-right">
          <div className="wcu-images-wrapper">
            <img 
              ref={mainImgRef}
              src={wcuImgMain} 
              alt="Professional Team" 
              className="wcu-main-img" 
            />
            <img 
              ref={floatingImgRef}
              src={wcuImgFloat} 
              alt="Consultant" 
              className="wcu-floating-img" 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
