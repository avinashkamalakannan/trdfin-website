import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CTA.css';

interface CTAProps {
  buttonLink?: string;
}

const CTA: React.FC<CTAProps> = ({
  buttonLink = "/contact"
}) => {
  return (
    <section className="cta-minimal-section">
      <div className="cta-minimal-container">
        <p className="cta-minimal-subtitle">see trdfin in action</p>
        <h2 className="cta-minimal-heading">
          let's talk—book a <br className="cta-desktop-br" />
          free 
          <Link to={buttonLink} className="cta-inline-btn">
            Get a demo 
            <span className="cta-btn-icon-wrapper">
              <ArrowRight size={20} />
            </span>
          </Link> 
          consultation
        </h2>
      </div>
    </section>
  );
};

export default CTA;
