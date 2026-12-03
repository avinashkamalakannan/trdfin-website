import React from 'react';
import { Search, FileSignature, ClipboardList, Filter, CalendarDays, CheckSquare } from 'lucide-react';
import './HiringProcess.css';

const steps = [
  { icon: <Search size={28} />, title: 'Market Research', desc: 'Identify client needs' },
  { icon: <FileSignature size={28} />, title: 'Service Agreement', desc: 'Finalize terms' },
  { icon: <ClipboardList size={28} />, title: 'Requirement Gathering', desc: 'Role mapping' },
  { icon: <Filter size={28} />, title: 'Sourcing & Screening', desc: 'Pre-screen & shortlisting' },
  { icon: <CalendarDays size={28} />, title: 'Client Interviews', desc: 'Coordination support' },
  { icon: <CheckSquare size={28} />, title: 'Onboarding & Invoice', desc: 'End-to-end closure' }
];

const HiringProcess: React.FC = () => {
  return (
    <section className="hiring-process">
      <div className="hp-container">
        <div className="hp-header">
          <h2>A Streamlined <span className="text-gradient">Hiring Process</span></h2>
          <p>We make hiring seamless and efficient with our end-to-end process.</p>
        </div>
        
        <div className="timeline">
          {steps.map((step, index) => (
            <div key={index} className="timeline-step">
              <div className="timeline-icon">
                {step.icon}
              </div>
              <div className="timeline-content glass">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
              {index < steps.length - 1 && <div className="timeline-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringProcess;
